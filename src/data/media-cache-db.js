import { GM_getValue } from "../core/gm-shim.js";

// ═══ Media Cache (covers + audio previews in IndexedDB) ═══
export const CACHE_DURATION_KEY = "osu_cache_duration";
export const CACHE_CUSTOM_MINUTES_KEY = "osu_cache_custom_minutes";
export const CACHE_SIZE_KEY = "osu_cache_max_size";
export const CACHE_SIZE_CUSTOM_MB_KEY = "osu_cache_max_size_custom_mb";

const CACHE_DURATIONS_MIN = { "30min": 30, "1h": 60, "6h": 360, "12h": 720, "24h": 1440, "1week": 10080, "1month": 43200 };
const MB = 1024 * 1024;
const CACHE_SIZES_MB = { "100mb": 100, "250mb": 250, "512mb": 512, "1gb": 1024, "2gb": 2048, "5gb": 5120 };

export const cacheDurationMode = () => GM_getValue(CACHE_DURATION_KEY, "24h");
export function cacheCustomMinutes() {
  const n = Number(GM_getValue(CACHE_CUSTOM_MINUTES_KEY, 60));
  return Number.isFinite(n) && n > 0 ? n : 60;
}
function cacheDurationMs() {
  const mode = cacheDurationMode();
  if (mode === "always") return Infinity;
  if (mode === "custom") return cacheCustomMinutes() * 60 * 1000;
  return (CACHE_DURATIONS_MIN[mode] || CACHE_DURATIONS_MIN["24h"]) * 60 * 1000;
}

export const cacheSizeMode = () => GM_getValue(CACHE_SIZE_KEY, "512mb");
export function cacheSizeCustomMb() {
  const n = Number(GM_getValue(CACHE_SIZE_CUSTOM_MB_KEY, 512));
  return Number.isFinite(n) && n > 0 ? n : 512;
}
function cacheMaxBytes() {
  const mode = cacheSizeMode();
  if (mode === "unlimited") return Infinity;
  if (mode === "custom") return cacheSizeCustomMb() * MB;
  return (CACHE_SIZES_MB[mode] || CACHE_SIZES_MB["512mb"]) * MB;
}

export function formatCacheBytes(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < MB) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / MB).toFixed(1) + " MB";
}

const CACHE_DB_NAME = "osu_local_favorites_media_cache";
const CACHE_STORE = "media";
const CHUNK_STORE = "media-chunks";
const CACHE_DB_VERSION = 2;
const CACHE_PRUNE_TARGET = 0.85;
const PARTIAL_MAX_AGE_MS = 24 * 60 * 60 * 1000;
const PRUNE_MIN_INTERVAL_MS = 60 * 1000;

let _cacheDbPromise = null;
const _forgotten = new Set();

function openCacheDb() {
  if (_cacheDbPromise) return _cacheDbPromise;
  _cacheDbPromise = new Promise((resolve) => {
    if (typeof indexedDB === "undefined") return resolve(null);
    try {
      const req = indexedDB.open(CACHE_DB_NAME, CACHE_DB_VERSION);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(CACHE_STORE)) req.result.createObjectStore(CACHE_STORE, { keyPath: "url" });
        if (!req.result.objectStoreNames.contains(CHUNK_STORE)) req.result.createObjectStore(CHUNK_STORE, { keyPath: "key" });
      };
      req.onsuccess = () => {
        resolve(req.result);
        setTimeout(() => { pruneMediaCache().catch(() => {}); }, 10000);
      };
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch (_) { resolve(null); }
  });
  return _cacheDbPromise;
}

function _idbReq(db, storeName, makeReq, fallback, mapResult = (r) => r) {
  return new Promise((resolve) => {
    try {
      const req = makeReq(db.transaction(storeName, "readonly").objectStore(storeName));
      req.onsuccess = () => resolve(mapResult(req.result));
      req.onerror = () => resolve(fallback);
    } catch (_) { resolve(fallback); }
  });
}

function _idbTx(db, stores, work) {
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(stores, "readwrite");
      work(tx);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
      tx.onabort = () => resolve(false);
    } catch (_) { resolve(false); }
  });
}

const cacheGet = (url) => openCacheDb().then((db) => (db ? _idbReq(db, CACHE_STORE, (s) => s.get(url), null, (r) => r || null) : null));
const _getAllRows = (db, store) => _idbReq(db, store, (s) => s.getAll(), [], (r) => r || []);
const _putEntry = (db, url, blob) => _idbTx(db, CACHE_STORE, (tx) => tx.objectStore(CACHE_STORE).put({ url, blob, cachedAt: Date.now() }));
const _deleteKeys = (db, store, keys) =>
  keys.length ? _idbTx(db, store, (tx) => { const s = tx.objectStore(store); keys.forEach((k) => s.delete(k)); }) : Promise.resolve(true);

