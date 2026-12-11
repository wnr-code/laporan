const OWNER = "wnr-code";
const REPORT_PATH = "/api/v1/report";
const MAX_BODY_BYTES = 32 * 1024;
const MAX_DESCRIPTION_LENGTH = 16_000;
const MAX_METADATA_LENGTH = 8_000;
const IDEMPOTENCY_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const PENDING_STALE_MS = 10 * 60 * 1000;

const REPORT_TYPES = new Set([
  "bug",
  "error",
  "crash",
  "feature_request",
  "security",
  "performance",
  "other"
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/health") {
      return json({ ok: true, service: "laporan-relay" });
    }

    if (url.pathname === "/api/v1/admin/apps") {
      return handleAppsAdmin(request, env);
    }

    if (url.pathname === REPORT_PATH) {
      if (request.method !== "POST") {
        return json({ ok: false, error: "Method not allowed" }, 405, {
          allow: "POST"
        });
      }
      return handleReport(request, env);
    }

    return json({ ok: false, error: "Not found" }, 404);
  }
};

async function handleAppsAdmin(request, env) {
  if (request.method !== "GET" && request.method !== "POST") {
    return json({ ok: false, error: "Method not allowed" }, 405, {
      allow: "GET, POST"
    });
  }

  if (!env.REGISTRY_ADMIN_TOKEN) {
    return json(
      { ok: false, error: "Registry administration is not configured" },
      503
    );
  }

  const authorization = request.headers.get("authorization") || "";
  const suppliedToken = authorization.startsWith("Bearer ")
    ? authorization.slice(7)
    : "";
  if (!(await constantTimeEqual(suppliedToken, env.REGISTRY_ADMIN_TOKEN))) {
    return json({ ok: false, error: "Unauthorized" }, 401);
  }

  if (request.method === "GET") {
    const result = await env.DB.prepare(
      "SELECT app_id, name, repository, enabled FROM apps ORDER BY app_id"
    ).all();
    const apps = (result.results || []).map((app) => ({
      app_id: app.app_id,
      name: app.name,
      repository: `${OWNER}/${app.repository}`,
      enabled: app.enabled === 1
    }));
    return json({ ok: true, apps });
  }

  const body = await readJson(request);
  if (!body.ok) return body.response;

  const appId = String(body.value.app_id || "").trim();
  const name = String(body.value.name || "").trim();
  const repository = String(body.value.repository || "").trim();

  if (!/^[a-z0-9][a-z0-9_-]{1,63}$/.test(appId)) {
    return json({ ok: false, error: "Invalid app_id" }, 400);
  }
  if (!name || name.length > 120) {
    return json({ ok: false, error: "name must be 1-120 characters" }, 400);
  }
  if (!/^[A-Za-z0-9._-]{1,100}$/.test(repository)) {
    return json({ ok: false, error: "Invalid repository name" }, 400);
  }

  const appKey = randomToken();
  const now = new Date().toISOString();
  const insert = await env.DB.prepare(
    "INSERT INTO apps (app_id, name, repository, enabled, key_hash, created_at, updated_at) VALUES (?, ?, ?, 1, ?, ?, ?) ON CONFLICT(app_id) DO NOTHING"
  )
    .bind(appId, name, repository, await sha256(appKey), now, now)
    .run();

  if (insert.meta.changes !== 1) {
    return json({ ok: false, error: "app_id is already registered" }, 409);
  }

  return json(
    {
      ok: true,
      app_id: appId,
      repository: `${OWNER}/${repository}`,
      app_key: appKey,
      warning: "Save app_key now; it will not be shown again."
    },
    201
  );
}

