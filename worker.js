import { dashboardHtml } from "./dashboard.js";
import { loginHtml } from "./login.js";

const OWNER = "wnr-code";
const REPORT_PATH = "/api/v1/report";
const MAX_BODY_BYTES = 32 * 1024;
const MAX_DESCRIPTION_LENGTH = 16_000;
const MAX_METADATA_LENGTH = 8_000;
const IDEMPOTENCY_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const PENDING_STALE_MS = 10 * 60 * 1000;
const ACCESS_JWKS_TTL_MS = 5 * 60 * 1000;
let accessJwksCache;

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
    try {
      const url = new URL(request.url);

      if (request.method === "GET" && url.pathname === "/health") {
        return json({ ok: true, service: "laporan-relay" });
      }

      if (request.method === "GET" && url.pathname === "/dashboard*") {
        return new Response(null, {
          status: 302,
          headers: { ...securityHeaders(), location: `${url.origin}/dashboard` }
        });
      }

      if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/login")) {
        return new Response(loginHtml, {
          headers: {
            ...securityHeaders(),
            "content-type": "text/html; charset=utf-8",
            "cache-control": "no-store",
            "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'"
          }
        });
      }

      if (url.pathname.startsWith("/dashboard/api/v1/admin/")) {
        const adminUrl = new URL(request.url);
        adminUrl.pathname = adminUrl.pathname.slice("/dashboard".length);
        return await handleAdminApi(request, env, adminUrl);
      }

      if (url.pathname === "/dashboard" && request.method === "GET") {
        const identity = await authorizeAdmin(request, env);
        if (!identity.ok) return identity.response;
        return new Response(dashboardHtml, {
          headers: {
            ...securityHeaders(),
            "content-type": "text/html; charset=utf-8",
            "cache-control": "no-store",
            "content-security-policy": "default-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'"
          }
        });
      }

      if (url.pathname.startsWith("/api/v1/admin/")) {
        return await handleAdminApi(request, env, url);
      }

      if (url.pathname === REPORT_PATH) {
        if (request.method !== "POST") {
          return json({ ok: false, error: "Method not allowed" }, 405, {
            allow: "POST"
          });
        }
        return await handleReport(request, env);
      }

      return json({ ok: false, error: "Not found" }, 404);
    } catch (error) {
      console.error("Request failed");
      return json({ ok: false, error: "Terjadi kesalahan pada layanan. Coba lagi nanti." }, 500);
    }
  },

  async scheduled(_event, env) {
    await env.DB.prepare("DELETE FROM reports WHERE expires_at <= ?")
      .bind(new Date().toISOString())
      .run();
  }
};

async function handleAdminApi(request, env, url) {
  const identity = await authorizeAdmin(request, env);
  if (!identity.ok) return identity.response;

  const path = url.pathname;
  if (path === "/api/v1/admin/session" && request.method === "GET") {
    return json({ ok: true, identity: { email: identity.claims.email || "" } });
  }
  if (path === "/api/v1/admin/overview" && request.method === "GET") {
    return handleOverview(env);
  }
  if (path === "/api/v1/admin/apps") {
    if (request.method === "GET") return listApps(env);
    if (request.method === "POST") {
      if (!sameOrigin(request, url)) return json({ ok: false, error: "Origin ditolak" }, 403);
      return createApp(request, env);
    }
    return methodNotAllowed("GET, POST");
  }

  const appKeyRoute = path.match(/^\/api\/v1\/admin\/apps\/([a-z0-9][a-z0-9_-]{1,63})\/key$/);
  if (appKeyRoute) {
    if (request.method !== "POST") return methodNotAllowed("POST");
    if (!sameOrigin(request, url)) return json({ ok: false, error: "Origin ditolak" }, 403);
    return rotateAppKey(env, appKeyRoute[1]);
  }

  const appRoute = path.match(/^\/api\/v1\/admin\/apps\/([a-z0-9][a-z0-9_-]{1,63})$/);
  if (appRoute) {
    if (request.method !== "PATCH") return methodNotAllowed("PATCH");
    if (!sameOrigin(request, url)) return json({ ok: false, error: "Origin ditolak" }, 403);
    return updateApp(request, env, appRoute[1]);
  }

  if (path === "/api/v1/admin/reports" && request.method === "GET") {
    return listReports(env, url);
  }
  return json({ ok: false, error: "Not found" }, 404);
}

