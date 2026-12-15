import { GM_getValue, GM_setValue } from "../core/gm-shim.js";
import { assertGithubOAuthStorageSafe, GH_TOKEN_KEY, getGithubAccessToken } from "./github-oauth.js";
import { serializeFavorites } from "../data/storage.js";
import { MAX_FAVORITE_IMPORT_BYTES } from "../data/favorite-schema.js";

export { GH_TOKEN_KEY };

// ═══ GitHub Gist Backup & shared API keys ═══
const GIST_FILENAME = "osu-local-favorites-backup.json";
export const OSU_API_CLIENT_ID_KEY = "osu_api_client_id";
export const OSU_API_CLIENT_SECRET_KEY = "osu_api_client_secret";
export const OSU_API_SESSION_KEY = "osu_api_worker_session";
export const OSU_API_STATE_KEY = "osu_api_oauth_state";
export const OSU_API_USERNAME_KEY = "osu_api_username";
export const GH_USERNAME_KEY = "osu_github_username";
export const GH_GIST_ID_KEY = "osu_github_gist_id";
export const GH_GIST_URL_KEY = "osu_github_gist_url";
export const GH_AUTO_BACKUP_KEY = "osu_gist_auto_backup";
export const GH_PRIVACY_KEY = "osu_gist_privacy";
export const GH_LAST_SYNC_KEY = "osu_gist_last_sync";

async function ghApiRequest(method, path, token, body) {
  assertGithubOAuthStorageSafe();
  const currentToken = token && typeof token === "object" ? GM_getValue(GH_TOKEN_KEY, token) : token;
  const accessToken = await getGithubAccessToken(currentToken);
  return new Promise((resolve, reject) => {
    if (typeof GM_xmlhttpRequest === "undefined") return reject(new Error("GM_xmlhttpRequest is unavailable"));
    GM_xmlhttpRequest({
      method,
      url: "https://api.github.com" + path,
      headers: {
        ...(accessToken ? { Authorization: "Bearer " + accessToken } : {}),
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
      },
      data: body ? JSON.stringify(body) : undefined,
      timeout: 15000,
      onload: (r) => {
        let json = null;
        try { json = JSON.parse(r.responseText); } catch (_) {}
        if (r.status >= 200 && r.status < 300) resolve(json);
        else reject(Object.assign(new Error((json && json.message) || ("GitHub error " + r.status)), { status: r.status, statusText: r.statusText }));
      },
      onerror: () => reject(Object.assign(new Error("Network error contacting GitHub"), { status: 0 })),
      ontimeout: () => reject(Object.assign(new Error("GitHub request timed out"), { status: 0 })),
    });
  });
}

export const ghGetUser = (token) => ghApiRequest("GET", "/user", token);

export function ghFindExistingGist(token) {
  return ghApiRequest("GET", "/gists?per_page=100", token).then((gists) =>
    Array.isArray(gists) ? gists.find((g) => g.files && g.files[GIST_FILENAME]) || null : null,
  );
}

export function ghGistVisibility(gist) {
  return gist && typeof gist.public === "boolean" ? (gist.public ? "public" : "private") : null;
}

export function ghAdoptGist(gist) {
  if (!gist || !gist.id) return null;
  GM_setValue(GH_GIST_ID_KEY, gist.id);
  GM_setValue(GH_GIST_URL_KEY, gist.html_url || "");
  const v = ghGistVisibility(gist);
  if (v) GM_setValue(GH_PRIVACY_KEY, v);
  return v;
}

export function ghDetectGistVisibility(token, gistId) {
  return ghApiRequest("GET", "/gists/" + gistId, token).then((gist) => {
    const v = ghGistVisibility(gist);
    if (v) GM_setValue(GH_PRIVACY_KEY, v);
    return v;
  });
}

export function ghCreateGist(token, favs, isPublic) {
  return ghApiRequest("POST", "/gists", token, {
    description: "osu! Local Favorites backup",
    public: isPublic,
    files: { [GIST_FILENAME]: { content: serializeFavorites(favs) } },
  });
}

export function ghUpdateGist(token, gistId, favs) {
  return ghApiRequest("PATCH", "/gists/" + gistId, token, {
    files: { [GIST_FILENAME]: { content: serializeFavorites(favs) } },
  });
}

function assertBackupBytes(text, msg = "Gist backup is too large (maximum 10 MB)") {
  if (new Blob([text]).size > MAX_FAVORITE_IMPORT_BYTES) throw new Error(msg);
}

export function ghGetGistContent(token, gistId) {
  return ghApiRequest("GET", "/gists/" + gistId, token).then((gist) => {
    const file = gist && gist.files && gist.files[GIST_FILENAME];
    if (!file) throw new Error("Backup file not found in gist");
    if (Number(file.size) > MAX_FAVORITE_IMPORT_BYTES) throw new Error("Gist backup is too large (maximum 10 MB)");
    if (!file.truncated) {
      if (typeof file.content !== "string") throw new Error("Gist backup is too large or missing its content");
      assertBackupBytes(file.content, "Gist backup is too large or missing its content");
      return JSON.parse(file.content);
    }
    return new Promise((resolve, reject) => {
      GM_xmlhttpRequest({
        method: "GET",
        url: file.raw_url,
        timeout: 15000,
        onload: (r) => {
          try {
            assertBackupBytes(r.responseText || "");
            resolve(JSON.parse(r.responseText));
          } catch (e) {
            reject(e.message.includes("too large") ? e : new Error("Failed to parse backup data"));
          }
        },
        onerror: () => reject(new Error("Network error fetching backup")),
        ontimeout: () => reject(new Error("Timed out fetching backup")),
      });
    });
  });
}

export function parseGistId(input) {
  const trimmed = (input || "").trim();
  const hexMatch = trimmed.match(/[0-9a-f]{16,}/i);
  if (hexMatch) return hexMatch[0];
  const parts = trimmed.split(/[/?#]/).filter(Boolean);
  return parts.length ? parts[parts.length - 1] : trimmed;
}
