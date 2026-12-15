import { GM_getValue } from "../core/gm-shim.js";

export const LOCAL_PROFILES_URL_KEY = "olf_local_profiles_url";
export const LOCAL_PROFILES_AUTO_SYNC_KEY = "olf_local_profiles_auto_sync";
export const LOCAL_PROFILES_CONNECTED_KEY = "olf_local_profiles_connected";
export const LOCAL_PROFILES_DEFAULT_URL = "http://127.0.0.1:7272";
const IMPORT_BATCH_SIZE = 500;

let syncTail = Promise.resolve();

export function normalizeLocalProfilesUrl(value) {
  let url;
  try { url = new URL(String(value || LOCAL_PROFILES_DEFAULT_URL).trim()); }
  catch (_) { throw new Error("Enter a valid Local Profiles address"); }
  if (url.protocol !== "http:" || !["127.0.0.1", "localhost"].includes(url.hostname) ||
      url.username || url.password || (url.pathname !== "/" && url.pathname !== "") || url.search || url.hash) {
    throw new Error("Local Profiles must use an http loopback address, such as http://127.0.0.1:7272");
  }
  // Always address the local service by its IPv4 loopback address, not the machine hostname.
  return url.port ? `http://127.0.0.1:${url.port}` : "http://127.0.0.1";
}

function request(path, { baseUrl, method = "GET", body } = {}) {
  return new Promise((resolve, reject) => {
    if (typeof globalThis.GM_xmlhttpRequest !== "function") {
      reject(new Error("This userscript manager does not provide GM_xmlhttpRequest"));
      return;
    }
    let url;
    try { url = normalizeLocalProfilesUrl(baseUrl || GM_getValue(LOCAL_PROFILES_URL_KEY, LOCAL_PROFILES_DEFAULT_URL)) + path; }
    catch (error) { reject(error); return; }
    const headers = { Accept: "application/json" };
    if (body !== undefined) headers["Content-Type"] = "application/json";
    globalThis.GM_xmlhttpRequest({
      method,
      url,
      headers,
      data: body === undefined ? undefined : JSON.stringify(body),
      timeout: 15000,
      anonymous: true,
      onload(response) {
        let data = response.response;
        if (typeof data === "string") {
          try { data = JSON.parse(data); } catch (_) {}
        }
        if (data == null && response.responseText) {
          try { data = JSON.parse(response.responseText); } catch (_) { data = response.responseText; }
        }
        if (response.status < 200 || response.status >= 300) {
          reject(new Error((data && data.error) || `Local Profiles returned HTTP ${response.status}`));
          return;
        }
        if (!data || typeof data !== "object") {
          reject(new Error("Local Profiles returned an invalid response"));
          return;
        }
        resolve(data);
      },
      onerror: () => reject(new Error("Could not reach Local Profiles. Check that it is running and the address is correct.")),
      ontimeout: () => reject(new Error("Local Profiles did not answer within 15 seconds")),
      onabort: () => reject(new Error("Local Profiles request was cancelled")),
    });
  });
}

export async function localProfilesConnect(baseUrl) {
  const app = await request("/api/app", { baseUrl });
  if (app.app !== "osu-local-profiles") throw new Error("That address is not osu! local profiles");
  return app;
}

/** Whether the configured Local Profiles server is answering as the expected app. */
export async function localProfilesIsRunning(baseUrl) {
  try {
    await localProfilesConnect(baseUrl);
    return true;
  } catch (_) {
    return false;
  }
}

export async function localProfilesFavoriteIds(baseUrl) {
  await localProfilesConnect(baseUrl);
  const profile = await request("/api/profile?mode=0", { baseUrl });
  if (!Array.isArray(profile.favoriteIds)) throw new Error("Local Profiles did not return its favorite list");
  return [...new Set(profile.favoriteIds.map(String).filter((id) => /^\d{1,20}$/.test(id)))];
}

async function localProfilesActiveProfileId(baseUrl) {
  const state = await request("/api/state", { baseUrl });
  const id = Number(state && state.profile && state.profile.id);
  if (!Number.isSafeInteger(id) || id <= 0) throw new Error("Local Profiles did not return its active profile ID");
  return id;
}

export async function localProfilesImportFavoriteIds(ids, baseUrl) {
  const clean = [...new Set((Array.isArray(ids) ? ids : []).map(String).filter((id) => /^\d{1,20}$/.test(id) && Number(id) > 0))];
  if (!clean.length) return { added: 0, total: 0 };
  if (clean.length > 50000) throw new Error("A maximum of 50,000 favorites can be transferred at once");
  await localProfilesConnect(baseUrl);
  const profileId = await localProfilesActiveProfileId(baseUrl);
  let added = 0, total = 0;
  for (let offset = 0; offset < clean.length; offset += IMPORT_BATCH_SIZE) {
    const result = await request("/api/favorites", {
      baseUrl,
      method: "POST",
      body: { action: "import", profileId, beatmapsetIds: clean.slice(offset, offset + IMPORT_BATCH_SIZE).map(Number) },
    });
    if (result.ok !== true || !Array.isArray(result.favorites)) throw new Error("Local Profiles did not accept the favorite import");
    added += Number(result.added) || 0;
    total = result.favorites.length;
  }
  return { added, total };
}

export function localProfilesQueueFavoriteChange(beatmapsetId, action) {
  if (!GM_getValue(LOCAL_PROFILES_AUTO_SYNC_KEY, false)) return Promise.resolve(null);
  if (!/^\d{1,20}$/.test(String(beatmapsetId)) || !["add", "remove"].includes(action)) return Promise.reject(new Error("Invalid favorite change"));
  const run = async () => {
    const baseUrl = GM_getValue(LOCAL_PROFILES_URL_KEY, LOCAL_PROFILES_DEFAULT_URL);
    await localProfilesConnect(baseUrl);
    const result = await request("/api/favorites", {
      baseUrl,
      method: "POST",
      body: { action, beatmapsetId: Number(beatmapsetId) },
    });
    if (result.ok !== true) throw new Error("Local Profiles did not save the favorite change");
    return result;
  };
  const next = syncTail.then(run, run);
  syncTail = next.catch(() => {});
  return next;
}