export function cachePut(url, blob) {
  return openCacheDb().then((db) => {
    if (!db || !blob) return false;
    _forgotten.delete(url);
    return _putEntry(db, url, blob).then((ok) =>
      ok ? true : _makeRoom(db, blob.size).then((freed) => (freed ? _putEntry(db, url, blob) : false)),
    );
  });
}

export function cacheClearAll() {
  _blobUrlCache.forEach((objUrl) => URL.revokeObjectURL(objUrl));
  _blobUrlCache.clear();
  return openCacheDb().then((db) => {
    if (!db) return;
    return _idbTx(db, [CACHE_STORE, CHUNK_STORE], (tx) => {
      tx.objectStore(CACHE_STORE).clear();
      tx.objectStore(CHUNK_STORE).clear();
    });
  });
}

function _pickEvictions(rows, bytesToFree) {
  const picked = [];
  let freed = 0;
  rows
    .filter((r) => r && r.blob && !_blobUrlCache.has(r.url))
    .sort((a, b) => (a.cachedAt || 0) - (b.cachedAt || 0))
    .some((r) => {
      picked.push(r.url);
      freed += r.blob.size;
      return freed >= bytesToFree;
    });
  return { picked, freed };
}

function _makeRoom(db, bytes) {
  return _getAllRows(db, CACHE_STORE).then((rows) => {
    const { picked, freed } = _pickEvictions(rows, Math.max(bytes || 0, 1));
    picked.forEach((u) => _memBlobs.delete(u));
    return _deleteKeys(db, CACHE_STORE, picked).then((ok) => (ok ? freed : 0));
  });
}

let _lastPruneAt = 0;
let _pruneRunning = null;
export function pruneMediaCache(force) {
  if (_pruneRunning) return _pruneRunning;
  if (!force && Date.now() - _lastPruneAt < PRUNE_MIN_INTERVAL_MS) return Promise.resolve();
  _lastPruneAt = Date.now();
  _pruneRunning = openCacheDb()
    .then((db) => {
      if (!db) return;
      return Promise.all([_getAllRows(db, CACHE_STORE), _getAllRows(db, CHUNK_STORE)]).then(([rows, chunkRows]) => {
        const now = Date.now();
        const ttl = cacheDurationMode() === "never" ? Infinity : cacheDurationMs();
        const expired = rows.filter((r) => ttl !== Infinity && now - (r.cachedAt || 0) >= ttl && !_blobUrlCache.has(r.url));
        const expiredSet = new Set(expired.map((r) => r.url));
        expired.forEach((r) => _memBlobs.delete(r.url));

        const complete = new Set(rows.map((r) => r.url));
        const byUrl = new Map();
        chunkRows.forEach((r) => {
          const g = byUrl.get(r.url) || { newest: 0, bytes: 0 };
          g.newest = Math.max(g.newest, r.savedAt || 0);
          g.bytes += r.blob ? r.blob.size : 0;
          byUrl.set(r.url, g);
        });
        const dropChunkUrls = new Set();
        let partialKept = 0;
        byUrl.forEach((g, url) => {
          if ((now - g.newest >= PARTIAL_MAX_AGE_MS || complete.has(url)) && !_activeStreamWrites.has(url)) dropChunkUrls.add(url);
          else partialKept += g.bytes;
        });

        const remaining = rows.filter((r) => !expiredSet.has(r.url));
        const total = remaining.reduce((n, r) => n + (r.blob ? r.blob.size : 0), 0) + partialKept;
        const maxBytes = cacheMaxBytes();
        let evicted = [];
        if (maxBytes !== Infinity && total > maxBytes) {
          evicted = _pickEvictions(remaining, total - maxBytes * CACHE_PRUNE_TARGET).picked;
          evicted.forEach((u) => _memBlobs.delete(u));
        }

        const dropEntries = expired.map((r) => r.url).concat(evicted);
        const chunkKeys = chunkRows.filter((r) => dropChunkUrls.has(r.url)).map((r) => r.key);
        return _deleteKeys(db, CACHE_STORE, dropEntries).then(() => _deleteKeys(db, CHUNK_STORE, chunkKeys));
      });
    })
    .catch(() => {})
    .then(() => { _pruneRunning = null; });
  return _pruneRunning;
}