function methodNotAllowed(allow) {
  return json({ ok: false, error: "Method not allowed" }, 405, { allow });
}

function sameOrigin(request, url) {
  return request.headers.get("origin") === url.origin;
}

async function authorizeAdmin(request, env) {
  const issuer = String(env.ACCESS_TEAM_DOMAIN || "").replace(/\/+$/, "");
  const audiences = String(env.ACCESS_AUD || "").split(",").map((item) => item.trim()).filter(Boolean);
  let issuerUrl;
  try {
    issuerUrl = new URL(issuer);
  } catch {
    issuerUrl = null;
  }
  if (
    !issuerUrl ||
    issuerUrl.protocol !== "https:" ||
    issuerUrl.pathname !== "/" ||
    issuerUrl.search ||
    issuerUrl.hash ||
    issuerUrl.username ||
    issuerUrl.password ||
    !audiences.length
  ) {
    return {
      ok: false,
      response: json({ ok: false, error: "Cloudflare Access belum dikonfigurasi" }, 503)
    };
  }

  const token = request.headers.get("cf-access-jwt-assertion") || "";
  const claims = await verifyAccessToken(token, issuer, audiences);
  if (!claims) {
    return { ok: false, response: json({ ok: false, error: "Akses ditolak" }, 401) };
  }
  return { ok: true, claims };
}

async function verifyAccessToken(token, issuer, audiences) {
  if (token.length > 8192) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  let header;
  let claims;
  try {
    header = JSON.parse(decodeBase64Url(parts[0]));
    claims = JSON.parse(decodeBase64Url(parts[1]));
  } catch {
    return null;
  }
  if (
    !header || typeof header !== "object" || Array.isArray(header) ||
    !claims || typeof claims !== "object" || Array.isArray(claims) ||
    header.alg !== "RS256" || typeof header.kid !== "string" ||
    header.kid.length < 1 || header.kid.length > 256
  ) return null;
  if (claims.iss !== issuer) return null;
  const tokenAudiences = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  if (!tokenAudiences.every((audience) => typeof audience === "string")) return null;
  if (!audiences.some((audience) => tokenAudiences.includes(audience))) return null;
  const now = Math.floor(Date.now() / 1000);
  if (!Number.isFinite(claims.exp) || claims.exp <= now) return null;
  if (claims.nbf !== undefined && (!Number.isFinite(claims.nbf) || claims.nbf > now + 60)) return null;

  try {
    let keys = await getAccessJwks(issuer, false);
    let jwk = keys.find((key) => key.kid === header.kid);
    if (!jwk) {
      keys = await getAccessJwks(issuer, true);
      jwk = keys.find((key) => key.kid === header.kid);
    }
    if (!jwk) return null;
    const publicKey = await crypto.subtle.importKey(
      "jwk",
      jwk,
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["verify"]
    );
    const valid = await crypto.subtle.verify(
      "RSASSA-PKCS1-v1_5",
      publicKey,
      decodeBase64UrlBytes(parts[2]),
      new TextEncoder().encode(`${parts[0]}.${parts[1]}`)
    );
    return valid ? claims : null;
  } catch {
    return null;
  }
}

async function getAccessJwks(issuer, refresh) {
  if (!refresh && accessJwksCache?.issuer === issuer && accessJwksCache.expires > Date.now()) {
    return accessJwksCache.keys;
  }
  if (
    refresh &&
    accessJwksCache?.issuer === issuer &&
    accessJwksCache.refreshedAt > Date.now() - 30_000
  ) {
    return accessJwksCache.keys;
  }
  const response = await fetch(`${issuer}/cdn-cgi/access/certs`, {
    headers: { accept: "application/json" }
  });
  if (!response.ok) throw new Error("Access signing keys could not be loaded");
  const document = await response.json();
  if (!Array.isArray(document.keys)) throw new Error("Invalid Access signing keys");
  accessJwksCache = {
    issuer,
    keys: document.keys,
    expires: Date.now() + ACCESS_JWKS_TTL_MS,
    refreshedAt: Date.now()
  };
  return accessJwksCache.keys;
}

function decodeBase64Url(value) {
  return new TextDecoder().decode(decodeBase64UrlBytes(value));
}

function decodeBase64UrlBytes(value) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  return Uint8Array.from(atob(padded), (char) => char.charCodeAt(0));
}