async function handleReport(request, env) {
  if (!env.GITHUB_TOKEN) {
    return json({ ok: false, error: "GitHub integration is not configured" }, 503);
  }
  if (!env.DB) {
    return json({ ok: false, error: "Report database is not configured" }, 503);
  }

  const body = await readJson(request);
  if (!body.ok) return body.response;
  const report = body.value;

  const appId = String(
    request.headers.get("x-app-id") || report.app_id || ""
  ).trim();
  if (!/^[a-z0-9][a-z0-9_-]{1,63}$/.test(appId)) {
    return json({ ok: false, error: "Valid X-App-ID or app_id is required" }, 400);
  }

  const app = await env.DB.prepare(
    "SELECT app_id, name, repository, enabled, key_hash FROM apps WHERE app_id = ?"
  )
    .bind(appId)
    .first();
  if (!app || app.enabled !== 1) {
    return json({ ok: false, error: "Application is not registered" }, 403);
  }

  const suppliedKey = request.headers.get("x-app-key") || "";
  if (
    !suppliedKey ||
    !(await constantTimeEqual(await sha256(suppliedKey), app.key_hash || ""))
  ) {
    return json({ ok: false, error: "Invalid application credentials" }, 401);
  }

  const idempotencyKey = request.headers.get("idempotency-key") || "";
  if (!/^[A-Za-z0-9._:-]{8,128}$/.test(idempotencyKey)) {
    return json(
      { ok: false, error: "A valid Idempotency-Key header is required" },
      400
    );
  }

  const type = String(report.type || "bug").trim().toLowerCase();
  if (!REPORT_TYPES.has(type)) {
    return json({ ok: false, error: "Unsupported report type" }, 400);
  }

  const title = String(report.title || "").trim().replace(/\s+/g, " ");
  const description = String(report.description || "").trim();
  if (!title || title.length > 200) {
    return json({ ok: false, error: "title must be 1-200 characters" }, 400);
  }
  if (!description || description.length > MAX_DESCRIPTION_LENGTH) {
    return json(
      { ok: false, error: `description must be 1-${MAX_DESCRIPTION_LENGTH} characters` },
      400
    );
  }

  const metadata = report.metadata ?? {};
  let metadataJson;
  try {
    metadataJson = JSON.stringify(metadata);
  } catch {
    return json({ ok: false, error: "metadata must be valid JSON" }, 400);
  }
  if (metadataJson.length > MAX_METADATA_LENGTH) {
    return json({ ok: false, error: "metadata is too large" }, 400);
  }

  const keyHash = await sha256(idempotencyKey);
  const reservation = await reserveReport(env.DB, appId, keyHash);
  if (reservation.kind === "complete") {
    return json({ ok: true, duplicate: true, issue: reservation.issue }, 200);
  }
  if (reservation.kind === "pending") {
    return json({ ok: false, error: "Report is already being processed" }, 409);
  }

  const issueBody = [
    `<!-- relay-id:${await sha256(`${appId}:${idempotencyKey}`)} -->`,
    "## Laporan otomatis",
    "",
    `- Aplikasi: ${app.name} (\`${appId}\`)`,
    `- Jenis: \`${type}\``,
    `- Versi: ${safeField(report.app_version)}`,
    `- Platform: ${safeField(report.platform)}`,
    `- Waktu diterima: ${new Date().toISOString()}`,
    "",
    "### Deskripsi",
    "",
    codeBlock(description),
    "",
    "### Metadata",
    "",
    codeBlock(JSON.stringify(metadata, null, 2))
  ].join("\n");

  let response;
  try {
    response = await fetch(
      `https://api.github.com/repos/${OWNER}/${encodeURIComponent(app.repository)}/issues`,
      {
        method: "POST",
        headers: {
          authorization: `Bearer ${env.GITHUB_TOKEN}`,
          accept: "application/vnd.github+json",
          "x-github-api-version": "2022-11-28",
          "user-agent": "wnr-laporan-relay",
          "content-type": "application/json"
        },
        body: JSON.stringify({
          title: `[${type.toUpperCase()}] ${title}`,
          body: issueBody
        })
      }
    );
  } catch {
    await releaseReport(env.DB, appId, keyHash);
    return json({ ok: false, error: "GitHub could not be reached" }, 502);
  }

  if (!response.ok) {
    console.error("GitHub issue creation failed", response.status);
    await releaseReport(env.DB, appId, keyHash);
    return json(
      { ok: false, error: "GitHub rejected the report", status: response.status },
      502
    );
  }

  const issue = await response.json();
  const result = {
    number: issue.number,
    url: issue.html_url,
    repository: `${OWNER}/${app.repository}`
  };

  try {
    const now = new Date().toISOString();
    const expiresAt = new Date(Date.now() + IDEMPOTENCY_TTL_MS).toISOString();
    await env.DB.prepare(
      "UPDATE reports SET status = 'complete', issue_number = ?, issue_url = ?, updated_at = ?, expires_at = ? WHERE app_id = ? AND idempotency_key_hash = ? AND status = 'pending'"
    )
      .bind(issue.number, issue.html_url, now, expiresAt, appId, keyHash)
      .run();
  } catch {
    console.error("Issue created but deduplication record could not be saved");
    return json({ ok: true, issue: result, deduplication_saved: false }, 201);
  }

  return json({ ok: true, issue: result }, 201);
}

