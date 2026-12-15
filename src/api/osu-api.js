import { GH_AUTO_BACKUP_KEY, GH_GIST_ID_KEY, GH_GIST_URL_KEY, GH_LAST_SYNC_KEY, GH_PRIVACY_KEY, GH_TOKEN_KEY, OSU_API_CLIENT_ID_KEY, OSU_API_CLIENT_SECRET_KEY, OSU_API_SESSION_KEY, OSU_API_STATE_KEY, OSU_API_USERNAME_KEY, ghAdoptGist, ghCreateGist, ghGistVisibility, ghUpdateGist } from "./gist-backup.js";
import { OSU_OAUTH_WORKER_URL, osuOAuthWorkerIsConfigured } from "./auth-config.js";
import { githubOAuthStorageIsSafe, withGithubGistBackupLock } from "./github-oauth.js";
import { reportError } from "../core/errors.js";
import { GM_getValue, GM_setValue, gmSandboxIsIsolated, gmStorageIsNative } from "../core/gm-shim.js";
import { announceLeadership, registerPool, requestViaPool } from "./rate-pool.js";
import { showOsuFavToast } from "../core/toast.js";
import { getFavorites } from "../data/storage.js";
import { normalizeBeatmapset } from "../data/beatmap-extraction.js";

// ═══ osu! API v2 - shared OAuth broker & rate-limited client ═══
export function osuApiIsConfigured() {
  return osuOAuthWorkerIsConfigured();
}

export function osuApiIsConnected() {
  return typeof GM_getValue(OSU_API_SESSION_KEY, "") === "string" && !!GM_getValue(OSU_API_SESSION_KEY, "");
}

function osuWorkerRequest(path, options = {}) {
  return new Promise((resolve, reject) => {
    if (typeof GM_xmlhttpRequest !== "function") return reject(new Error("GM_xmlhttpRequest is required for the private osu! OAuth connection"));
    const headers = { Accept: "application/json", ...(options.headers || {}) };
    if (options.body !== undefined) headers["Content-Type"] = "application/json";
    GM_xmlhttpRequest({
      method: options.method || "GET",
      url: OSU_OAUTH_WORKER_URL + path,
      headers,
      data: options.body === undefined ? undefined : JSON.stringify(options.body),
      timeout: 20000,
      onload(response) {
        let data = response.response;
        if (typeof data === "string") {
          try { data = JSON.parse(data); } catch (_) {}
        } else if (data == null && response.responseText) {
          try { data = JSON.parse(response.responseText); } catch (_) { data = response.responseText; }
        }
        const retryAfter = String(response.responseHeaders || "").match(/^Retry-After:\s*(.+)$/im);
        resolve({ ok: response.status >= 200 && response.status < 300, status: response.status, statusText: response.statusText || "", retryAfter: retryAfter ? retryAfter[1].trim() : "", data });
      },
      onerror: () => reject(new Error("Network error contacting osu! authentication service")),
      ontimeout: () => reject(new Error("osu! authentication service timed out")),
      onabort: () => reject(new Error("osu! authentication request was cancelled")),
    });
  });
}

