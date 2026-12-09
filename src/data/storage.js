import { GM_getValue, GM_setValue, _GM_FALLBACK_LS_KEY } from "../core/gm-shim.js";
import { invalidateCollectionsCache } from "./collections.js";
import { assertFavoriteImportSize, createFavoriteRecord, FAVORITE_RECORD_LIMITS, FAVORITE_RECORD_SCHEMA, isValidBeatmapsetId } from "./favorite-schema.js";

export const STORAGE_KEY = "osu_local_favorites";

// ═══ Storage ═══
// In-memory write-through cache over the favorites object. getFavorites()
// used to deserialize the ENTIRE favorites store out of GM storage on every
// single call, and it sits under hot paths that run constantly:
// refreshButtons() (every DOM mutation + a 1.5s fallback interval, once per
// heart button per pass via isFavorited), updateFloatingHeart(), and the
// enrichment drainer re-filtering the queue against it every second. With a
// large library that was several multi-megabyte JSON parses per second for
// the whole tab lifetime - constant CPU burn and GC churn bad enough to get
// the renderer OOM-killed ("Aw, Snap!" / SIGILL) and the page stuck loading.
// Every writer already goes through setFavorites(), so caching the last
// value in memory and persisting only on write is coherent; the cross-tab
// listeners (GM_addValueChangeListener in init() for native GM storage, the
// DOM "storage" event here for the localStorage fallback) invalidate it.
let _favsCache = null;
export function getFavorites() {
  if (_favsCache === null) _favsCache = GM_getValue(STORAGE_KEY, {});
  return _favsCache;
}

export function setFavorites(favs) {
  _favsCache = favs;
  GM_setValue(STORAGE_KEY, favs);
  notifyIfMembershipChanged(favs);
}

// ── Change notification ───────────────────────────────────────────────
// Every surface that draws a heart (card buttons on the page, the floating
// indicator, the guest button, the panel) used to be refreshed by hand at
// each mutation site. There were eight such sites and none of them
// refreshed the card buttons, so removing a favorite from the panel left
// the page's own hearts filled until a full reload - and, because
// refreshButtons() marks a button as processed and never revisits it, a
// Turbolinks snapshot restored that stale state right back.
//
// Instead, storage announces membership changes once and the UI layer
// subscribes. Kept as a subscriber list rather than a DOM CustomEvent so
// the data layer stays free of DOM assumptions, and so a listener cannot
// be lost when Turbolinks swaps out <body>.
const _favoritesListeners = new Set();

export function onFavoritesChanged(listener) {
  if (typeof listener !== "function") return () => {};
  _favoritesListeners.add(listener);
  return () => _favoritesListeners.delete(listener);
}

// A cheap signature over *which ids are favorited*, deliberately ignoring
// the contents of each record. Background enrichment calls setFavorites()
// roughly once a second purely to attach metadata to an existing entry;
// without this, every one of those writes would trigger a full heart
// resync across the page for no visible change.
//
// Count alone is not enough (a restore can swap ids while keeping the
// count), so the id sum comes along for the ride. Both are O(n) integer
// work over keys that were about to be serialized by GM_setValue anyway.
function membershipSignature(favs) {
  return Object.keys(favs || {}).sort().join(",");
}

let _lastMembershipSignature = null;

function notifyIfMembershipChanged(favs) {
  const signature = membershipSignature(favs || {});
  const membershipChanged = signature !== _lastMembershipSignature;
  _lastMembershipSignature = signature;
  notifyFavoritesChanged({ membershipChanged });
}

// Listeners always run; the detail tells them how much actually changed.
//
// `membershipChanged: true`  - a beatmap was added or removed. Hearts are
//                              now wrong everywhere and the panel list has
//                              the wrong contents. Repaint immediately.
// `membershipChanged: false` - same ids, different record contents. This is
//                              background enrichment filling in title and
//                              artist, which runs about once a second
//                              during a bulk pass. Hearts are unaffected;
//                              the panel only needs to catch up eventually,
//                              so subscribers debounce this case rather
//                              than rebuilding the list once per second.
export function notifyFavoritesChanged(detail = { membershipChanged: true }) {
  _favoritesListeners.forEach((listener) => {
    try {
      listener(detail);
    } catch (e) {
      // One bad listener must not stop the others, and must never take
      // down the write that triggered it.
      console.warn("[osu-local-favorites] favorites listener failed:", e);
    }
  });
}

