import test from "node:test";
import assert from "node:assert/strict";
import worker from "./worker.js";
import { dashboardHtml } from "./dashboard.js";

const issuer = "https://team.cloudflareaccess.com";

test("dashboard has valid mobile HTML and refuses access before Access setup", async () => {
  const script = dashboardHtml.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  const response = await worker.fetch(new Request("https://laporan.test/dashboard"), {});

  assert.ok(script);
  assert.doesNotThrow(() => new Function(script));
  assert.match(dashboardHtml, /Daftarkan aplikasi/);
  assert.match(dashboardHtml, /data-page="guide"/);
  assert.match(dashboardHtml, /integration-example/);
  assert.match(dashboardHtml, /window\.location\.origin/);
  assert.match(dashboardHtml, /repeat\(4,minmax\(0,1fr\)\)/);
  assert.equal(response.status, 503);
});

test("public login gateway works on both Relay hostnames", async () => {
  for (const hostname of ["bug.zevo.biz.id", "laporan.appwnr.workers.dev"]) {
    const response = await worker.fetch(new Request(`https://${hostname}/`), {});
    const html = await response.text();
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type"), /text\/html/);
    assert.match(html, /WNR Relay/);
    assert.match(html, /href=\"\/dashboard\"/);
    assert.match(html, /Cloudflare Access/);
  }
});

test("health endpoint responds on the custom domain and workers.dev hostname", async () => {
  for (const hostname of ["bug.zevo.biz.id", "laporan.appwnr.workers.dev"]) {
    const response = await worker.fetch(new Request(`https://${hostname}/health`), {});
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true, service: "laporan-relay" });
  }
});

test("legacy dashboard wildcard URL is redirected to the canonical login URL", async () => {
  const response = await worker.fetch(new Request("https://laporan.test/dashboard*"), {});
  assert.equal(response.status, 302);
  assert.equal(response.headers.get("location"), "https://laporan.test/dashboard");
});