export function cacheStats() {
  return openCacheDb().then((db) => {
    if (!db) return { count: 0, bytes: 0, partialBytes: 0 };
    return new Promise((resolve) => {
      try {
        const tx = db.transaction([CACHE_STORE, CHUNK_STORE], "readonly");
        const mediaReq = tx.objectStore(CACHE_STORE).getAll();
        const chunkReq = tx.objectStore(CHUNK_STORE).getAll();
        tx.oncomplete = () => {
          const rows = mediaReq.result || [];
          const chunks = chunkReq.result || [];
          const sumSize = (arr) => arr.reduce((s, r) => s + (r.blob ? r.blob.size : 0), 0);
          const partialBytes = sumSize(chunks);
          resolve({ count: rows.length, bytes: sumSize(rows) + partialBytes, partialBytes });
        };
        tx.onerror = () => resolve({ count: 0, bytes: 0, partialBytes: 0 });
      } catch (_) { resolve({ count: 0, bytes: 0, partialBytes: 0 }); }
    });
  });
}

export function gmFetchBlob(url) {
  if (typeof GM_xmlhttpRequest === "function") {
    return new Promise((resolve) => {
      try {
        GM_xmlhttpRequest({
          method: "GET",
          url,
          responseType: "blob",
          timeout: 20000,
          onload: (r) => resolve(r.status >= 200 && r.status < 300 && r.response ? r.response : null),
          onerror: () => resolve(null),
          ontimeout: () => resolve(null),
        });
      } catch (_) { resolve(null); }
    });
  }
  return fetch(url).then((r) => (r.ok ? r.blob() : null)).catch(() => null);
}

export const _blobUrlCache = new Map();
const BLOB_URL_CACHE_MAX = 300;

function _blobUrlCachePut(url, objUrl) {
  const old = _blobUrlCache.get(url);
  if (old !== undefined) URL.revokeObjectURL(old);
  _blobUrlCache.delete(url);
  _blobUrlCache.set(url, objUrl);
  while (_blobUrlCache.size > BLOB_URL_CACHE_MAX) {
    const lruKey = _blobUrlCache.keys().next().value;
    const lruUrl = _blobUrlCache.get(lruKey);
    _blobUrlCache.delete(lruKey);
    if (lruUrl) URL.revokeObjectURL(lruUrl);
  }
}

export function getOrCreateBlobUrl(url, blob) {
  let objUrl = _blobUrlCache.get(url);
  if (!objUrl) {
    objUrl = URL.createObjectURL(blob);
    _blobUrlCachePut(url, objUrl);
  }
  return objUrl;
}

function isFreshEntry(entry) {
  if (!entry || !entry.blob) return false;
  const ttl = cacheDurationMs();
  return ttl === Infinity || Date.now() - entry.cachedAt < ttl;
}

const MEM_BLOB_LIMIT = 3;
const _memBlobs = new Map();

function _rememberCachedBlob(url, blob, cachedAt) {
  if (!url || !blob || _forgotten.has(url)) return;
  _memBlobs.delete(url);
  _memBlobs.set(url, { blob, cachedAt: cachedAt || Date.now() });
  while (_memBlobs.size > MEM_BLOB_LIMIT) _memBlobs.delete(_memBlobs.keys().next().value);
}

export function getKnownCachedBlob(url) {
  const rec = _memBlobs.get(url);
  if (!rec) return null;
  if (cacheDurationMode() === "never" || !isFreshEntry(rec)) {
    _memBlobs.delete(url);
    return null;
  }
  _memBlobs.delete(url);
  _memBlobs.set(url, rec);
  return rec.blob;
}

export function hasFreshCachedCopy(url) {
  if (!url || cacheDurationMode() === "never") return Promise.resolve(false);
  return cacheGet(url).then((entry) => {
    if (!isFreshEntry(entry)) return false;
    _rememberCachedBlob(url, entry.blob, entry.cachedAt);
    return true;
  });
}

const BG_FETCH_CONCURRENCY = 4;
const _bgFetches = new Map();
const _bgWaiting = [];
let _bgActive = 0;

function _backgroundCacheFetch(url) {
  if (_bgFetches.has(url)) return _bgFetches.get(url);
  const promise = new Promise((resolve) => {
    const run = () => {
      _bgActive++;
      gmFetchBlob(url)
        .then((blob) => (blob ? cachePut(url, blob) : false))
        .catch(() => false)
        .then((stored) => {
          _bgActive--;
          _bgFetches.delete(url);
          const next = _bgWaiting.shift();
          if (next) next();
          resolve(stored);
        });
    };
    if (_bgActive < BG_FETCH_CONCURRENCY) run();
    else _bgWaiting.push(run);
  });
  _bgFetches.set(url, promise);
  return promise;
}