// Drops the in-memory cache so the next getFavorites() re-reads persisted
// state. Exported (rather than exposing _favsCache itself) so other modules
// - cross-tab sync in core/init.js, the localStorage-fallback listener right
// below - can invalidate it without holding a live, writable binding into
// this module's private state.
export function invalidateFavoritesCache(nextFavorites) {
  // GM_addValueChangeListener supplies the new value directly. Prefer it when
  // available: some managers deliver the notification before a subsequent
  // GM_getValue() can observe the updated store, which made page A rebuild
  // against its old cache after page B changed a favorite.
  _favsCache = nextFavorites && typeof nextFavorites === "object" ? nextFavorites : null;
  // Another tab (or a restore) replaced the store wholesale, so this tab's
  // idea of what is favorited is void - force listeners to re-read rather
  // than comparing against a signature computed from the old contents.
  _lastMembershipSignature = null;
  notifyFavoritesChanged();
}

// Drops the cache and re-reads persisted state WITHOUT notifying listeners.
// invalidateFavoritesCache() always announces a change, which is right for a
// cross-tab write but wrong for a speculative re-read: the visibilitychange
// handler in core/init.js re-reads on every single return to the tab, and
// announcing that unconditionally rebuilt the open panel - losing the user's
// place in the list - even when nothing had changed while they were away.
// The caller compares favoritesFingerprint() before and after and decides.
export function reloadFavoritesQuietly() {
  _favsCache = null;
  const favs = getFavorites();
  _lastMembershipSignature = membershipSignature(favs);
  return favs;
}