async function listApps(env) {
  const result = await env.DB.prepare(
    "SELECT app_id, name, repository, enabled, created_at, updated_at FROM apps ORDER BY app_id"
  ).all();
  const apps = (result.results || []).map((app) => ({
    app_id: app.app_id,
    name: app.name,
    repository: `${OWNER}/${app.repository}`,
    enabled: app.enabled === 1,
    created_at: app.created_at,
    updated_at: app.updated_at
  }));
  return json({ ok: true, apps });
}

async function handleOverview(env) {
  const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const [apps, reports, recent] = await Promise.all([
    env.DB.prepare("SELECT COUNT(*) AS total, SUM(enabled) AS enabled FROM apps").first(),
    env.DB.prepare(
      "SELECT COUNT(*) AS total, SUM(CASE WHEN status = 'complete' THEN 1 ELSE 0 END) AS delivered, SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending, SUM(CASE WHEN created_at >= ? THEN 1 ELSE 0 END) AS last_7_days FROM reports"
    ).bind(since).first(),
    env.DB.prepare(
      "SELECT r.app_id, a.name AS app_name, a.repository, r.title, r.report_type, r.status, r.issue_url, r.created_at FROM reports r LEFT JOIN apps a ON a.app_id = r.app_id ORDER BY r.created_at DESC LIMIT 6"
    ).all()
  ]);
  return json({
    ok: true,
    stats: {
      apps: apps?.total || 0,
      enabled_apps: apps?.enabled || 0,
      reports: reports?.total || 0,
      delivered: reports?.delivered || 0,
      pending: reports?.pending || 0,
      last_7_days: reports?.last_7_days || 0
    },
    recent: (recent.results || []).map(formatReport)
  });
}

async function createApp(request, env) {
  const body = await readJson(request);
  if (!body.ok) return body.response;
  if (["app_id", "name", "repository"].some((field) => typeof body.value[field] !== "string")) {
    return json({ ok: false, error: "app_id, name, and repository must be strings" }, 400);
  }
  const appId = body.value.app_id.trim();
  const name = body.value.name.trim();
  const repository = body.value.repository.trim();
  const invalid = validateApp(appId, name, repository);
  if (invalid) return json({ ok: false, error: invalid }, 400);
  const repoError = await verifyRepository(env, repository);
  if (repoError) return json({ ok: false, error: repoError }, 400);

  const appKey = randomToken();
  const now = new Date().toISOString();
  const insert = await env.DB.prepare(
    "INSERT INTO apps (app_id, name, repository, enabled, key_hash, created_at, updated_at) VALUES (?, ?, ?, 1, ?, ?, ?) ON CONFLICT(app_id) DO NOTHING"
  )
    .bind(appId, name, repository, await sha256(appKey), now, now)
    .run();
  if (insert.meta.changes !== 1) {
    return json({ ok: false, error: "ID aplikasi sudah terdaftar" }, 409);
  }
  return json({
    ok: true,
    app_id: appId,
    repository: `${OWNER}/${repository}`,
    app_key: appKey
  }, 201);
}

async function updateApp(request, env, appId) {
  const body = await readJson(request);
  if (!body.ok) return body.response;
  const current = await env.DB.prepare("SELECT * FROM apps WHERE app_id = ?").bind(appId).first();
  if (!current) return json({ ok: false, error: "Aplikasi tidak ditemukan" }, 404);

  if (body.value.name !== undefined && typeof body.value.name !== "string") {
    return json({ ok: false, error: "name harus berupa string" }, 400);
  }
  if (body.value.repository !== undefined && typeof body.value.repository !== "string") {
    return json({ ok: false, error: "repository harus berupa string" }, 400);
  }
  const name = (body.value.name ?? current.name).trim();
  const repository = (body.value.repository ?? current.repository).trim();
  const enabled = body.value.enabled === undefined ? current.enabled === 1 : body.value.enabled;
  const invalid = validateApp(appId, name, repository);
  if (invalid) return json({ ok: false, error: invalid }, 400);
  if (typeof enabled !== "boolean") {
    return json({ ok: false, error: "enabled harus berupa boolean" }, 400);
  }
  if (repository !== current.repository) {
    const repoError = await verifyRepository(env, repository);
    if (repoError) return json({ ok: false, error: repoError }, 400);
  }
  await env.DB.prepare(
    "UPDATE apps SET name = ?, repository = ?, enabled = ?, updated_at = ? WHERE app_id = ?"
  )
    .bind(name, repository, enabled ? 1 : 0, new Date().toISOString(), appId)
    .run();
  return json({ ok: true });
}