export function resolveCachedMediaUrl(url) {
  if (!url || cacheDurationMode() === "never") return Promise.resolve(url);
  return cacheGet(url).then((entry) => {
    if (isFreshEntry(entry)) return getOrCreateBlobUrl(url, entry.blob);
    _backgroundCacheFetch(url).then((stored) => {
      if (!stored) return;
      const stale = _blobUrlCache.get(url);
      if (stale) {
        _blobUrlCache.delete(url);
        URL.revokeObjectURL(stale);
      }
    });
    return url;
  });
}

export function peekCachedBlob(url) {
  if (!url || cacheDurationMode() === "never") return Promise.resolve(null);
  return cacheGet(url).then((entry) => {
    if (!isFreshEntry(entry)) return null;
    _rememberCachedBlob(url, entry.blob, entry.cachedAt);
    return entry.blob;
  });
}

const CACHE_LOOKUP_TIMEOUT_MS = 1500;
const _hydrating = new Map();

function _prewarmLookup(url) {
  if (_hydrating.has(url)) return _hydrating.get(url);
  const promise = peekCachedBlob(url)
    .catch(() => null)
    .then((blob) => { _hydrating.delete(url); return blob; });
  _hydrating.set(url, promise);
  return promise;
}

export function prewarmCachedPreview(url) {
  if (!url || cacheDurationMode() === "never" || _memBlobs.has(url) || _forgotten.has(url)) return;
  _prewarmLookup(url).catch(() => {});
}

export function lookupCachedBlob(url, timeoutMs = CACHE_LOOKUP_TIMEOUT_MS) {
  if (!url || cacheDurationMode() === "never") return Promise.resolve(null);
  const known = getKnownCachedBlob(url);
  if (known) return Promise.resolve(known);
  if (_forgotten.has(url)) return Promise.resolve(null);

  const lookup = _prewarmLookup(url);
  if (!(timeoutMs > 0)) return lookup;
  return new Promise((resolve) => {
    let settled = false;
    const finish = (blob) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(blob || null);
    };
    const timer = setTimeout(() => finish(null), timeoutMs);
    lookup.then(finish, () => finish(null));
  });
}

export function forgetCachedMedia(url) {
  if (!url) return Promise.resolve();
  _memBlobs.delete(url);
  _forgotten.add(url);
  const objUrl = _blobUrlCache.get(url);
  if (objUrl) {
    URL.revokeObjectURL(objUrl);
    _blobUrlCache.delete(url);
  }
  return openCacheDb().then((db) => (db ? _deleteEntry(db, url).then(() => _deleteChunks(db, url)) : undefined));
}

// ── Progressive streaming cache writes ──
const CHUNK_FLUSH_BYTES = MB;
const _activeStreamWrites = new Map();
const _chunkKey = (url, index) => url + "\u0000" + String(index).padStart(6, "0");
const _chunkRange = (url) => IDBKeyRange.bound(url + "\u0000", url + "\u0000\uFFFF");

function _readChunks(db, url) {
  return _idbReq(db, CHUNK_STORE, (s) => s.getAll(_chunkRange(url)), { chunks: [], bytes: 0, etag: "", contentType: "" }, (res) => {
    const rows = (res || []).slice().sort((a, b) => a.index - b.index);
    return {
      chunks: rows,
      bytes: rows.reduce((n, r) => n + (r.blob ? r.blob.size : 0), 0),
      etag: (rows[0] && rows[0].etag) || "",
      contentType: (rows[0] && rows[0].contentType) || "",
    };
  });
}

const _writeChunkRows = (db, rows) => _idbTx(db, CHUNK_STORE, (tx) => { const s = tx.objectStore(CHUNK_STORE); rows.forEach((r) => s.put(r)); });
const _deleteChunks = (db, url) => _idbTx(db, CHUNK_STORE, (tx) => tx.objectStore(CHUNK_STORE).delete(_chunkRange(url)));
const _deleteEntry = (db, url) => _idbTx(db, CACHE_STORE, (tx) => tx.objectStore(CACHE_STORE).delete(url));

