"use strict";

const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const ROOT = path.join(__dirname, "..");
const values = new Map([
  ["osu_api_client_id", "12345"],
  ["osu_api_client_secret", "test-secret"],
  ["osu_api_oauth_state", "expected-state"],
]);
const requests = [];
const listeners = new Map();
const historyCalls = [];

globalThis.GM_getValue = (key, fallback) => values.has(key) ? values.get(key) : fallback;
globalThis.GM_setValue = (key, value) => values.set(key, value);
globalThis.localStorage = {
  getItem: () => null,
  setItem() {},
  removeItem() {},
};
globalThis.window = {
  addEventListener() {},
  removeEventListener() {},
};
globalThis.BroadcastChannel = undefined;
globalThis.document = {
  readyState: "loading",
  body: null,
  addEventListener(name, callback) {
    listeners.set(name, callback);
  },
};
globalThis.location = {
  origin: "https://osu.ppy.sh",
  pathname: "/",
  search: "?code=one-time-code&state=expected-state",
  hash: "",
};
globalThis.history = {
  replaceState(_state, _title, url) {
    historyCalls.push(url);
    globalThis.location.search = "";
  },
};
globalThis.fetch = (url, options) => {
  requests.push({ url, options, readyState: document.readyState });
  if (url === "https://osu.ppy.sh/api/v2/me") {
    return Promise.resolve({ ok: true, status: 200, statusText: "OK", json: async () => ({ id: 123, username: "test-user" }) });
  }
  return Promise.resolve({
    ok: true,
    status: 200,
    statusText: "OK",
    json: async () => ({
      access_token: "access-token",
      refresh_token: "refresh-token",
      expires_in: 3600,
    }),
  });
};

