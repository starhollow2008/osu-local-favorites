import test from "node:test";
import assert from "node:assert/strict";
import worker, { OAuthStore } from "../src/index.mjs";

const ORIGIN = "https://osu.ppy.sh";
const USERSCRIPT_ORIGIN = "chrome-extension://test-extension-id";
const WORKER_ORIGIN = "https://local-favorites-auth.example.workers.dev";
const CLIENT_ID = "123456";
const ENCRYPTION_KEY = "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=";
function base64UrlForTest(bytes) { return Buffer.from(bytes).toString("base64url"); }

function makeEnv(fetchImpl = globalThis.fetch) {
  const values = new Map();
  let lock = Promise.resolve();
  let lockActive = false;
  let alarmAt = null;
  let listCalls = 0;
  const storage = {
    transaction(callback) {
      const operation = lock.then(async () => {
        lockActive = true;
        try { return await callback(storage); }
        finally { lockActive = false; }
      });
      lock = operation.catch(() => {});
      return operation;
    },
    async get(key) { return values.get(key); },
    async put(key, value) { values.set(key, value); },
    async delete(key) { values.delete(key); },
    async list({ prefix = "" } = {}) { listCalls++; return new Map([...values].filter(([key]) => key.startsWith(prefix))); },
    async setAlarm(value) { alarmAt = value; },
    async deleteAlarm() { alarmAt = null; },
  };
  const state = { storage };
  const env = {
    OSU_CLIENT_ID: CLIENT_ID,
    OSU_CLIENT_SECRET: "worker-only-secret",
    GITHUB_CLIENT_ID: "github-client-id",
    GITHUB_CLIENT_SECRET: "github-worker-only-secret",
    OSU_TOKEN_ENCRYPTION_KEY: ENCRYPTION_KEY,
    fetchForTest: fetchImpl,
    isInsideLock: () => lockActive,
  };
  const object = new OAuthStore(state, env);
  env.AUTH_STORE = {
    idFromName: () => "global",
    get: () => ({ fetch: (request) => object.fetch(request) }),
  };
  return { env, object, state, values, get alarmAt() { return alarmAt; }, get listCalls() { return listCalls; } };
}