async function reserveReport(db, appId, keyHash) {
  const now = new Date();
  const nowText = now.toISOString();
  const expiresAt = new Date(now.getTime() + IDEMPOTENCY_TTL_MS).toISOString();
  const inserted = await db
    .prepare(
      "INSERT INTO reports (app_id, idempotency_key_hash, status, created_at, updated_at, expires_at) VALUES (?, ?, 'pending', ?, ?, ?) ON CONFLICT(app_id, idempotency_key_hash) DO NOTHING"
    )
    .bind(appId, keyHash, nowText, nowText, expiresAt)
    .run();

  if (inserted.meta.changes === 1) return { kind: "reserved" };

  let previous = await db
    .prepare(
      "SELECT status, issue_number, issue_url, updated_at, expires_at FROM reports WHERE app_id = ? AND idempotency_key_hash = ?"
    )
    .bind(appId, keyHash)
    .first();
  if (!previous) {
    return { kind: "pending" };
  }

  if (previous.expires_at <= nowText) {
    const reclaimed = await db
      .prepare(
        "UPDATE reports SET status = 'pending', issue_number = NULL, issue_url = NULL, created_at = ?, updated_at = ?, expires_at = ? WHERE app_id = ? AND idempotency_key_hash = ? AND expires_at <= ?"
      )
      .bind(nowText, nowText, expiresAt, appId, keyHash, nowText)
      .run();
    if (reclaimed.meta.changes === 1) return { kind: "reserved" };
    previous = await db
      .prepare(
        "SELECT status, issue_number, issue_url, updated_at, expires_at FROM reports WHERE app_id = ? AND idempotency_key_hash = ?"
      )
      .bind(appId, keyHash)
      .first();
  }

  if (previous?.status === "complete") {
    return {
      kind: "complete",
      issue: { number: previous.issue_number, url: previous.issue_url }
    };
  }

  const staleBefore = new Date(now.getTime() - PENDING_STALE_MS).toISOString();
  const reclaimed = await db
    .prepare(
      "UPDATE reports SET created_at = ?, updated_at = ?, expires_at = ? WHERE app_id = ? AND idempotency_key_hash = ? AND status = 'pending' AND updated_at < ?"
    )
    .bind(nowText, nowText, expiresAt, appId, keyHash, staleBefore)
    .run();
  return reclaimed.meta.changes === 1
    ? { kind: "reserved" }
    : { kind: "pending" };
}

async function releaseReport(db, appId, keyHash) {
  await db
    .prepare(
      "DELETE FROM reports WHERE app_id = ? AND idempotency_key_hash = ? AND status = 'pending'"
    )
    .bind(appId, keyHash)
    .run();
}

async function readJson(request) {
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return {
      ok: false,
      response: json({ ok: false, error: "Content-Type must be application/json" }, 415)
    };
  }

  const reader = request.body?.getReader();
  if (!reader) {
    return { ok: false, response: json({ ok: false, error: "Empty request body" }, 400) };
  }

  const chunks = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return {
        ok: false,
        response: json({ ok: false, error: "Request body is too large" }, 413)
      };
    }
    chunks.push(value);
  }

  try {
    const text = new TextDecoder().decode(concat(chunks, size));
    const value = JSON.parse(text);
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      throw new Error("JSON body must be an object");
    }
    return { ok: true, value };
  } catch {
    return { ok: false, response: json({ ok: false, error: "Invalid JSON object" }, 400) };
  }
}

function concat(chunks, size) {
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
}

function codeBlock(value) {
  const runs = value.match(/`+/g) || [];
  const longest = runs.reduce((max, run) => Math.max(max, run.length), 2);
  const fence = "`".repeat(longest + 1);
  return `${fence}\n${value}\n${fence}`;
}

function safeField(value) {
  if (value === undefined || value === null || value === "") return "tidak dicantumkan";
  return String(value).replace(/[\r\n`]/g, " ").slice(0, 200);
}

function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function sha256(value) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
}

async function constantTimeEqual(left, right) {
  const [leftHash, rightHash] = await Promise.all([sha256(left), sha256(right)]);
  let difference = 0;
  for (let i = 0; i < leftHash.length; i++) {
    difference |= leftHash.charCodeAt(i) ^ rightHash.charCodeAt(i);
  }
  return difference === 0;
}

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extraHeaders
    }
  });
}