async function rotateAppKey(env, appId) {
  const appKey = randomToken();
  const result = await env.DB.prepare(
    "UPDATE apps SET key_hash = ?, updated_at = ? WHERE app_id = ?"
  )
    .bind(await sha256(appKey), new Date().toISOString(), appId)
    .run();
  if (result.meta.changes !== 1) return json({ ok: false, error: "Aplikasi tidak ditemukan" }, 404);
  return json({ ok: true, app_id: appId, app_key: appKey });
}

function validateApp(appId, name, repository) {
  if (!/^[a-z0-9][a-z0-9_-]{1,63}$/.test(appId)) return "ID aplikasi tidak valid";
  if (!name || name.length > 120) return "Nama harus 1-120 karakter";
  if (!/^[A-Za-z0-9._-]{1,100}$/.test(repository)) return "Nama repository tidak valid";
  return "";
}

async function verifyRepository(env, repository) {
  if (!env.GITHUB_TOKEN) return "Integrasi GitHub belum dikonfigurasi";
  let response;
  try {
    response = await fetch(`https://api.github.com/repos/${OWNER}/${encodeURIComponent(repository)}`, {
      headers: {
        authorization: `Bearer ${env.GITHUB_TOKEN}`,
        accept: "application/vnd.github+json",
        "x-github-api-version": "2022-11-28",
        "user-agent": "wnr-laporan-relay"
      }
    });
  } catch {
    return "Repository GitHub tidak dapat diperiksa";
  }
  if (response.status === 404) return "Repository tidak ditemukan atau token tidak memiliki akses";
  if (!response.ok) return `GitHub menolak pemeriksaan repository (${response.status})`;
  const repo = await response.json();
  if (!repo.has_issues) return "Issues harus diaktifkan pada repository";
  return "";
}

async function listReports(env, url) {
  const rawPage = url.searchParams.get("page") || "1";
  if (!/^[1-9]\d{0,4}$/.test(rawPage)) {
    return json({ ok: false, error: "Nomor halaman tidak valid" }, 400);
  }
  const page = Number.parseInt(rawPage, 10);
  if (page > 10_000) {
    return json({ ok: false, error: "Nomor halaman melewati batas" }, 400);
  }
  const limit = 50;
  const filters = [];
  const values = [];
  const appId = url.searchParams.get("app_id") || "";
  const type = url.searchParams.get("type") || "";
  const status = url.searchParams.get("status") || "";
  if (appId && !/^[a-z0-9][a-z0-9_-]{1,63}$/.test(appId)) {
    return json({ ok: false, error: "Filter app_id tidak valid" }, 400);
  }
  if (appId) {
    filters.push("r.app_id = ?");
    values.push(appId);
  }
  if (type && !REPORT_TYPES.has(type)) {
    return json({ ok: false, error: "Filter kategori tidak valid" }, 400);
  }
  if (type) {
    filters.push("r.report_type = ?");
    values.push(type);
  }
  if (status && status !== "complete" && status !== "pending") {
    return json({ ok: false, error: "Filter status tidak valid" }, 400);
  }
  if (status === "complete" || status === "pending") {
    filters.push("r.status = ?");
    values.push(status);
  }
  const where = filters.length ? `WHERE ${filters.join(" AND ")}` : "";
  const [count, rows] = await Promise.all([
    env.DB.prepare(`SELECT COUNT(*) AS total FROM reports r ${where}`).bind(...values).first(),
    env.DB.prepare(
      `SELECT r.app_id, a.name AS app_name, a.repository, r.report_type, r.title, r.description, r.app_version, r.platform, r.metadata_json, r.status, r.issue_number, r.issue_url, r.created_at FROM reports r LEFT JOIN apps a ON a.app_id = r.app_id ${where} ORDER BY r.created_at DESC LIMIT ? OFFSET ?`
    ).bind(...values, limit, (page - 1) * limit).all()
  ]);
  return json({
    ok: true,
    reports: (rows.results || []).map(formatReport),
    page,
    total: count?.total || 0,
    per_page: limit
  });
}