async function main() {
  const moduleUrl = pathToFileURL(path.join(ROOT, "src", "api", "osu-api.js"));
  const api = await import(`${moduleUrl.href}?oauth-regression=${Date.now()}`);
  await new Promise((resolve) => setImmediate(resolve));

  assert.equal(requests.length, 2, "callback exchanges the code and verifies the token");
  assert.equal(requests[0].url, "https://osu.ppy.sh/oauth/token");
  assert.equal(requests[0].readyState, "loading", "callback is processed before DOMContentLoaded");
  assert.equal(requests[0].options.method, "POST");
  assert.match(requests[0].options.headers["Content-Type"], /application\/x-www-form-urlencoded/);
  const form = new URLSearchParams(requests[0].options.body);
  assert.equal(form.get("client_id"), "12345");
  assert.equal(form.get("client_secret"), "test-secret");
  assert.equal(form.get("grant_type"), "authorization_code");
  assert.equal(form.get("code"), "one-time-code");
  assert.equal(form.get("redirect_uri"), "https://osu.ppy.sh/");
  assert.equal(requests[1].url, "https://osu.ppy.sh/api/v2/me");
  assert.equal(requests[1].options.credentials, "omit");
  assert.equal(requests[1].options.cache, "no-store");
  assert.deepEqual(historyCalls, ["/"]);
  assert.equal(values.get("osu_api_oauth_state"), "");
  assert.equal(values.get("osu_api_token").access, "access-token");
  assert.equal(values.get("osu_api_token").refresh, "refresh-token");
  assert.equal(values.get("osu_api_username"), "test-user");
  assert.equal(typeof listeners.get("DOMContentLoaded"), "function", "success notification waits for the page body");

  // An early 401 must force a refresh while retaining the refresh token.
  const apiCalls = [];
  globalThis.fetch = (url, options) => {
    apiCalls.push({ url, options });
    if (url === "https://osu.ppy.sh/oauth/token") {
      return Promise.resolve({
        ok: true,
        status: 200,
        statusText: "OK",
        json: async () => ({ access_token: "refreshed-access", refresh_token: "rotated-refresh", expires_in: 3600 }),
      });
    }
    if (apiCalls.filter((call) => call.url.includes("/api/v2/")).length === 1) {
      return Promise.resolve({ ok: false, status: 401, statusText: "Unauthorized", headers: { get: () => null } });
    }
    return Promise.resolve({ ok: true, status: 200, statusText: "OK", headers: { get: () => null }, json: async () => ({ id: 7 }) });
  };
  const beatmapset = await api.osuApiGet("/beatmapsets/7");
  assert.equal(beatmapset.id, 7);
  assert.equal(apiCalls.length, 3, "401 triggers one refresh and one retried API request");
  assert.equal(apiCalls[1].url, "https://osu.ppy.sh/oauth/token");
  assert.equal(new URLSearchParams(apiCalls[1].options.body).get("refresh_token"), "refresh-token");
  assert.equal(values.get("osu_api_token").access, "refreshed-access");
  assert.equal(values.get("osu_api_token").refresh, "rotated-refresh");

  // Some refresh responses omit a rotated refresh token; retain the old one.
  values.set("osu_api_token", { ...values.get("osu_api_token"), expires_at: 0 });
  globalThis.fetch = (url) => Promise.resolve({
    ok: true,
    status: 200,
    statusText: "OK",
    json: async () => url === "https://osu.ppy.sh/oauth/token"
      ? { access_token: "refreshed-again", expires_in: 3600 }
      : { id: 9 },
  });
  assert.equal((await api.osuApiGet("/beatmapsets/9")).id, 9);
  assert.equal(values.get("osu_api_token").refresh, "rotated-refresh", "an omitted refresh token does not erase the existing one");

  // A transient token-endpoint outage must not destroy the refresh token.
  globalThis.fetch = (url) => Promise.resolve({
    ok: false,
    status: url === "https://osu.ppy.sh/oauth/token" ? 503 : 401,
    statusText: url === "https://osu.ppy.sh/oauth/token" ? "Service Unavailable" : "Unauthorized",
    json: async () => ({ error: "temporarily_unavailable" }),
  });
  await assert.rejects(api.osuApiGet("/beatmapsets/8"), /temporarily_unavailable/);
  assert.equal(values.get("osu_api_token").refresh, "rotated-refresh", "transient refresh failures preserve credentials");

  // A forged or stale state must never trigger another token request.
  globalThis.location.search = "?code=forged-code&state=wrong-state";
  values.set("osu_api_oauth_state", "expected-state");
  api.osuApiHandleOAuthCallback();
  assert.equal(apiCalls.length, 3, "invalid state is rejected");
  assert.equal(values.get("osu_api_oauth_state"), "expected-state", "invalid state does not consume the pending state");

  globalThis.location.search = "?error=access_denied&error_description=User%20cancelled&state=expected-state";
  const previousError = console.error;
  console.error = () => {};
  api.osuApiHandleOAuthCallback();
  console.error = previousError;
  assert.equal(values.get("osu_api_oauth_state"), "", "a valid denial callback clears the pending state");
  assert.equal(apiCalls.length, 3, "a denied authorization never attempts a token exchange");

  // A token that cannot access /me must not be presented as connected.
  values.set("osu_api_oauth_state", "verify-state");
  globalThis.location.search = "?code=bad-token&state=verify-state";
  globalThis.fetch = (url) => Promise.resolve({
    ok: url !== "https://osu.ppy.sh/api/v2/me",
    status: url === "https://osu.ppy.sh/api/v2/me" ? 401 : 200,
    statusText: url === "https://osu.ppy.sh/api/v2/me" ? "Unauthorized" : "OK",
    json: async () => url === "https://osu.ppy.sh/api/v2/me"
      ? { message: "Invalid OAuth token" }
      : { access_token: "bad-access", refresh_token: "bad-refresh", expires_in: 3600 },
  });
  const previousErrorForVerification = console.error;
  console.error = () => {};
  api.osuApiHandleOAuthCallback();
  await new Promise((resolve) => setImmediate(resolve));
  console.error = previousErrorForVerification;
  assert.equal(values.get("osu_api_token"), null, "failed identity verification clears the invalid token");
  assert.equal(values.get("osu_api_username"), "");

  console.log("OAuth contract holds: early callback capture, state validation, token exchange, /me verification and refresh recovery.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
