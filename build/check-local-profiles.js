"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const ROOT = path.join(__dirname, "..");
const values = new Map([["olf_local_profiles_url", "http://127.0.0.1:7272"], ["olf_local_profiles_auto_sync", true]]);
const requests = [];
const remoteIds = new Set();
let serverAvailable = true;

globalThis.GM_getValue = (key, fallback) => values.has(key) ? values.get(key) : fallback;
globalThis.GM_setValue = (key, value) => values.set(key, value);
globalThis.window = { addEventListener() {} };
globalThis.BroadcastChannel = undefined;
globalThis.GM_xmlhttpRequest = (options) => {
  requests.push(options);
  if (!serverAvailable) {
    queueMicrotask(() => options.onerror());
    return { abort() {} };
  }
  let body;
  if (options.url.endsWith("/api/app")) body = { app: "osu-local-profiles", version: "test" };
  else if (options.url.endsWith("/api/state")) body = { profile: { id: 77, name: "Test profile" } };
  else if (options.url.endsWith("/api/profile?mode=0")) body = { favoriteIds: [11, 22, 22, "bad"] };
  else if (options.url.endsWith("/api/favorites")) {
    const request = JSON.parse(options.data);
    let added = 0;
    if (request.action === "import") {
      for (const id of request.beatmapsetIds) if (!remoteIds.has(id)) { remoteIds.add(id); added++; }
    } else if (request.action === "add") {
      if (!remoteIds.has(request.beatmapsetId)) { remoteIds.add(request.beatmapsetId); added++; }
    } else if (request.action === "remove") remoteIds.delete(request.beatmapsetId);
    body = { ok: true, added, favorites: [...remoteIds], metadataPending: remoteIds.size };
  } else body = { app: "unexpected" };
  queueMicrotask(() => options.onload({ status: 200, responseText: JSON.stringify(body) }));
  return { abort() {} };
};