test("GitHub callback is hosted on the Worker and returns only code/state to the opener", async () => {
  const { env } = makeEnv();
  const started = await worker.fetch(new Request(`${WORKER_ORIGIN}/github/start`, {
    method: "POST", headers: { Origin: USERSCRIPT_ORIGIN, "Content-Type": "application/json" },
    body: JSON.stringify({ state: "a".repeat(64), challenge: "A".repeat(43) }),
  }), env);
  assert.equal(started.status, 200);
  const { continueUrl } = await started.json();
  const continued = await worker.fetch(new Request(continueUrl), env);
  assert.equal(continued.status, 302);
  const authorize = new URL(continued.headers.get("Location"));
  assert.equal(authorize.origin, "https://github.com");
  assert.equal(authorize.pathname, "/login/oauth/authorize");
  assert.equal(authorize.searchParams.get("client_id"), "github-client-id");
  assert.equal(authorize.searchParams.get("scope"), "gist offline_access");
  assert.equal(authorize.searchParams.get("code_challenge"), "A".repeat(43));
  assert.equal(authorize.searchParams.get("code_challenge_method"), "S256");
  assert.match(continued.headers.get("Set-Cookie"), /HttpOnly/);
  assert.match(continued.headers.get("Set-Cookie"), /SameSite=Lax/);
  const callback = await worker.fetch(new Request(`${WORKER_ORIGIN}/github/callback?code=short-lived-code&state=${"a".repeat(64)}`, {
    headers: { Cookie: `olf_github_oauth_state=${"a".repeat(64)}` },
  }), env);
  assert.equal(callback.status, 200);
  assert.match(callback.headers.get("Content-Security-Policy"), /nonce-/);
  assert.equal(callback.headers.get("Cross-Origin-Opener-Policy"), "unsafe-none");
  const html = await callback.text();
  assert.match(html, /postMessage\(\{ type: "osu-local-favorites:github-oauth", state, code, error \}/);
  assert.doesNotMatch(html, /github-worker-only-secret|access_token/);
});

test("GitHub token exchange verifies PKCE once and keeps the app secret on the Worker", async () => {
  const verifier = "v".repeat(43);
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)));
  const challenge = base64UrlForTest(digest);
  const calls = [];
  const { env } = makeEnv(async (url, options) => {
    calls.push({ url: String(url), options });
    if (String(url) === "https://github.com/login/oauth/access_token") return Response.json({ access_token: "github-access", refresh_token: "github-refresh", expires_in: 28800, refresh_token_expires_in: 15552000, token_type: "bearer", scope: "gist" });
    if (String(url) === "https://api.github.com/user") {
      assert.equal(options.headers["User-Agent"], "osu-local-favorites");
      assert.equal(options.headers.Authorization, "Bearer github-access");
      return Response.json({ id: 42, login: "test-user" });
    }
    throw new Error(`unexpected upstream ${url}`);
  });
  const start = await worker.fetch(new Request(`${WORKER_ORIGIN}/github/start`, {
    method: "POST", headers: { Origin: USERSCRIPT_ORIGIN, "Content-Type": "application/json" },
    body: JSON.stringify({ state: "b".repeat(64), challenge }),
  }), env);
  assert.equal(start.status, 200);
  const wrongVerifier = await worker.fetch(new Request(`${WORKER_ORIGIN}/github/token`, {
    method: "POST", headers: { Origin: USERSCRIPT_ORIGIN, "Content-Type": "application/json" },
    body: JSON.stringify({ state: "b".repeat(64), code: "one-use-code", verifier: "x".repeat(43) }),
  }), env);
  assert.equal(wrongVerifier.status, 400, "wrong PKCE verifier is rejected before exchange");
  assert.equal(calls.length, 0);
  const exchange = () => worker.fetch(new Request(`${WORKER_ORIGIN}/github/token`, {
    method: "POST", headers: { Origin: USERSCRIPT_ORIGIN, "Content-Type": "application/json" },
    body: JSON.stringify({ state: "b".repeat(64), code: "one-use-code", verifier }),
  }), env);
  const result = await exchange();
  assert.equal(result.status, 200);
  const tokens = await result.json();
  assert.equal(tokens.access_token, "github-access");
  assert.equal(tokens.user.login, "test-user");
  const form = new URLSearchParams(calls[0].options.body);
  assert.equal(form.get("client_id"), "github-client-id");
  assert.equal(form.get("client_secret"), "github-worker-only-secret");
  assert.equal(form.get("code_verifier"), verifier);
  assert.equal(form.get("redirect_uri"), `${WORKER_ORIGIN}/github/callback`);
  assert.equal((await exchange()).status, 400, "PKCE state is consumed once");
});

test("GitHub identity failures preserve safe upstream diagnostics", async () => {
  const verifier = "z".repeat(43);
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)));
  const challenge = base64UrlForTest(digest);
  const { env } = makeEnv(async (url) => {
    if (String(url) === "https://github.com/login/oauth/access_token") return Response.json({ access_token: "github-access" });
    if (String(url) === "https://api.github.com/user") return Response.json({ message: "Bad credentials" }, { status: 401 });
    throw new Error(`unexpected upstream ${url}`);
  });
  await worker.fetch(new Request(`${WORKER_ORIGIN}/github/start`, {
    method: "POST", headers: { Origin: USERSCRIPT_ORIGIN, "Content-Type": "application/json" },
    body: JSON.stringify({ state: "c".repeat(64), challenge }),
  }), env);
  const response = await worker.fetch(new Request(`${WORKER_ORIGIN}/github/token`, {
    method: "POST", headers: { Origin: USERSCRIPT_ORIGIN, "Content-Type": "application/json" },
    body: JSON.stringify({ state: "c".repeat(64), code: "one-use-code", verifier }),
  }), env);
  assert.equal(response.status, 502);
  assert.deepEqual(await response.json(), {
    error: "GitHub identity verification failed",
    upstreamStatus: 401,
    upstreamMessage: "Bad credentials",
  });
});

