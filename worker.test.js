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
  assert.match(dashboardHtml, /@media\(max-width:680px\)/);
  assert.equal(response.status, 503);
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
      prepare() {
        return {
          async all() {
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

    assert.equal(response.status, 200);
    assert.equal(body.apps[0].repository, "wnr-code/quran-cgs");
    assert.equal(dashboard.status, 200);
    assert.equal(badFilter.status, 400);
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
