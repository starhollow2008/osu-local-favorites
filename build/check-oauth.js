"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const ROOT = path.join(__dirname, "..");
const values = new Map([
  ["osu_api_worker_session", "a".repeat(64)],
  ["osu_api_username", "test-user"],
]);
const requests = [];

globalThis.GM_getValue = (key, fallback) => values.has(key) ? values.get(key) : fallback;
globalThis.GM_setValue = (key, value) => values.set(key, value);
globalThis.GM_info = { scriptHandler: "Tampermonkey", sandboxMode: "dom" };
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
globalThis.BroadcastChannel = undefined;
globalThis.window = { addEventListener() {}, removeEventListener() {} };
globalThis.document = { getElementById: () => null, addEventListener() {}, body: {} };

async function main() {
  globalThis.GM_xmlhttpRequest = (options) => {
    requests.push({ url: String(options.url), options });
    const body = String(options.url).endsWith("/api/v2/beatmapsets/7")
      ? { id: 7, title: "test map" }
      : String(options.url).endsWith("/api/v2/beatmapsets/8")
        ? { error: "session expired" }
        : String(options.url).endsWith("/oauth/revoke")
          ? { ok: true }
          : null;
    if (!body) throw new Error("Unexpected request: " + options.url);
    queueMicrotask(() => options.onload({
      status: body.error ? 401 : 200,
      responseText: JSON.stringify(body),
      responseHeaders: "Content-Type: application/json\\r\\n",
    }));
    return { abort() {} };
  };

  const moduleUrl = pathToFileURL(path.join(ROOT, "src", "api", "osu-api.js"));
  const api = await import(`${moduleUrl.href}?worker-oauth=${Date.now()}`);
  assert.equal(api.osuApiIsConnected(), true, "opaque Worker session is the connected state");
  assert.equal(api.osuApiIsConfigured(), true, "deployed Worker URL is treated as configured");

  const oauthSource = fs.readFileSync(path.join(ROOT, "src", "api", "osu-api.js"), "utf8");
  const userscriptHeader = fs.readFileSync(path.join(ROOT, "meta", "userscript-header.txt"), "utf8");
  assert.match(userscriptHeader, /@sandbox\s+DOM/, "userscript requests an isolated DOM sandbox");
  assert.match(userscriptHeader, /@grant\s+GM_addElement/, "page-world interceptor uses the privileged script injector");
  assert.match(userscriptHeader, /@grant\s+GM_info/, "sandbox detection receives userscript manager metadata");
  assert.match(userscriptHeader, /@connect\s+workers\.dev/, "the privileged request API is permitted to reach the Worker host");
  assert.match(oauthSource, /window\.open\("about:blank", "_blank"/, "popup opens without embedding client correlation");
  assert.doesNotMatch(oauthSource, /window\.open\([^\n]*clientState/, "client correlation is never exposed in popup URL or name");
  assert.match(oauthSource, /body: \{ clientState \}/, "client correlation is sent only in the privileged request body");
  assert.match(oauthSource, /body: \{ completionCode: data\.completionCode, clientState \}/, "finalization proves possession of the private client correlation");
  assert.match(oauthSource, /GM_xmlhttpRequest\(/, "Worker credentials and session handles use privileged userscript requests");

  const beatmapset = await api.osuApiGet("/beatmapsets/7");
  assert.equal(beatmapset.id, 7);
  assert.equal(requests.length, 1);
  assert.match(requests[0].url, /osu-local-favorites-auth\.local-favorites-auth\.workers\.dev\/api\/v2\/beatmapsets\/7$/);
  assert.equal(requests[0].options.headers.Authorization, "Bearer " + "a".repeat(64));
  assert.equal(requests[0].options.method, "GET");

  await assert.rejects(api.osuApiGet("/beatmapsets/8"), /session expired|reconnect in settings/);
  assert.equal(values.get("osu_api_worker_session"), "", "an invalid Worker session is cleared");
  assert.equal(values.get("osu_api_username"), "", "an invalid Worker session clears its username");

  api.osuApiDisconnect();
  assert.equal(values.get("osu_api_worker_session"), "");
  assert.equal(values.get("osu_api_username"), "");

  console.log("OAuth client contract holds: opaque session storage, Worker-only API requests, no local provider token, and invalid-session cleanup.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