function formatReport(report) {
  return {
    app_id: report.app_id,
    app_name: report.app_name || report.app_id || "Aplikasi tidak diketahui",
    repository: report.repository ? `${OWNER}/${report.repository}` : "Repository tidak tersedia",
    type: report.report_type || "",
    title: report.title || "(laporan lama)",
    description: report.description || "",
    app_version: report.app_version || "",
    platform: report.platform || "",
    metadata: parseMetadata(report.metadata_json),
    status: report.status,
    issue_number: report.issue_number || null,
    issue_url: report.issue_url || "",
    created_at: report.created_at
  };
}

function parseMetadata(value) {
  if (!value) return {};
  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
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

  if (report.type !== undefined && typeof report.type !== "string") {
    return json({ ok: false, error: "type must be a string" }, 400);
  }
  const type = (report.type || "bug").trim().toLowerCase();
  if (!REPORT_TYPES.has(type)) {
    return json({ ok: false, error: "Unsupported report type" }, 400);
  }

  if (typeof report.title !== "string" || typeof report.description !== "string") {
    return json({ ok: false, error: "title and description must be strings" }, 400);
  }
  const title = report.title.trim().replace(/\s+/g, " ");
  const description = report.description.trim();
  if (!title || title.length > 200) {
    return json({ ok: false, error: "title must be 1-200 characters" }, 400);
  }
  if (!description || description.length > MAX_DESCRIPTION_LENGTH) {
    return json(
      { ok: false, error: `description must be 1-${MAX_DESCRIPTION_LENGTH} characters` },
      400
    );
  }

  for (const field of ["app_version", "platform"]) {
    if (report[field] !== undefined && report[field] !== null && typeof report[field] !== "string") {
      return json({ ok: false, error: `${field} must be a string` }, 400);
    }
    if (typeof report[field] === "string" && report[field].length > 200) {
      return json({ ok: false, error: `${field} must be at most 200 characters` }, 400);
    }
  }
  const metadata = report.metadata ?? {};
  if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) {
    return json({ ok: false, error: "metadata must be a JSON object" }, 400);
  }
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
  const cinvoCategory = appId === "cinvo" && /^(?:android_[a-z_]+|netshort_catalog_failure|provider_[a-z0-9_]+_(?:catalog|detail|playback)_failure)$/.test(metadata.category || "") ? metadata.category : null;
  let reservation = await reserveReport(env.DB, appId, keyHash);
  if (reservation.kind === "complete" && cinvoCategory) {
    const state = await githubIssueState(app.repository, reservation.issue?.number, env.GITHUB_TOKEN);
    if (state === "unavailable") return json({ ok: false, error: "Could not verify existing issue" }, 503);
    if (state === "closed") {
      const deleted = await env.DB.prepare("DELETE FROM reports WHERE app_id = ? AND idempotency_key_hash = ? AND status = 'complete' AND issue_number = ?")
        .bind(appId, keyHash, reservation.issue.number).run();
      if (deleted.meta.changes !== 1) return json({ ok: false, error: "Report is already being processed" }, 409);
      reservation = await reserveReport(env.DB, appId, keyHash);
    }
  }
  if (reservation.kind === "complete") {
    if (cinvoCategory && !(await appendCinvoOccurrence(app.repository, reservation.issue?.number, cinvoCategory, report, metadata, env.GITHUB_TOKEN))) return json({ ok: false, error: "Could not append diagnostic occurrence" }, 503);
    return json({ ok: true, duplicate: true, issue: reservation.issue }, 200);
  }
  if (reservation.kind === "pending") {
    return json({ ok: false, error: "Report is already being processed" }, 409);
  }

  await env.DB.prepare(
    "UPDATE reports SET report_type = ?, title = ?, description = ?, app_version = ?, platform = ?, metadata_json = ?, updated_at = ? WHERE app_id = ? AND idempotency_key_hash = ? AND status = 'pending'"
  )
    .bind(
      type,
      title,
      description,
      safeField(report.app_version),
      safeField(report.platform),
      metadataJson,
      new Date().toISOString(),
      appId,
      keyHash
    )
    .run();

  if (cinvoCategory) {
    const found = await findOpenCinvoIssue(app.repository, `[${type.toUpperCase()}] ${title}`, cinvoCategory, env.GITHUB_TOKEN);
    if (found.kind === "unavailable") {
      await releaseReport(env.DB, appId, keyHash);
      return json({ ok: false, error: "Could not check open issues" }, 503);
    }
    if (found.kind === "match") {
      if (!(await appendCinvoOccurrence(app.repository, found.issue.number, cinvoCategory, report, metadata, env.GITHUB_TOKEN))) {
        await releaseReport(env.DB, appId, keyHash);
        return json({ ok: false, error: "Could not append diagnostic occurrence" }, 503);
      }
      const now = new Date().toISOString();
      const expiresAt = new Date(Date.now() + IDEMPOTENCY_TTL_MS).toISOString();
      await env.DB.prepare("UPDATE reports SET status = 'complete', issue_number = ?, issue_url = ?, updated_at = ?, expires_at = ? WHERE app_id = ? AND idempotency_key_hash = ? AND status = 'pending'")
        .bind(found.issue.number, found.issue.url, now, expiresAt, appId, keyHash).run();
      return json({ ok: true, duplicate: true, issue: found.issue }, 200);
    }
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

export async function githubIssueState(repository, number, token, fetcher = fetch) {
  if (!Number.isSafeInteger(number) || number < 1) return "unavailable";
  try {
    const response = await fetcher(`https://api.github.com/repos/${OWNER}/${encodeURIComponent(repository)}/issues/${number}`, {
      headers:{authorization:`Bearer ${token}`,accept:"application/vnd.github+json","user-agent":"wnr-laporan-relay"}, signal:AbortSignal.timeout(6000)
    });
    if (!response.ok) return "unavailable";
    const result = await response.json();
    return result.state === "open" || result.state === "closed" ? result.state : "unavailable";
  } catch { return "unavailable"; }
}
export async function findOpenCinvoIssue(repository, title, category, token, fetcher = fetch) {
  try {
    for (let page=1; page<=10; page++) {
      const url = `https://api.github.com/repos/${OWNER}/${encodeURIComponent(repository)}/issues?state=open&per_page=100&page=${page}`;
      const response = await fetcher(url, {headers:{authorization:`Bearer ${token}`,accept:"application/vnd.github+json","user-agent":"wnr-laporan-relay"}, signal:AbortSignal.timeout(6000)});
      if (!response.ok) return {kind:"unavailable"};
      const issues = await response.json();
      if (!Array.isArray(issues)) return {kind:"unavailable"};
      const marker = `"category": "${category}"`;
      const found = issues.find(item => !item.pull_request && item.title === title && typeof item.body === "string" && item.body.includes(marker) && Number.isSafeInteger(item.number) && item.number > 0);
      if (found) return {kind:"match",issue:{number:found.number,url:`https://github.com/${OWNER}/${repository}/issues/${found.number}`}};
      if (issues.length < 100) return {kind:"none"};
    }
    return {kind:"unavailable"};
  } catch { return {kind:"unavailable"}; }
}


export async function appendCinvoOccurrence(repository, issueNumber, category, report, metadata, token, fetcher = fetch) {
  if (!Number.isSafeInteger(issueNumber) || issueNumber < 1 || !/^([a-z0-9_]+)$/.test(category)) return false;
  const diagnostic = metadata && typeof metadata === "object" && !Array.isArray(metadata) ? metadata.diagnostic : null;
  if (!diagnostic || typeof diagnostic !== "object" || Array.isArray(diagnostic)) return true;
  const body = [
    "## Kejadian otomatis berikutnya",
    "",
    `- Waktu: ${new Date().toISOString()}`,
    `- Versi: ${safeField(report.app_version)}`,
    `- Platform: ${safeField(report.platform)}`,
    `- Kategori: \`${category}\``,
    "",
    "### Diagnostik",
    "",
    codeBlock(JSON.stringify(diagnostic, null, 2))
  ].join("\\n");
  try {
    const response = await fetcher(`https://api.github.com/repos/${OWNER}/${encodeURIComponent(repository)}/issues/${issueNumber}/comments`, {
      method: "POST",
      headers: {authorization:`Bearer ${token}`,accept:"application/vnd.github+json","x-github-api-version":"2022-11-28","user-agent":"wnr-laporan-relay","content-type":"application/json"},
      body: JSON.stringify({body}),
      signal: AbortSignal.timeout(6000)
    });
    return response.ok;
  } catch { return false; }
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
  const contentType = request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
  if (contentType !== "application/json") {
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

function securityHeaders() {
  return {
    "x-content-type-options": "nosniff",
    "x-frame-options": "DENY",
    "referrer-policy": "no-referrer",
    "permissions-policy": "camera=(), microphone=(), geolocation=()"
  };
}

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...securityHeaders(),
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extraHeaders
    }
  });
}