test("GitHub refresh uses the Worker-only client secret", async () => {
  let requestBody = "";
  const { env } = makeEnv(async (url, options) => {
    assert.equal(String(url), "https://github.com/login/oauth/access_token");
    requestBody = options.body;
    return Response.json({ access_token: "rotated-access", refresh_token: "rotated-refresh", expires_in: 28800, refresh_token_expires_in: 15552000 });
  });
  const response = await worker.fetch(new Request(`${WORKER_ORIGIN}/github/refresh`, {
    method: "POST", headers: { Origin: USERSCRIPT_ORIGIN, "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken: "old-refresh-token-1234567890" }),
  }), env);
  assert.equal(response.status, 200);
  const form = new URLSearchParams(requestBody);
  assert.equal(form.get("client_secret"), "github-worker-only-secret");
  assert.equal(form.get("grant_type"), "refresh_token");
});

test("GitHub token endpoints reject ordinary page and opaque origins", async () => {
  const { env } = makeEnv();
  for (const origin of [ORIGIN, "null"]) {
    const response = await worker.fetch(new Request(`${WORKER_ORIGIN}/github/start`, {
      method: "POST", headers: { Origin: origin, "Content-Type": "application/json" },
      body: JSON.stringify({ state: "d".repeat(64), challenge: "A".repeat(43) }),
    }), env);
    assert.equal(response.status, 403);
  }
});

test("oauth start keeps client correlation out of URLs and returns a separate continue URL", async () => {
  const { env } = makeEnv();
  const response = await worker.fetch(new Request(`${WORKER_ORIGIN}/oauth/start`, {
    method: "POST",
    headers: { Origin: USERSCRIPT_ORIGIN, "Content-Type": "application/json" },
    body: JSON.stringify({ clientState: "a".repeat(64) }),
  }), env);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), null);
  const { continueUrl } = await response.json();
  assert.doesNotMatch(continueUrl, /clientState|a{64}/);
  const continued = await worker.fetch(new Request(continueUrl), env);
  assert.equal(continued.status, 302);
  const target = new URL(continued.headers.get("Location"));
  assert.equal(target.origin, "https://osu.ppy.sh");
  assert.equal(target.pathname, "/oauth/authorize");
  assert.equal(target.searchParams.get("client_id"), CLIENT_ID);
  assert.equal(target.searchParams.get("redirect_uri"), `${WORKER_ORIGIN}/oauth/callback`);
  assert.equal(target.searchParams.get("scope"), "public identify");
  assert.match(target.searchParams.get("state"), /^[a-f0-9]{64}$/);
  assert.match(continued.headers.get("Set-Cookie"), /HttpOnly/);
  assert.match(continued.headers.get("Set-Cookie"), /Secure/);
  assert.match(continued.headers.get("Set-Cookie"), /SameSite=Lax/);
});

test("opaque-origin page requests are rejected", async () => {
  const { env } = makeEnv();
  const response = await worker.fetch(new Request(`${WORKER_ORIGIN}/oauth/start`, {
    method: "POST",
    headers: { Origin: "null", "Content-Type": "application/json" },
    body: JSON.stringify({ clientState: "a".repeat(64) }),
  }), env);
  assert.equal(response.status, 403);
});

test("oauth start refuses placeholder IDs, missing secrets, and invalid encryption keys", async () => {
  const fixture = makeEnv();
  const request = () => worker.fetch(new Request(`${WORKER_ORIGIN}/oauth/start`, {
    method: "POST",
    headers: { Origin: USERSCRIPT_ORIGIN, "Content-Type": "application/json" },
    body: JSON.stringify({ clientState: "a".repeat(64) }),
  }), fixture.env);
  fixture.env.OSU_CLIENT_ID = "SET_AFTER_REGISTERING_OSU_OAUTH_APP";
  assert.equal((await request()).status, 503);
  fixture.env.OSU_CLIENT_ID = CLIENT_ID;
  fixture.env.OSU_CLIENT_SECRET = "";
  assert.equal((await request()).status, 503);
  fixture.env.OSU_CLIENT_SECRET = "worker-only-secret";
  fixture.env.OSU_TOKEN_ENCRYPTION_KEY = "not-base64-32-bytes";
  assert.equal((await request()).status, 503);
});

test("oauth start rate-limits repeated requests from the same IP without scanning session storage", async () => {
  const fixture = makeEnv();
  const { env, values } = fixture;
  const start = (clientState) => worker.fetch(new Request(`${WORKER_ORIGIN}/oauth/start`, {
    method: "POST",
    headers: { Origin: USERSCRIPT_ORIGIN, "CF-Connecting-IP": "203.0.113.9", "Content-Type": "application/json" },
    body: JSON.stringify({ clientState }),
  }), env);
  assert.equal((await start("a".repeat(64))).status, 200);
  const limited = await start("b".repeat(64));
  assert.equal(limited.status, 429);
  assert.ok([...values.keys()].some((key) => key.startsWith("pending:")));
  assert.equal(fixture.listCalls, 0, "starting auth does not scan all pending/session records");
});