// A cheap content fingerprint: which ids are present, plus enough of each
// record to notice enrichment filling in metadata. Deliberately not a
// JSON.stringify of the store - that is multi-megabyte on a large library
// and this runs every time the tab regains focus. O(n) integer work.
export function favoritesFingerprint(favs) {
  const store = favs || getFavorites();
  let count = 0;
  let hash = 0;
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

// Invalidate on cross-tab writes in the localStorage-fallback mode. (In
// native GM mode this event never fires for GM storage - init()'s
// GM_addValueChangeListener handler covers that path instead.)
window.addEventListener("storage", (e) => {
  if (!e.key || e.key === _GM_FALLBACK_LS_KEY) {
    invalidateFavoritesCache();
    invalidateCollectionsCache();
  }
});

export function isFavorited(id) {
  return !!getFavorites()[id];
}

// ── Import sanitization ──
// Favorites can arrive from outside the script's own writes: JSON file import,
// Gist fetch, and Gist restore. All three are untrusted data - the README
// explicitly encourages importing someone else's shared list. Without a
// schema gate, a crafted file could (a) prototype-pollute the favorites
// object via "__proto__"/"constructor"/"prototype" keys, (b) plant record
// fields the UI consumes verbatim (f.url -> <a href>, f.preview -> <audio>,
// f.covers -> <img>/cache fetch), or (c) merge an unbounded payload that then
// taxes every render and backup forever. Records are therefore rebuilt
// field-by-field from a whitelist, ids must be numeric strings, and file/Gist
// readers enforce a raw 10 MB cap before parsing.
const _COVER_HOST_RE = /^https:\/\/([a-z0-9-]+\.)*ppy\.sh(\/|$)/i;

function sanitizeCoverUrl(u) {
  return typeof u === "string" && u.length <= FAVORITE_RECORD_LIMITS.coverUrlLength && _COVER_HOST_RE.test(u) ? u : undefined;
}

// Rebuilds one favorite record from whitelisted fields only. Returns null
// when the entry is not an object at all. Unknown fields are dropped, not
// merged - the stored schema is exactly what the rest of the script reads.
// url and preview are NOT taken from the record: parseImportedFavorites()
// stamps them (plus id) canonically from the numeric key, so a shared
// record can't point the Open button or <audio> at a javascript: or
// lookalike URL.
export function sanitizeFavoriteRecord(fav) {
  if (!fav || typeof fav !== "object" || Array.isArray(fav)) return null;
  const out = createFavoriteRecord();
  for (const k of FAVORITE_RECORD_SCHEMA.strings) {
    if (typeof fav[k] === "string") out[k] = fav[k];
  }
  for (const k of FAVORITE_RECORD_SCHEMA.numbers) {
    if (typeof fav[k] === "number" && isFinite(fav[k])) out[k] = fav[k];
  }
  for (const k of FAVORITE_RECORD_SCHEMA.nullableNumbers) {
    if (fav[k] === null || (typeof fav[k] === "number" && isFinite(fav[k]))) out[k] = fav[k];
  }
  for (const k of FAVORITE_RECORD_SCHEMA.booleans) {
    if (typeof fav[k] === "boolean") out[k] = fav[k];
  }
  if (fav.covers && typeof fav.covers === "object" && !Array.isArray(fav.covers)) {
    const covers = {};
    for (const ck in fav.covers) {
      if (!Object.prototype.hasOwnProperty.call(fav.covers, ck)) continue;
      if (Object.keys(covers).length >= FAVORITE_RECORD_LIMITS.covers) break;
      if (ck.length > FAVORITE_RECORD_LIMITS.coverKeyLength) continue;
      const cv = fav.covers[ck];
      const clean = sanitizeCoverUrl(cv);
      if (clean !== undefined) covers[ck] = clean;
    }
    if (Object.keys(covers).length) out.covers = covers;
  }
  return out;
}

// Validates and sanitizes an import payload. Returns a fresh
// { [numericId]: sanitizedRecord } map keyed only by numeric beatmap ids,
// which also makes "__proto__"/"constructor"/"prototype" keys impossible to
// carry over. Throws with a readable message on structurally invalid data.
export function parseImportedFavorites(data) {
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    throw new Error("Malformed backup data");
  }
  assertFavoriteImportSize(data);
  const out = {};
  for (const [id, fav] of Object.entries(data)) {
    if (!isValidBeatmapsetId(id)) continue; // numeric beatmap ids only
    const clean = sanitizeFavoriteRecord(fav);
    if (!clean) continue;
    // Canonical identity fields come from the numeric key, never from the
    // imported record (see sanitizeFavoriteRecord above).
    clean.id = id;
    clean.url = `https://osu.ppy.sh/beatmapsets/${id}`;
    clean.preview = `https://b.ppy.sh/preview/${id}.mp3`;
    if (!clean.favourited_at) clean.favourited_at = new Date().toISOString();
    out[id] = clean;
  }
  return out;
}

// Cover art is resolved from the id when a record carries no `covers`, so
// exports leave the object out (its URLs only differ by a cache-buster).
// Imported records are the untrusted path into `covers` (shared Gists), so
// anything not on an osu!/ppy.sh host is ignored here rather than rendered
// into <img>/MediaSession - a crafted record can't make the browser fetch
// attacker-chosen URLs.
export function favoriteCoverUrl(f, id) {
  const c = (f && f.covers) || {};
  const pinned = [c.card, c["card@2x"], c.list, c.cover].map(sanitizeCoverUrl);
  return pinned.find(Boolean) ||
    (id ? `https://assets.ppy.sh/beatmaps/${id}/covers/card.jpg` : "");
}

// The JSON written by Export and the Gist backup: same records as storage
// minus what is rebuilt on load (`covers`) or empty (`source`, `tags`).
export function serializeFavorites(favs) {
  const slim = {};
  for (const [id, { covers, ...rest }] of Object.entries(favs)) {
    if (!rest.source) delete rest.source;
    if (!rest.tags) delete rest.tags;
    slim[id] = rest;
  }
  return JSON.stringify(slim, null, 2);
}

