import { GH_AUTO_BACKUP_KEY, GH_GIST_ID_KEY, GH_GIST_URL_KEY, GH_LAST_SYNC_KEY, GH_PRIVACY_KEY, GH_TOKEN_KEY, OSU_API_CLIENT_ID_KEY, OSU_API_CLIENT_SECRET_KEY, OSU_API_REDIRECT_URI, OSU_API_STATE_KEY, OSU_API_TOKEN_KEY, OSU_API_USERNAME_KEY, ghAdoptGist, ghCreateGist, ghGistVisibility, ghUpdateGist } from "./gist-backup.js";
import { reportError } from "../core/errors.js";
import { GM_getValue, GM_setValue, gmStorageIsNative } from "../core/gm-shim.js";
import { announceLeadership, registerPool, requestViaPool } from "./rate-pool.js";
import { showOsuFavToast } from "../core/toast.js";
import { getFavorites } from "../data/storage.js";
import { normalizeBeatmapset } from "../data/beatmap-extraction.js";

// ═══ osu! API v2 - OAuth2 authorization-code flow & rate-limited client ═══
export function osuApiIsConfigured() {
  return !!(GM_getValue(OSU_API_CLIENT_ID_KEY, "") && GM_getValue(OSU_API_CLIENT_SECRET_KEY, ""));
}

export function osuApiIsConnected() {
  const token = GM_getValue(OSU_API_TOKEN_KEY, null);
  return !!(token && (token.access || token.refresh));
}

export function osuApiStartAuth() {
  if (!osuApiIsConfigured()) return showOsuFavToast("Enter your Client ID and Secret first");
  if (!globalThis.crypto || typeof globalThis.crypto.getRandomValues !== "function") {
    return showOsuFavToast("Secure random generation is unavailable in this browser");
  }
  const random = new Uint8Array(32);
  globalThis.crypto.getRandomValues(random);
  const state = Array.from(random, (b) => b.toString(16).padStart(2, "0")).join("");
  GM_setValue(OSU_API_STATE_KEY, state);
  const params = new URLSearchParams({
    client_id: GM_getValue(OSU_API_CLIENT_ID_KEY, ""),
    redirect_uri: OSU_API_REDIRECT_URI,
    response_type: "code",
    scope: "public identify",
    state,
  });
  const authorizeUrl = "https://osu.ppy.sh/oauth/authorize?" + params;
  fetch(authorizeUrl, { method: "GET", credentials: "include" })
    .then((r) => {
      if (r.ok || r.redirected || r.status === 302) {
        location.href = authorizeUrl;
        return;
      }
      reportError(
        "osu! API connect",
        new Error(
          `Authorization failed (HTTP ${r.status}). Callback URL on your osu! OAuth app must be exactly ${OSU_API_REDIRECT_URI}`,
        ),
        { status: r.status },
      );
    })
    .catch(() => { location.href = authorizeUrl; });
}

function httpError(msg, r) {
  return Object.assign(new Error(msg), { status: r.status, statusText: r.statusText });
}

async function osuFetchJson(url, options, validFn, fallbackMsg) {
  const r = await fetch(url, options);
  const data = await r.json().catch(() => null);
  if (!r.ok || !validFn(data)) {
    throw httpError(
      (data && (data.error_description || data.error || data.message)) || fallbackMsg(r.status),
      r,
    );
  }
  return data;
}

function osuApiTokenRequest(body) {
  const form = new URLSearchParams();
  const creds = {
    client_id: Number(GM_getValue(OSU_API_CLIENT_ID_KEY, "")) || GM_getValue(OSU_API_CLIENT_ID_KEY, ""),
    client_secret: GM_getValue(OSU_API_CLIENT_SECRET_KEY, ""),
    ...body,
  };
  for (const [k, v] of Object.entries(creds)) form.set(k, String(v));
  return osuFetchJson(
    "https://osu.ppy.sh/oauth/token",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
      credentials: "same-origin",
      body: form.toString(),
    },
    (d) => d && d.access_token,
    (s) => `token request failed (HTTP ${s})`,
  );
}

function osuApiVerifyToken(accessToken) {
  return osuFetchJson(
    "https://osu.ppy.sh/api/v2/me",
    { headers: { Authorization: "Bearer " + accessToken, Accept: "application/json" }, credentials: "omit", cache: "no-store" },
    (u) => u && u.id,
    (s) => `osu! API identity check failed (HTTP ${s})`,
  );
}

function osuApiSaveToken(data, fallbackRefresh = "") {
  GM_setValue(OSU_API_TOKEN_KEY, {
    access: data.access_token,
    refresh: data.refresh_token || fallbackRefresh,
    expires_at: Date.now() + (data.expires_in || 86400) * 1000 - 60000,
  });
}