test("Durable Object alarm removes expired transactions, completion codes, sessions and rate keys", async () => {
  const fixture = makeEnv();
  const now = Date.now();
  await fixture.state.storage.put(`pending:${"a".repeat(64)}`, { expiresAt: now - 1 });
  await fixture.state.storage.put(`completion:${"b".repeat(64)}`, { sessionId: "c".repeat(64), expiresAt: now - 1 });
  await fixture.state.storage.put(`session:${"c".repeat(64)}`, { expiresAt: now - 1 });
  await fixture.state.storage.put(`rate:${"d".repeat(64)}`, { expiresAt: now - 1 });
  await fixture.object.alarm();
  assert.equal(await fixture.state.storage.get(`pending:${"a".repeat(64)}`), undefined);
  assert.equal(await fixture.state.storage.get(`completion:${"b".repeat(64)}`), undefined);
  assert.equal(await fixture.state.storage.get(`session:${"c".repeat(64)}`), undefined);
  assert.equal(await fixture.state.storage.get(`rate:${"d".repeat(64)}`), undefined);
  assert.equal(fixture.alarmAt, null);
});

test("OAuthStore fails closed without SQLite transaction support", async () => {
  const store = new OAuthStore({ storage: { async get() { return null; } } }, {});
  await assert.rejects(store._atomic(() => true), /SQLite-backed Durable Object storage transactions are required/);
});

test("callback rejects a missing or mismatched state cookie before exchanging the code", async () => {
  let upstreamCalls = 0;
  const { env } = makeEnv(async () => { upstreamCalls++; throw new Error("must not exchange"); });
  const response = await worker.fetch(new Request(`${WORKER_ORIGIN}/oauth/callback?code=one-time&state=${"b".repeat(64)}`), env);
  assert.equal(response.status, 400);
  assert.equal(upstreamCalls, 0);
});

