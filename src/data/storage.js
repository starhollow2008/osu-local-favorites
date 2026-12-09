import { GM_getValue, GM_setValue, _GM_FALLBACK_LS_KEY } from "../core/gm-shim.js";
import { invalidateCollectionsCache } from "./collections.js";
import { assertFavoriteImportSize, createFavoriteRecord, FAVORITE_RECORD_LIMITS, isValidBeatmapsetId } from "./favorite-schema.js";

export const STORAGE_KEY = "osu_local_favorites";

// ═══ Storage ═══
let _favsCache = null;
export function getFavorites() {
  if (_favsCache === null) _favsCache = GM_getValue(STORAGE_KEY, {});
  return _favsCache;
}

export function setFavorites(favs) {
  _favsCache = favs;
  GM_setValue(STORAGE_KEY, favs);
  const sig = membershipSignature(favs || {});
  const membershipChanged = sig !== _lastMembershipSignature;
  _lastMembershipSignature = sig;
  notifyFavoritesChanged({ membershipChanged });
}

const _favoritesListeners = new Set();
export function onFavoritesChanged(listener) {
  if (typeof listener !== "function") return () => {};
  _favoritesListeners.add(listener);
  return () => _favoritesListeners.delete(listener);
}

const membershipSignature = (favs) => Object.keys(favs || {}).sort().join(",");
let _lastMembershipSignature = null;

export function notifyFavoritesChanged(detail = { membershipChanged: true }) {
  _favoritesListeners.forEach((fn) => {
    try { fn(detail); } catch (e) { console.warn("[osu-local-favorites] favorites listener failed:", e); }
  });
}

export function invalidateFavoritesCache(nextFavorites) {
  _favsCache = nextFavorites && typeof nextFavorites === "object" ? nextFavorites : null;
  _lastMembershipSignature = null;
  notifyFavoritesChanged();
}

export function reloadFavoritesQuietly() {
  _favsCache = null;
  const favs = getFavorites();
  _lastMembershipSignature = membershipSignature(favs);
  return favs;
}

export function favoritesFingerprint(favs) {
  const store = favs || getFavorites();
  let count = 0, hash = 0;
  for (const id in store) {
    count++;
    const f = store[id] || {};
    hash = (hash * 31 + (Number(id) || 0)) | 0;
    hash = (hash * 31 + (f.title ? f.title.length : 0)) | 0;
    hash = (hash * 31 + (f.artist ? f.artist.length : 0)) | 0;
    hash = (hash * 31 + (f.metadata_enriched ? 1 : 0)) | 0;
  }
  return count + ":" + hash;
}

window.addEventListener("storage", (e) => {
  if (!e.key || e.key === _GM_FALLBACK_LS_KEY) {
    invalidateFavoritesCache();
    invalidateCollectionsCache();
  }
});

export const isFavorited = (id) => !!getFavorites()[id];

// ── Import sanitization & cover pinning ──
const _COVER_HOST_RE = /^https:\/\/([a-z0-9-]+\.)*ppy\.sh(\/|$)/i;
const sanitizeCoverUrl = (u) =>
  typeof u === "string" && u.length <= FAVORITE_RECORD_LIMITS.coverUrlLength && _COVER_HOST_RE.test(u) ? u : undefined;

export function sanitizeFavoriteRecord(fav) {
  if (!fav || typeof fav !== "object" || Array.isArray(fav)) return null;
  const covers = {};
  if (fav.covers && typeof fav.covers === "object" && !Array.isArray(fav.covers)) {
    for (const ck in fav.covers) {
      if (!Object.prototype.hasOwnProperty.call(fav.covers, ck)) continue;
      if (Object.keys(covers).length >= FAVORITE_RECORD_LIMITS.covers) break;
      if (ck.length > FAVORITE_RECORD_LIMITS.coverKeyLength) continue;
      const clean = sanitizeCoverUrl(fav.covers[ck]);
      if (clean !== undefined) covers[ck] = clean;
    }
  }
  return createFavoriteRecord({
    ...fav,
    is_artist_featured: typeof fav.is_artist_featured === "boolean" ? fav.is_artist_featured : false,
    covers,
  });
}

export function parseImportedFavorites(data) {
  if (typeof data !== "object" || data === null || Array.isArray(data)) throw new Error("Malformed backup data");
  assertFavoriteImportSize(data);
  const out = {};
  for (const [id, fav] of Object.entries(data)) {
    if (!isValidBeatmapsetId(id)) continue;
    const clean = sanitizeFavoriteRecord(fav);
    if (!clean) continue;
    clean.id = id;
    clean.url = `https://osu.ppy.sh/beatmapsets/${id}`;
    clean.preview = `https://b.ppy.sh/preview/${id}.mp3`;
    if (!clean.favourited_at) clean.favourited_at = new Date().toISOString();
    out[id] = clean;
  }
  return out;
}

export function mergeImportedFavorites(cleanData) {
  const existing = getFavorites();
  let added = 0;
  for (const [id, fav] of Object.entries(cleanData)) {
    if (!existing[id]) {
      existing[id] = fav;
      added++;
    }
  }
  setFavorites(existing);
  return { added, total: Object.keys(existing).length };
}

export function favoriteCoverUrl(f, id) {
  const c = (f && f.covers) || {};
  const pinned = [c.card, c["card@2x"], c.list, c.cover].map(sanitizeCoverUrl).find(Boolean);
  return pinned || (id ? `https://assets.ppy.sh/beatmaps/${id}/covers/card.jpg` : "");
}

export function serializeFavorites(favs) {
  const slim = {};
  for (const [id, { covers, ...rest }] of Object.entries(favs)) {
    if (!rest.source) delete rest.source;
    if (!rest.tags) delete rest.tags;
    slim[id] = rest;
  }
  return JSON.stringify(slim, null, 2);
}