let _osuApiRefreshInFlight = null;
function osuApiGetToken() {
  if (!osuApiIsConfigured()) return Promise.reject(new Error("osu! API not configured"));
  const tok = GM_getValue(OSU_API_TOKEN_KEY, null);
  if (!tok) return Promise.reject(new Error("osu! API not connected"));
  if (tok.access && Date.now() < tok.expires_at) return Promise.resolve(tok.access);
  if (!tok.refresh) return Promise.reject(new Error("osu! API session expired - reconnect in settings"));
  if (!_osuApiRefreshInFlight) {
    _osuApiRefreshInFlight = osuApiTokenRequest({
      grant_type: "refresh_token",
      refresh_token: tok.refresh,
      scope: "public identify",
    })
      .then((data) => {
        osuApiSaveToken(data, tok.refresh);
        return data.access_token;
      })
      .catch((err) => {
        if (err && [400, 401, 403].includes(err.status)) GM_setValue(OSU_API_TOKEN_KEY, null);
        throw err;
      })
      .finally(() => { _osuApiRefreshInFlight = null; });
  }
  return _osuApiRefreshInFlight;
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

  const attempt = (isRetry) =>
    osuApiGetToken().then((token) =>
      fetch("https://osu.ppy.sh/api/v2/" + cleanPath, {
        headers: { Authorization: "Bearer " + token, Accept: "application/json" },
      }).then((r) => {
        if (r.status === 429) {
          const ra = parseFloat(r.headers.get("Retry-After") || "0");
          _osuApiBackoffMs = !isRetry && _osuApiBackoffMs === 0 ? 2000 : Math.min(_osuApiBackoffMs * 2 || 2000, 60000);
          _osuApiRetryAfterUntil = Date.now() + (Number.isFinite(ra) && ra > 0 ? ra * 1000 : _osuApiBackoffMs);
          _saveBackoff(_osuApiRetryAfterUntil, _osuApiBackoffMs);
          throw Object.assign(new Error("rate limited by osu! API"), { rateLimited: true });
        }
        _osuApiBackoffMs = 0;
        const shared = _loadBackoff();
        if (shared.until > 0 && shared.until <= Date.now()) _saveBackoff(0, 0);
        if (r.status === 401 && !isRetry) {
          const token = GM_getValue(OSU_API_TOKEN_KEY, null);
          GM_setValue(OSU_API_TOKEN_KEY, token && token.refresh ? { ...token, expires_at: 0 } : null);
          return attempt(true);
        }
        if (!r.ok) throw httpError(`osu! API HTTP ${r.status} for ${cleanPath}`, r);
        return r.json();
      }),
    );

  const retryRateLimited = () => _osuApiGate(() => attempt(true)).then((d) => { _cacheSet(cleanPath, d); return d; });

  const dispatchLocal = () => _osuApiGate(() => attempt(false))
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
  GM_setValue(OSU_API_TOKEN_KEY, null);
  GM_setValue(OSU_API_USERNAME_KEY, "");
  GM_setValue(OSU_API_STATE_KEY, "");
}

function notifyAfterDom(fn) {
  if (document.body) fn();
  else document.addEventListener("DOMContentLoaded", fn);
}

export function osuApiHandleOAuthCallback() {
  try {
    if (typeof location === "undefined" || typeof history === "undefined") return;
    if (location.origin !== "https://osu.ppy.sh" || location.pathname !== new URL(OSU_API_REDIRECT_URI).pathname) return;
    const q = new URLSearchParams(location.search);
    const code = q.get("code");
    const state = q.get("state");
    const oauthError = q.get("error");
    const expected = GM_getValue(OSU_API_STATE_KEY, "");
    if (!state || !expected || state !== expected) return;
    GM_setValue(OSU_API_STATE_KEY, "");
    history.replaceState(null, "", location.pathname + location.hash);
    if (oauthError || !code) {
      const msg = oauthError
        ? `osu! authorization failed: ${q.get("error_description") || oauthError}`
        : "osu! returned without an authorization code";
      notifyAfterDom(() => reportError("osu! API connect", new Error(msg)));
      return;
    }
    osuApiTokenRequest({ grant_type: "authorization_code", code, redirect_uri: OSU_API_REDIRECT_URI })
      .then(async (data) => {
        const user = await osuApiVerifyToken(data.access_token);
        osuApiSaveToken(data);
        return user;
      })
      .then((user) => {
        GM_setValue(OSU_API_USERNAME_KEY, user.username || "");
        notifyAfterDom(() => showOsuFavToast("osu! API connected" + (user.username ? " as " + user.username : "")));
      })
      .catch((err) => {
        GM_setValue(OSU_API_TOKEN_KEY, null);
        GM_setValue(OSU_API_USERNAME_KEY, "");
        notifyAfterDom(() => reportError("osu! API connect", err));
      });
  } catch (err) {
    reportError("osu! API callback", err);
  }
}

if (typeof location !== "undefined") osuApiHandleOAuthCallback();

export function osuApiFetchBeatmapset(beatmapId) {
  return osuApiGet("/beatmapsets/" + beatmapId).then((bm) => {
    if (!bm || !bm.id) throw new Error("beatmapset not found");
    return normalizeBeatmapset(bm, null);
  });
}

export function performGistBackup() {
  const token = GM_getValue(GH_TOKEN_KEY, "");
  if (!token) return Promise.reject(new Error("Not connected to GitHub"));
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
}

let _autoBackupTimer = null;
export function scheduleAutoBackup() {
  if (!GM_getValue(GH_TOKEN_KEY, "") || !GM_getValue(GH_AUTO_BACKUP_KEY, false)) return;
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