export function osuApiStartAuth() {
  if (!osuApiIsConfigured()) return showOsuFavToast("osu! OAuth service is not configured in this build yet");
  if (!gmStorageIsNative()) return showOsuFavToast("Secure userscript storage is required to connect osu! API");
  if (!gmSandboxIsIsolated()) return showOsuFavToast("An isolated userscript sandbox is required to connect osu! API");
  if (!globalThis.crypto || typeof globalThis.crypto.getRandomValues !== "function") {
    return showOsuFavToast("Secure random generation is unavailable in this browser");
  }
  if (typeof window === "undefined" || typeof window.open !== "function") return showOsuFavToast("Popup authentication is unavailable in this browser");
  const random = new Uint8Array(32);
  globalThis.crypto.getRandomValues(random);
  const clientState = Array.from(random, (b) => b.toString(16).padStart(2, "0")).join("");
  // Open a blank popup synchronously inside the click handler to satisfy popup
  // blockers. The client correlation secret is sent only in a sandboxed fetch
  // body; it never appears in a URL, window name, or postMessage payload.
  const popup = window.open("about:blank", "_blank", "popup,width=520,height=720");
  if (!popup) return showOsuFavToast("Allow popups to connect osu! API");

  const workerOrigin = new URL(OSU_OAUTH_WORKER_URL).origin;
  let timeout = null;
  const cleanup = () => {
    window.removeEventListener("message", onMessage);
    if (timeout !== null) clearTimeout(timeout);
  };
  const onMessage = async (event) => {
    const data = event && event.data;
    if (event.origin !== workerOrigin || event.source !== popup || !data || data.type !== "olf:osu-oauth-result") return;
    if (data.error) {
      cleanup();
      try { popup.close(); } catch (_) {}
      reportError("osu! API connect", new Error(String(data.error).slice(0, 180)));
      return;
    }
    if (typeof data.completionCode !== "string" || !/^[a-f0-9]{64}$/.test(data.completionCode)) {
      cleanup();
      try { popup.close(); } catch (_) {}
      reportError("osu! API connect", new Error("Authentication service returned an invalid completion code"));
      return;
    }
    try {
      const response = await osuWorkerRequest("/oauth/finalize", {
        method: "POST",
        body: { completionCode: data.completionCode, clientState },
      });
      const session = response.data;
      if (!response.ok || !session || typeof session.sessionId !== "string" || !/^[a-f0-9]{64}$/.test(session.sessionId)) {
        throw new Error((session && session.error) || `Authentication finalization failed (HTTP ${response.status})`);
      }
      GM_setValue(OSU_API_SESSION_KEY, session.sessionId);
      GM_setValue(OSU_API_USERNAME_KEY, typeof session.username === "string" ? session.username : "");
      // Remove credentials from the old per-user OAuth flow after the shared
      // application has been verified and connected successfully.
      GM_setValue(OSU_API_CLIENT_ID_KEY, "");
      GM_setValue(OSU_API_CLIENT_SECRET_KEY, "");
      GM_setValue(OSU_API_STATE_KEY, "");
      GM_setValue("osu_api_token", null);
      showOsuFavToast("osu! API connected" + (session.username ? " as " + session.username : ""));
    } catch (error) {
      reportError("osu! API connect", error);
    } finally {
      cleanup();
      try { popup.close(); } catch (_) {}
    }
  };
  window.addEventListener("message", onMessage);
  timeout = setTimeout(() => {
    cleanup();
    try { if (!popup.closed) popup.close(); } catch (_) {}
    showOsuFavToast("osu! authorization timed out - try again");
  }, 10 * 60 * 1000);

  osuWorkerRequest("/oauth/start", {
    method: "POST",
    body: { clientState },
  }).then((response) => {
    const data = response.data;
    if (!response.ok || !data || typeof data.continueUrl !== "string") {
      throw new Error((data && data.error) || `Could not start osu! authorization (HTTP ${response.status})`);
    }
    const continueUrl = new URL(data.continueUrl);
    if (continueUrl.origin !== workerOrigin || continueUrl.pathname !== "/oauth/continue") {
      throw new Error("Authentication service returned an invalid authorization URL");
    }
    if (popup.closed) throw new Error("Authorization window was closed");
    popup.location.replace(continueUrl.href);
  }).catch((error) => {
    cleanup();
    try { if (!popup.closed) popup.close(); } catch (_) {}
    reportError("osu! API connect", error);
  });
}

// ── Rate limiting & shared cache ──
const OSU_API_MIN_GAP_MS = 1050;
const OSU_API_CACHE_KEY = "osu_api_response_cache";
const OSU_API_BACKOFF_KEY = "osu_api_rate_limit_state";
const OSU_API_CACHE_SHARED_MAX = 400;
const OSU_API_CACHE_PERSIST_MAX_BYTES = 1.5 * 1024 * 1024;
const OSU_API_CACHE_MAX = 500;

let _osuApiQueueTail = Promise.resolve();
let _osuApiRetryAfterUntil = 0;
let _osuApiBackoffMs = 0;
const _osuApiCache = new Map();
const _osuApiEncoded = new Map();
let _osuApiCacheFlushTimer = null;
let _osuApiStoreSnapshot = null;

function _loadBackoff() {
  try {
    const s = GM_getValue(OSU_API_BACKOFF_KEY, null);
    return s && typeof s === "object" ? { until: Number(s.until) || 0, backoff: Number(s.backoff) || 0 } : { until: 0, backoff: 0 };
  } catch (_) { return { until: 0, backoff: 0 }; }
}

function _saveBackoff(until, backoff) {
  try {
    if (until > 0 && _loadBackoff().until > until) return;
    GM_setValue(OSU_API_BACKOFF_KEY, { until, backoff, ts: Date.now() });
  } catch (_) {}
}

if (typeof window !== "undefined" && window.addEventListener) {
  window.addEventListener("pagehide", () => { if (_osuApiCacheFlushTimer) _flushSharedCache(); });
}