async function main() {
  const api = await import(`${pathToFileURL(path.join(ROOT, "src/api/local-profiles.js")).href}?test=${Date.now()}`);
  assert.equal(api.normalizeLocalProfilesUrl("http://localhost:7272/"), "http://127.0.0.1:7272", "localhost aliases are normalized to the explicit IPv4 loopback address");
  for (const bad of ["https://127.0.0.1:7272", "http://192.168.1.5:7272", "http://127.0.0.1:7272/path", "http://[::1]:7272", "file:///tmp/app"]) {
    assert.throws(() => api.normalizeLocalProfilesUrl(bad), /loopback address/);
  }
  assert.equal((await api.localProfilesConnect()).app, "osu-local-profiles");
  assert.equal(await api.localProfilesIsRunning(), true, "availability checks verify the configured server identity");
  serverAvailable = false;
  assert.equal(await api.localProfilesIsRunning(), false, "availability checks report an offline server without clearing its configuration");
  assert.equal(values.get("olf_local_profiles_url"), "http://127.0.0.1:7272");
  serverAvailable = true;
  assert.deepEqual(await api.localProfilesFavoriteIds(), ["11", "22"]);
  const transfer = await api.localProfilesImportFavoriteIds(Array.from({ length: 501 }, (_, i) => String(i + 1)));
  assert.equal(transfer.added, 501);
  assert.equal(transfer.total, 501);
  const importRequests = requests.filter((r) => r.url.endsWith("/api/favorites"));
  assert.equal(importRequests.length, 2, "large transfers are chunked into bounded batches");
  assert.equal(JSON.parse(importRequests[0].data).profileId, 77, "every batch stays pinned to the profile active when transfer began");
  assert.equal("fetchDetails" in JSON.parse(importRequests[0].data), false, "batch transfer never asks the server to fetch external metadata");
  assert.equal("fetchDetails" in JSON.parse(importRequests[1].data), false);
  const autoSyncStart = requests.length;
  await api.localProfilesQueueFavoriteChange("9001", "add");
  await api.localProfilesQueueFavoriteChange("9001", "remove");
  assert.equal(remoteIds.has(9001), false, "automatic add/remove changes are sent in order");
  assert.ok(requests[autoSyncStart].url.endsWith("/api/app") && requests[autoSyncStart + 1].url.endsWith("/api/favorites"), "automatic sync verifies the local app identity before writing");
  assert.ok(requests.every((r) => r.anonymous === true), "loopback requests carry no browser credentials");
  assert.ok(requests.every((r) => !r.headers || !Object.keys(r.headers).some((k) => k.toLowerCase() === "authorization")), "the bridge sends no bearer credentials");
  const header = fs.readFileSync(path.join(ROOT, "meta/userscript-header.txt"), "utf8");
  assert.match(header, /@connect\s+127\.0\.0\.1/);
  assert.doesNotMatch(header, /@connect\s+localhost/, "Local Profiles API requests use IPv4 loopback, not localhost resolution");
  assert.match(header, /@match\s+http:\/\/localhost\/\*/);
  assert.match(header, /@match\s+http:\/\/127\.0\.0\.1\/\*/);
  const init = fs.readFileSync(path.join(ROOT, "src/core/init.js"), "utf8");
  assert.match(init, /initLocalProfilesPage/);
  assert.match(init, /osu-local-profiles/);
  assert.match(init, /ensureHeartIndicator\(\)/, "the existing Local Favorites floating-heart launcher is reused on Local Profiles");
  assert.doesNotMatch(init, /osu-local-fav-profile-button|insertAdjacentElement\("afterend", button\)/, "no extra button is injected into Favorite Beatmaps");
  assert.match(init, /profileThemeSignature[\s\S]*?MutationObserver\(\(\) => \{[\s\S]*?applyTheme\(\)/, "Modern follows Local Profiles color-token changes without a reload");
  const floating = fs.readFileSync(path.join(ROOT, "src/ui/floating-heart.js"), "utf8");
  assert.match(floating, /if \(!isLocalProfilesHost\) document\.addEventListener\("click"/, "Local Profiles native beatmap favorite buttons are not intercepted");
  const settings = fs.readFileSync(path.join(ROOT, "src/ui/settings.js"), "utf8");
  assert.match(settings, /Connect to local profiles/);
  assert.match(settings, /Connected to local profiles/);
  assert.match(settings, /LOCAL_PROFILES_CONNECTED_KEY/);
  assert.match(settings, /const localProfilesStatus = makeStatusRow\("Checking Local Profiles\.\.\.", null\)/, "Local Profiles uses the shared provider status-row styling");
  assert.match(settings, /const localProfilesConnectionRow = el\("div", \{[\s\S]*?\}, localProfilesUrl, localProfilesActionBtn\)/, "address and Connect share one row while disconnected");
  assert.match(settings, /localProfilesConnectionRow\.replaceChildren\(\.\.\.\(connected[\s\S]*?\[localProfilesStatusDot, localProfilesStatusText, localProfilesActionBtn\][\s\S]*?: \[localProfilesUrl, localProfilesActionBtn\]/, "connecting replaces the address field with the connected status indicator");
  assert.match(settings, /localProfilesActionBtn\.textContent = connected \? "Disconnect" : "Connect to local profiles"/, "the inline action changes between Connect and Disconnect");
  assert.match(settings, /GM_setValue\(LOCAL_PROFILES_CONNECTED_KEY, false\)/, "only explicit disconnect clears the connection state");
  assert.match(settings, /server is not running/, "offline availability is shown without disconnecting the saved connection");
  assert.match(settings, /LOCAL_PROFILES_URL_KEY, LOCAL_PROFILES_AUTO_SYNC_KEY, LOCAL_PROFILES_CONNECTED_KEY/, "Local Profiles connection changes hot reload Settings");
  assert.match(settings, /localProfilesStatusDot\.style\.background/, "Local Profiles status dot reflects connection availability");
  assert.match(settings, /setInterval\(checkLocalProfiles, 5000\)/, "server availability is refreshed while Settings stays open");
  assert.match(settings, /display:flex;gap:6px;margin-top:10px/, "favorite transfer actions share a two-button row");
  assert.ok(settings.indexOf('sectionLabel("GitHub Gist Backup")') < settings.indexOf('sectionLabel("osu! local profiles")'), "GitHub Gist Backup appears before Local Profiles");
  assert.match(settings, /osu-local-favorites:gm-change/, "provider connection state updates while Settings remains open");
  assert.doesNotMatch(settings, /Check connection/);
  const copyAll = fs.readFileSync(path.join(ROOT, "src/ui/copy-all-button.js"), "utf8");
  assert.doesNotMatch(copyAll, /pageId: "beatmaps"/, "the duplicate Favorite all button is not injected in Favorite Beatmaps");
  assert.match(copyAll, /pageId: "historical"/, "the Most Played bulk action remains available");
  const theme = fs.readFileSync(path.join(ROOT, "src/ui/theme.js"), "utf8");
  for (const token of ["l1", "l2", "h1", "h2", "b3", "b4", "b5", "c1", "c2", "d4", "d5", "f1"]) {
    assert.match(theme, new RegExp(`osuColor\\(\\"${token}\\"`), `Modern theme follows Local Profiles ${token} token`);
  }
  const toggle = fs.readFileSync(path.join(ROOT, "src/data/toggle-favorite.js"), "utf8");
  assert.match(toggle, /location\.hostname === "osu\.ppy\.sh"/, "Local Profiles panel actions must not start Local Favorites' separate osu! enrichment worker");
  console.log("Local Profiles integration contract holds: local-only batch transfer, bounded batches, ordered auto-sync, verified panel mounting and credential-free requests.");
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