function _wholeFileFallback(db, url) {
  return gmFetchBlob(url).then((blob) => {
    if (!blob) return false;
    return cachePut(url, blob).then((stored) => {
      if (!stored) return false;
      return _deleteChunks(db, url).then(() => {
        _rememberCachedBlob(url, blob);
        pruneMediaCache();
        return true;
      });
    });
  });
}

async function _streamViaFetch(db, url, partial, isStillWanted, state) {
  let wroteAnything = false;
  try {
    if (partial.bytes > 0 && !partial.etag) {
      await _deleteChunks(db, url);
      partial = { chunks: [], bytes: 0, etag: "", contentType: "" };
    }
    const headers = partial.bytes > 0 ? { Range: "bytes=" + partial.bytes + "-", "If-Range": partial.etag } : {};
    const controller = new AbortController();
    state.controller = controller;
    const response = await fetch(url, { headers, signal: controller.signal });
    if (!response.ok || !response.body || typeof response.body.getReader !== "function") return null;

    const restarting = partial.bytes > 0 && response.status !== 206;
    if (restarting) await _deleteChunks(db, url);

    const contentType = response.headers.get("content-type") || partial.contentType || "audio/mpeg";
    const etag = response.headers.get("etag") || partial.etag || "";
    let nextIndex = restarting ? 0 : (partial.chunks.length ? partial.chunks[partial.chunks.length - 1].index + 1 : 0);

    const reader = response.body.getReader();
    let pending = [], pendingBytes = 0, received = 0, writeFailed = false;
    const flushPending = async () => {
      if (!pending.length || writeFailed) return;
      const pieces = pending, size = pendingBytes;
      pending = [];
      pendingBytes = 0;
      const index = nextIndex++;
      const row = { key: _chunkKey(url, index), url, index, blob: new Blob(pieces, { type: contentType }), contentType, etag, savedAt: Date.now() };
      let ok = await _writeChunkRows(db, [row]);
      if (!ok && (await _makeRoom(db, size))) ok = await _writeChunkRows(db, [row]);
      if (!ok) { writeFailed = true; return; }
      wroteAnything = true;
    };

    for (;;) {
      if (state.cancelled || !isStillWanted() || writeFailed) {
        controller.abort();
        await flushPending();
        return false;
      }
      const { value, done } = await reader.read();
      if (done) break;
      if (!value || !value.byteLength) continue;
      pending.push(value);
      pendingBytes += value.byteLength;
      received += value.byteLength;
      if (pendingBytes >= CHUNK_FLUSH_BYTES) await flushPending();
    }
    await flushPending();
    if (writeFailed) return false;

    const declared = Number(response.headers.get("content-length"));
    if (declared > 0 && !response.headers.get("content-encoding") && received !== declared) return false;

    const total = await _readChunks(db, url);
    if (!total.chunks.length) return false;
    const blob = new Blob(total.chunks.map((r) => r.blob), { type: total.contentType || contentType });
    if (!(await cachePut(url, blob))) return false;
    await _deleteChunks(db, url);
    _rememberCachedBlob(url, blob);
    pruneMediaCache();
    return true;
  } catch (_) {
    if (state.cancelled) return false;
    return wroteAnything ? false : null;
  }
}

async function _runStreamingWrite(url, isStillWanted, state) {
  const db = await openCacheDb();
  if (!db) return false;
  const entry = await cacheGet(url);
  if (isFreshEntry(entry)) {
    await _deleteChunks(db, url);
    return true;
  }
  if (entry) await _deleteEntry(db, url);
  const partial = await _readChunks(db, url);
  if (state.cancelled || !isStillWanted()) return false;
  if (typeof fetch === "function" && typeof AbortController === "function") {
    const viaFetch = await _streamViaFetch(db, url, partial, isStillWanted, state);
    if (viaFetch !== null) return viaFetch;
  }
  return _wholeFileFallback(db, url);
}

export function startStreamingCacheWrite(url, opts = {}) {
  if (!url || cacheDurationMode() === "never") return Promise.resolve(false);
  const existing = _activeStreamWrites.get(url);
  if (existing) return existing.promise;

  const isStillWanted = typeof opts.isStillWanted === "function" ? opts.isStillWanted : () => true;
  const state = { cancelled: false, controller: null };
  const promise = _runStreamingWrite(url, isStillWanted, state)
    .catch(() => false)
    .then((ok) => { _activeStreamWrites.delete(url); return ok; });

  _activeStreamWrites.set(url, {
    promise,
    cancel: () => {
      state.cancelled = true;
      if (state.controller) try { state.controller.abort(); } catch (_) {}
    },
  });
  return promise;
}