test("JSON responses include browser security headers", async () => {
  const response = await worker.fetch(new Request("https://laporan.test/health"), {});
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("malformed Access JSON claims are rejected without throwing", async () => {
  const token = [base64url(JSON.stringify({ alg: "RS256", kid: "k" })), base64url("null"), "signature"].join(".");
  const response = await worker.fetch(
    new Request("https://laporan.test/api/v1/admin/apps", {
      headers: { "cf-access-jwt-assertion": token }
    }),
    { ACCESS_TEAM_DOMAIN: issuer, ACCESS_AUD: "dashboard-aud" }
  );
  assert.equal(response.status, 401);
});

test("admin API fails closed when Access is not configured", async () => {
  const response = await worker.fetch(
    new Request("https://laporan.test/api/v1/admin/apps"),
    { REGISTRY_ADMIN_TOKEN: "legacy-token" }
  );

  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /Cloudflare Access/);
});

test("admin API rejects missing and invalid Access assertions", async () => {
  const env = { ACCESS_TEAM_DOMAIN: issuer, ACCESS_AUD: "dashboard-aud" };
  const missing = await worker.fetch(
    new Request("https://laporan.test/api/v1/admin/apps"),
    env
  );
  const invalid = await worker.fetch(
    new Request("https://laporan.test/api/v1/admin/apps", {
      headers: { "cf-access-jwt-assertion": "not-a-jwt" }
    }),
    env
  );

  assert.equal(missing.status, 401);
  assert.equal(invalid.status, 401);
});

test("admin API accepts a valid signed Access assertion", async () => {
  const keyPair = await crypto.subtle.generateKey(
    {
      name: "RSASSA-PKCS1-v1_5",
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256"
    },
    true,
    ["sign", "verify"]
  );
  const jwk = await crypto.subtle.exportKey("jwk", keyPair.publicKey);
  jwk.kid = "test-key";
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    assert.equal(url, `${issuer}/cdn-cgi/access/certs`);
    return new Response(JSON.stringify({ keys: [jwk] }), {
      headers: { "content-type": "application/json" }
    });
  };

  try {
    const token = await signToken(keyPair.privateKey, {
      iss: issuer,
      aud: ["dashboard-aud"],
      email: "admin@example.com",
      exp: Math.floor(Date.now() / 1000) + 60
    });
    const db = {
      prepare(query) {
        return {
          bind() { return this; },
          async first() { return { total: 1 }; },
          async all() {
            if (query.includes("FROM reports r LEFT JOIN apps")) {
              return { results: [{
                app_id: "orphan-app",
                app_name: null,
                repository: null,
                report_type: "bug",
                title: "Old report still present",
                description: "Keep visible even if registry entry is gone.",
                status: "complete",
                created_at: "2025-01-01"
              }] };
            }
            return {
              results: [{
                app_id: "quran-cgs",
                name: "QuranKu",
                repository: "quran-cgs",
                enabled: 1,
                created_at: "2025-01-01",
                updated_at: "2025-01-01"
              }]
            };
          }
        };
      }
    };
    const response = await worker.fetch(
      new Request("https://laporan.test/api/v1/admin/apps", {
        headers: { "cf-access-jwt-assertion": token }
      }),
      { ACCESS_TEAM_DOMAIN: issuer, ACCESS_AUD: "dashboard-aud", DB: db }
    );
    const body = await response.json();
    const dashboardApi = await worker.fetch(
      new Request("https://laporan.test/dashboard/api/v1/admin/apps", {
        headers: { "cf-access-jwt-assertion": token }
      }),
      { ACCESS_TEAM_DOMAIN: issuer, ACCESS_AUD: "dashboard-aud", DB: db }
    );
    const dashboardApiBody = await dashboardApi.json();
    const dashboard = await worker.fetch(
      new Request("https://laporan.test/dashboard", {
        headers: { "cf-access-jwt-assertion": token }
      }),
      { ACCESS_TEAM_DOMAIN: issuer, ACCESS_AUD: "dashboard-aud", DB: db }
    );
    const badFilter = await worker.fetch(
      new Request("https://laporan.test/api/v1/admin/reports?type=not-real", {
        headers: { "cf-access-jwt-assertion": token }
      }),
      { ACCESS_TEAM_DOMAIN: issuer, ACCESS_AUD: "dashboard-aud", DB: db }
    );
    const orphanReports = await worker.fetch(
      new Request("https://laporan.test/dashboard/api/v1/admin/reports?page=1", {
        headers: { "cf-access-jwt-assertion": token }
      }),
      { ACCESS_TEAM_DOMAIN: issuer, ACCESS_AUD: "dashboard-aud", DB: db }
    );
    const orphanBody = await orphanReports.json();

    assert.equal(response.status, 200);
    assert.equal(body.apps[0].repository, "wnr-code/quran-cgs");
    assert.equal(dashboardApi.status, 200);
    assert.equal(dashboardApiBody.apps[0].app_id, "quran-cgs");
    assert.equal(dashboard.status, 200);
    assert.equal(badFilter.status, 400);
    assert.equal(orphanReports.status, 200);
    assert.equal(orphanBody.reports[0].app_name, "orphan-app");
    assert.equal(orphanBody.reports[0].repository, "Repository tidak tersedia");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Access assertions with a different audience are rejected", async () => {
  const token = ["{}", base64url(JSON.stringify({
    iss: issuer,
    aud: ["wrong-audience"],
    exp: Math.floor(Date.now() / 1000) + 60
  })), "signature"].join(".");
  const response = await worker.fetch(
    new Request("https://laporan.test/api/v1/admin/apps", {
      headers: { "cf-access-jwt-assertion": token }
    }),
    { ACCESS_TEAM_DOMAIN: issuer, ACCESS_AUD: "dashboard-aud" }
  );

  assert.equal(response.status, 401);
});

test("report endpoint rejects malformed metadata and untrusted content types", async () => {
  const appKey = "test-app-secret";
  const appHash = await sha256ForTest(appKey);
  const env = {
    GITHUB_TOKEN: "configured",
    DB: {
      prepare(query) {
        return {
          bind() {
            return {
              async first() {
                if (query.includes("SELECT app_id, name")) {
                  return { app_id: "sample-app", name: "Sample", repository: "sample", enabled: 1, key_hash: appHash };
                }
                return null;
              }
            };
          }
        };
      }
    }
  };
  const invalidType = await worker.fetch(
    new Request("https://laporan.test/api/v1/report", {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8", "x-app-id": "sample-app", "x-app-key": appKey, "idempotency-key": "request-123456" },
      body: JSON.stringify({ type: "bug", title: "A title", description: "A description", metadata: [] })
    }), env
  );
  const invalidContentType = await worker.fetch(
    new Request("https://laporan.test/api/v1/report", {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: "{}"
    }), env
  );

  assert.equal(invalidType.status, 400);
  assert.match((await invalidType.json()).error, /metadata/);
  assert.equal(invalidContentType.status, 415);
});

test("unexpected database failures return a safe JSON error", async () => {
  const response = await worker.fetch(
    new Request("https://laporan.test/api/v1/report", {
      method: "POST",
      headers: { "content-type": "application/json", "x-app-id": "sample-app" },
      body: "{}"
    }),
    { GITHUB_TOKEN: "configured", DB: { prepare() { throw new Error("private detail"); } } }
  );
  const body = await response.json();
  assert.equal(response.status, 500);
  assert.doesNotMatch(JSON.stringify(body), /private detail/);
  assert.match(response.headers.get("content-type"), /application\/json/);
});

async function sha256ForTest(value) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Buffer.from(digest).toString("hex");
}

async function signToken(privateKey, claims) {
  const header = base64url(JSON.stringify({ alg: "RS256", kid: "test-key" }));
  const payload = base64url(JSON.stringify(claims));
  const input = `${header}.${payload}`;
  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    privateKey,
    new TextEncoder().encode(input)
  );
  return `${input}.${Buffer.from(signature).toString("base64url")}`;
}

function base64url(value) {
  return Buffer.from(value).toString("base64url");
}