const _delay = (ms) => new Promise((res) => setTimeout(res, ms));

function _osuApiGate(fn) {
  const run = () => {
    const now = Date.now();
    const shared = _loadBackoff();
    const wait = Math.max(
      _osuApiRetryAfterUntil - now,
      shared.until - now,
      _osuApiBackoffMs ? (_osuApiRetryAfterUntil || now) + _osuApiBackoffMs - now : 0,
    );
    return (wait > 0 ? _delay(wait) : Promise.resolve()).then(fn);
  };
  const result = _osuApiQueueTail.then(run, run);
  _osuApiQueueTail = result.catch(() => {}).then(() => _delay(OSU_API_MIN_GAP_MS));
  return result;
}

export function osuApiGet(path) {
  const cleanPath = path.replace(/^\//, "");
  const cached = _cacheGet(cleanPath);
  if (cached !== undefined) return Promise.resolve(cached);

  const attempt = () => {
    const sessionId = GM_getValue(OSU_API_SESSION_KEY, "");
    if (!sessionId) return Promise.reject(new Error("osu! API not connected"));
    return osuWorkerRequest("/api/v2/" + cleanPath, {
      headers: { Authorization: "Bearer " + sessionId },
    }).then((r) => {
      const data = r.data;
      if (r.status === 429) {
        const retryAfter = parseFloat(r.retryAfter || "0");
        _osuApiBackoffMs = Math.min(_osuApiBackoffMs * 2 || 2000, 60000);
        _osuApiRetryAfterUntil = Date.now() + (Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : _osuApiBackoffMs);
        _saveBackoff(_osuApiRetryAfterUntil, _osuApiBackoffMs);
        throw Object.assign(new Error("rate limited by osu! API"), { rateLimited: true });
      }
      _osuApiBackoffMs = 0;
      const shared = _loadBackoff();
      if (shared.until > 0 && shared.until <= Date.now()) _saveBackoff(0, 0);
      if (r.status === 401) {
        GM_setValue(OSU_API_SESSION_KEY, "");
        GM_setValue(OSU_API_USERNAME_KEY, "");
        throw new Error("osu! API session expired or revoked - reconnect in settings");
      }
      if (!r.ok || !data) throw Object.assign(new Error((data && data.error) || `osu! API HTTP ${r.status} for ${cleanPath}`), { status: r.status });
      return data;
    });
  };

  const retryRateLimited = () => _osuApiGate(attempt).then((d) => { _cacheSet(cleanPath, d); return d; });

  const dispatchLocal = () => _osuApiGate(attempt)
    .catch((err) => (err && err.rateLimited ? retryRateLimited() : Promise.reject(err)))
    .then((data) => {
      _cacheSet(cleanPath, data);
      announceLeadership();
      return data;
    })
    .catch((err) => {
      const entry = (_readStore() || {})[cleanPath];
      if (entry && typeof entry.j === "string") {
        try {
          const stale = JSON.parse(entry.j);
          _cacheSet(cleanPath, stale);
          return stale;
        } catch (_) {}
      }
      throw err;
    });

  return requestViaPool(cleanPath, dispatchLocal).then((res) => {
    if (res && res.rateLimited) return retryRateLimited();
    return res || dispatchLocal();
  });
}

registerPool((path) => osuApiGet("/" + path));

function _cacheSet(path, data) {
  if (!data || typeof data !== "object") return;
  const cachedAt = Date.now();
  if (_osuApiCache.size >= OSU_API_CACHE_MAX) _osuApiCache.delete(_osuApiCache.keys().next().value);
  _osuApiCache.set(path, { d: data, c: cachedAt });
  if (!gmStorageIsNative()) return;
  try {
    _osuApiEncoded.set(path, { j: JSON.stringify(data), c: cachedAt });
    while (_osuApiEncoded.size > OSU_API_CACHE_SHARED_MAX) _osuApiEncoded.delete(_osuApiEncoded.keys().next().value);
    if (!_osuApiCacheFlushTimer) _osuApiCacheFlushTimer = setTimeout(_flushSharedCache, 1000);
  } catch (_) {}
}

function _readStore() {
  const now = Date.now();
  if (_osuApiStoreSnapshot && now - _osuApiStoreSnapshot.at < 2000) return _osuApiStoreSnapshot.raw;
  let raw = null;
  try {
    const v = GM_getValue(OSU_API_CACHE_KEY, null);
    if (v && typeof v === "object" && v.v === 1 && v.entries && typeof v.entries === "object") raw = v.entries;
  } catch (_) {}
  _osuApiStoreSnapshot = { raw, at: now };
  return raw;
}

function _flushSharedCache() {
  _osuApiCacheFlushTimer = null;
  if (!gmStorageIsNative()) return;
  try {
    const entries = { ...(_readStore() || {}) };
    let bytes = 2;
    for (const [p, e] of _osuApiEncoded) {
      const cost = e.j.length + p.length + 16;
      if (bytes + cost > OSU_API_CACHE_PERSIST_MAX_BYTES) break;
      entries[p] = e;
      bytes += cost;
    }
    GM_setValue(OSU_API_CACHE_KEY, { v: 1, entries });
    _osuApiStoreSnapshot = { raw: entries, at: Date.now() };
  } catch (_) {}
}

function _cacheGet(path) {
  const hit = _osuApiCache.get(path);
  if (hit) return hit.d;
  const entry = (_readStore() || {})[path];
  if (!entry || typeof entry.j !== "string") return undefined;
  try {
    const d = JSON.parse(entry.j);
    if (_osuApiCache.size >= OSU_API_CACHE_MAX) _osuApiCache.delete(_osuApiCache.keys().next().value);
    _osuApiCache.set(path, { d, c: Number(entry.c) || 0 });
    return d;
  } catch (_) { return undefined; }
}

export function osuApiDisconnect() {
  const sessionId = GM_getValue(OSU_API_SESSION_KEY, "");
  if (sessionId && osuApiIsConfigured()) {
    osuWorkerRequest("/oauth/revoke", {
      method: "POST",
      headers: { Authorization: "Bearer " + sessionId },
    }).catch(() => {});
  }
  GM_setValue(OSU_API_SESSION_KEY, "");
  GM_setValue(OSU_API_USERNAME_KEY, "");
  GM_setValue(OSU_API_STATE_KEY, "");
  GM_setValue(OSU_API_CLIENT_ID_KEY, "");
  GM_setValue(OSU_API_CLIENT_SECRET_KEY, "");
  GM_setValue("osu_api_token", null);
}

export function osuApiFetchBeatmapset(beatmapId) {
  return osuApiGet("/beatmapsets/" + beatmapId).then((bm) => {
    if (!bm || !bm.id) throw new Error("beatmapset not found");
    return normalizeBeatmapset(bm, null);
  });
}

export function performGistBackup() {
  if (!githubOAuthStorageIsSafe()) return Promise.reject(new Error("GitHub backup requires native userscript storage, an isolated sandbox, and Web Locks support"));
  return withGithubGistBackupLock(async () => {
    // Re-read both the token and Gist link after acquiring the cross-tab lock.
    const token = GM_getValue(GH_TOKEN_KEY, "");
    if (!token) throw new Error("Not connected to GitHub");
    const favs = getFavorites();
    const gistId = GM_getValue(GH_GIST_ID_KEY, "");
    const isPublic = GM_getValue(GH_PRIVACY_KEY, "private") === "public";
    const createAndLink = () => ghCreateGist(token, favs, isPublic).then((g) => { ghAdoptGist(g); return g; });

    const p = gistId
      ? ghUpdateGist(token, gistId, favs)
        .then((g) => { const v = ghGistVisibility(g); if (v) GM_setValue(GH_PRIVACY_KEY, v); return g; })
        .catch((err) => {
          if (!err || err.status !== 404) throw err;
          GM_setValue(GH_GIST_ID_KEY, "");
          GM_setValue(GH_GIST_URL_KEY, "");
          return createAndLink();
        })
      : createAndLink();

    return p.then((gist) => {
      GM_setValue(GH_LAST_SYNC_KEY, Date.now());
      return gist;
    });
  });
}

let _autoBackupTimer = null;
export function scheduleAutoBackup() {
  if (!githubOAuthStorageIsSafe() || !GM_getValue(GH_TOKEN_KEY, "") || !GM_getValue(GH_AUTO_BACKUP_KEY, false)) return;
  if (_autoBackupTimer) clearTimeout(_autoBackupTimer);
  _autoBackupTimer = setTimeout(() => {
    _autoBackupTimer = null;
    performGistBackup()
      .then(() => {
        showOsuFavToast("Gist backup updated");
        const statusEl = document.getElementById("osu-fav-footer-status");
        if (statusEl && typeof statusEl._refresh === "function") statusEl._refresh();
      })
      .catch((err) => reportError("Gist auto-backup", err));
  }, 4000);
}