test("successful callback exchanges code server-side and only posts a one-use completion code", async () => {
  const upstreamCalls = [];
  const { env, object } = makeEnv(async (url, options) => {
    upstreamCalls.push({ url: String(url), options });
    if (String(url) === "https://osu.ppy.sh/oauth/token") {
      return Response.json({ access_token: "osu-access-secret", refresh_token: "osu-refresh-secret", expires_in: 3600 });
    }
    if (String(url) === "https://osu.ppy.sh/api/v2/me") {
      return Response.json({ id: 7, username: "test-user" });
    }
    throw new Error(`unexpected upstream ${url}`);
  });
  const clientState = "c".repeat(64);
  const started = await object.fetch(new Request("https://store.internal/begin", {
    method: "POST", body: JSON.stringify({ clientState }),
  }));
  const { state } = await started.json();
  const response = await worker.fetch(new Request(`${WORKER_ORIGIN}/oauth/callback?code=one-time-code&state=${state}`, {
    headers: { Cookie: `olf_oauth_state=${state}` },
  }), env);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /postMessage/);
  assert.match(html, /https:\/\/osu\.ppy\.sh/);
  assert.match(html, /completionCode/);
  assert.match(html, /background:#303030/);
  assert.match(html, /Please hold \.\.\./);
  assert.match(html, /We are redirecting you back to osu/);
  assert.match(html, /align-items:center;justify-content:center/);
  assert.doesNotMatch(html, /test-user|sessionId|username|clientState|osu-access-secret|osu-refresh-secret|one-time-code/);
  assert.match(response.headers.get("Content-Security-Policy"), /default-src 'none'/);
  assert.equal(upstreamCalls.length, 2);
  const form = new URLSearchParams(upstreamCalls[0].options.body);
  assert.equal(form.get("client_secret"), "worker-only-secret");
  assert.equal(form.get("code"), "one-time-code");
  const completionCode = html.match(/completionCode":"([a-f0-9]{64})"/)[1];
  const wrongState = await worker.fetch(new Request(`${WORKER_ORIGIN}/oauth/finalize`, {
    method: "POST",
    headers: { Origin: USERSCRIPT_ORIGIN, "Content-Type": "application/json" },
    body: JSON.stringify({ completionCode, clientState: "f".repeat(64) }),
  }), env);
  assert.equal(wrongState.status, 400);
  const finalized = await worker.fetch(new Request(`${WORKER_ORIGIN}/oauth/finalize`, {
    method: "POST",
    headers: { Origin: USERSCRIPT_ORIGIN, "Content-Type": "application/json" },
    body: JSON.stringify({ completionCode, clientState }),
  }), env);
  assert.equal(finalized.status, 200);
  const session = await finalized.json();
  assert.match(session.sessionId, /^[a-f0-9]{64}$/);
  assert.equal(session.username, "test-user");
  const storedSession = await object.state.storage.get(`session:${session.sessionId}`);
  assert.ok(storedSession && storedSession.encrypted);
  assert.doesNotMatch(JSON.stringify(storedSession), /osu-access-secret|osu-refresh-secret/);
  const replay = await worker.fetch(new Request(`${WORKER_ORIGIN}/oauth/finalize`, {
    method: "POST",
    headers: { Origin: USERSCRIPT_ORIGIN, "Content-Type": "application/json" },
    body: JSON.stringify({ completionCode, clientState }),
  }), env);
  assert.equal(replay.status, 400);
});

test("a state transaction can only be completed once", async () => {
  const { env, object } = makeEnv(async (url) => String(url).endsWith("/oauth/token")
    ? Response.json({ access_token: "access", refresh_token: "refresh", expires_in: 3600 })
    : Response.json({ id: 1, username: "one" }));
  const begun = await object.fetch(new Request("https://store.internal/begin", {
    method: "POST", body: JSON.stringify({ clientState: "d".repeat(64) }),
  }));
  const { state } = await begun.json();
  const complete = () => object.fetch(new Request("https://store.internal/complete", {
    method: "POST", body: JSON.stringify({ state, code: "one-use-code" }),
  }));
  const completed = await complete();
  assert.equal(completed.status, 200);
  const { completionCode } = await completed.json();
  const finalize = () => object.fetch(new Request("https://store.internal/finalize", {
    method: "POST", body: JSON.stringify({ completionCode, clientState: "d".repeat(64) }),
  }));
  assert.equal((await finalize()).status, 200);
  assert.equal((await finalize()).status, 400);
  void env;
});

test("two simultaneous finalization requests can redeem a completion code only once", async () => {
  const { object } = makeEnv(async (url) => String(url).endsWith("/oauth/token")
    ? Response.json({ access_token: "access", refresh_token: "refresh", expires_in: 3600 })
    : Response.json({ id: 1, username: "one" }));
  const clientState = "9".repeat(64);
  const started = await object.fetch(new Request("https://store.internal/begin", {
    method: "POST", body: JSON.stringify({ clientState }),
  }));
  const { state } = await started.json();
  const completed = await object.fetch(new Request("https://store.internal/complete", {
    method: "POST", body: JSON.stringify({ state, code: "one-use-code", redirectUri: `${WORKER_ORIGIN}/oauth/callback` }),
  }));
  const { completionCode } = await completed.json();
  const finalize = () => object.fetch(new Request("https://store.internal/finalize", {
    method: "POST", body: JSON.stringify({ completionCode, clientState }),
  }));
  const results = await Promise.all([finalize(), finalize()]);
  assert.deepEqual(results.map((response) => response.status).sort(), [200, 400]);
});

test("the public proxy only accepts beatmapset metadata GETs and never accepts arbitrary upstream paths", async () => {
  const { env } = makeEnv();
  const bad = await worker.fetch(new Request(`${WORKER_ORIGIN}/api/v2/users/1`, {
    headers: { Authorization: `Bearer ${"e".repeat(64)}` },
  }), env);
  assert.equal(bad.status, 404);
  const method = await worker.fetch(new Request(`${WORKER_ORIGIN}/api/v2/beatmapsets/1`, {
    method: "POST", headers: { Authorization: `Bearer ${"e".repeat(64)}` },
  }), env);
  assert.equal(method.status, 405);
});

test("the public proxy rejects page-world requests even when they have a bearer session", async () => {
  const { env } = makeEnv();
  const response = await worker.fetch(new Request(`${WORKER_ORIGIN}/api/v2/beatmapsets/42`, {
    headers: { Origin: ORIGIN, Authorization: `Bearer ${"e".repeat(64)}` },
  }), env);
  assert.equal(response.status, 403);
});

test("the privileged extension origin can reach authenticated Worker endpoints", async () => {
  const { env } = makeEnv();
  const headers = { Origin: USERSCRIPT_ORIGIN, Authorization: `Bearer ${"e".repeat(64)}` };
  const proxy = await worker.fetch(new Request(`${WORKER_ORIGIN}/api/v2/beatmapsets/42`, { headers }), env);
  assert.equal(proxy.status, 401, "extension origin passes origin validation but has no session");
  const revoke = await worker.fetch(new Request(`${WORKER_ORIGIN}/oauth/revoke`, { method: "POST", headers }), env);
  assert.equal(revoke.status, 200, "extension origin can revoke a session handle");
});

test("page-world requests cannot start OAuth even from osu!'s own origin", async () => {
  const { env } = makeEnv();
  const responses = await Promise.all([ORIGIN, "https://attacker.example"].map((origin) => worker.fetch(new Request(`${WORKER_ORIGIN}/oauth/start`, {
    method: "POST",
    headers: { Origin: origin, "Content-Type": "application/json" },
    body: JSON.stringify({ clientState: "f".repeat(64) }),
  }), env)));
  assert.deepEqual(responses.map((response) => response.status), [403, 403]);
});

test("non-POST finalization requests return 405 instead of throwing", async () => {
  const { env } = makeEnv();
  const response = await worker.fetch(new Request(`${WORKER_ORIGIN}/oauth/finalize`, { method: "GET" }), env);
  assert.equal(response.status, 405);
});

test("finalization rejects page-world origins even when the completion code is valid", async () => {
  const { env, object } = makeEnv(async (url) => String(url).endsWith("/oauth/token")
    ? Response.json({ access_token: "access", refresh_token: "refresh", expires_in: 3600 })
    : Response.json({ id: 1, username: "one" }));
  const started = await object.fetch(new Request("https://store.internal/begin", {
    method: "POST", body: JSON.stringify({ clientState: "a".repeat(64) }),
  }));
  const { state } = await started.json();
  const completed = await object.fetch(new Request("https://store.internal/complete", {
    method: "POST", body: JSON.stringify({ state, code: "one-use-code", redirectUri: `${WORKER_ORIGIN}/oauth/callback` }),
  }));
  const { completionCode } = await completed.json();
  const response = await worker.fetch(new Request(`${WORKER_ORIGIN}/oauth/finalize`, {
    method: "POST",
    headers: { Origin: "https://attacker.example", "Content-Type": "application/json" },
    body: JSON.stringify({ completionCode, clientState: "a".repeat(64) }),
  }), env);
  assert.equal(response.status, 403);
});

test("proxy refreshes osu tokens server-side, rate-limits per session, and revoke invalidates the handle", async () => {
  const upstreamCalls = [];
  let tokenGrant = 0;
  const { env, object } = makeEnv(async (url, options) => {
    const target = String(url);
    assert.equal(env.isInsideLock(), false, "upstream fetch must not hold the global DO lock");
    upstreamCalls.push({ target, options });
    if (target === "https://osu.ppy.sh/oauth/token") {
      tokenGrant++;
      if (tokenGrant === 1) return Response.json({ access_token: "old-access", refresh_token: "old-refresh", expires_in: 1 });
      return Response.json({ access_token: "new-access", refresh_token: "new-refresh", expires_in: 3600 });
    }
    if (target === "https://osu.ppy.sh/api/v2/me") return Response.json({ id: 1, username: "one" });
    if (target === "https://osu.ppy.sh/api/v2/beatmapsets/55") {
      assert.equal(options.headers.Authorization, "Bearer new-access");
      return Response.json({ id: 55, title: "map" });
    }
    throw new Error(`unexpected upstream ${target}`);
  });
  const begun = await object.fetch(new Request("https://store.internal/begin", {
    method: "POST", body: JSON.stringify({ clientState: "b".repeat(64) }),
  }));
  const { state } = await begun.json();
  const completed = await object.fetch(new Request("https://store.internal/complete", {
    method: "POST", body: JSON.stringify({ state, code: "one-use-code", redirectUri: `${WORKER_ORIGIN}/oauth/callback` }),
  }));
  const { completionCode } = await completed.json();
  const finalized = await object.fetch(new Request("https://store.internal/finalize", {
    method: "POST", body: JSON.stringify({ completionCode, clientState: "b".repeat(64) }),
  }));
  const { sessionId } = await finalized.json();
  const proxyRequest = () => object.fetch(new Request("https://store.internal/proxy/beatmapsets/55", {
    headers: { Authorization: `Bearer ${sessionId}` },
  }));
  const first = await proxyRequest();
  assert.equal(first.status, 200);
  assert.equal((await first.json()).id, 55);
  assert.equal(tokenGrant, 2, "expired token was refreshed before API use");
  const tooSoon = await proxyRequest();
  assert.equal(tooSoon.status, 429);
  const revoked = await object.fetch(new Request("https://store.internal/revoke", {
    method: "POST", headers: { Authorization: `Bearer ${sessionId}` },
  }));
  assert.equal(revoked.status, 200);
  assert.equal((await proxyRequest()).status, 401);
  assert.equal(upstreamCalls.some((call) => call.options && String(call.options.body || "").includes("old-refresh")), true);
});
