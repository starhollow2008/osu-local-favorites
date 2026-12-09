import { GM_getValue, GM_setValue } from "../core/gm-shim.js";
import { isValidBeatmapsetId, MAX_FAVORITE_IMPORT_BYTES } from "./favorite-schema.js";

// ═══ Collections (playlists) ═══
// User-defined groupings of favorites, entirely separate from osu!'s own
// collections. Stored as { [collectionId]: { name, created, ids: [beatmapId,...] } }.
export const COLLECTIONS_KEY = "osu_fav_collections";
export const COLLECTION_LIMITS = Object.freeze({
  importCount: 5000,
  mapsPerCollection: 50000,
  totalMapIds: 100000,
  nameLength: 100,
  idLength: 128,
});

export function createCollectionRecord(name, ids = [], created) {
  const cleanIds = [...new Set((Array.isArray(ids) ? ids : []).map(String).filter(isValidBeatmapsetId))]
    .slice(0, COLLECTION_LIMITS.mapsPerCollection);
  const timestamp = typeof created === "string" && created.length <= 64 && Number.isFinite(Date.parse(created))
    ? created
    : new Date().toISOString();
  return {
    name: (typeof name === "string" ? name : "").trim().slice(0, COLLECTION_LIMITS.nameLength) || "Untitled",
    created: timestamp,
    ids: cleanIds,
  };
}

export function parseImportedCollections(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Expected a collections JSON object");
  }
  let collectionCount = 0;
  for (const sourceId in data) {
    if (Object.prototype.hasOwnProperty.call(data, sourceId) && ++collectionCount > COLLECTION_LIMITS.importCount) {
      throw new Error(`Collections backup contains too many collections (maximum ${COLLECTION_LIMITS.importCount})`);
    }
  }
  let serialized;
  try {
    serialized = JSON.stringify(data);
  } catch (_) {
    throw new Error("Collections backup cannot be serialized");
  }
  if (new Blob([serialized]).size > MAX_FAVORITE_IMPORT_BYTES) {
    throw new Error("Collections backup is too large (maximum 10 MB)");
  }

  const imported = [];
  let totalMapIds = 0;
  for (const sourceId in data) {
    if (!Object.prototype.hasOwnProperty.call(data, sourceId)) continue;
    const source = data[sourceId];
    if (!source || typeof source !== "object" || Array.isArray(source)) continue;
    const rawIds = Array.isArray(source.ids) ? source.ids : [];
    if (rawIds.length > COLLECTION_LIMITS.mapsPerCollection) {
      throw new Error(`Collection ${sourceId} contains too many beatmaps`);
    }
    totalMapIds += rawIds.length;
    if (totalMapIds > COLLECTION_LIMITS.totalMapIds) {
      throw new Error("Collections backup contains too many beatmap references");
    }
    const id = sourceId.length <= COLLECTION_LIMITS.idLength && /^[a-zA-Z0-9_-]+$/.test(sourceId) &&
      !["__proto__", "constructor", "prototype"].includes(sourceId)
      ? sourceId
      : "";
    imported.push({
      id,
      record: createCollectionRecord(source.name, rawIds, source.created),
    });
  }
  return imported;
}

// In-memory write-through cache, mirroring the favorites store above.
// Every card row's "+ Playlist" badge calls collectionsContainingMap() 2-3
// times during buildCard, and each of those used to deserialize the whole
// collections store out of GM storage - 1000+ reads for a single 500-card
// render. All writers go through setCollections(), so caching is coherent;
// cross-tab invalidation matches the favorites cache (storage event below +
// GM_addValueChangeListener in init()).
let _colsCache = null;
export function getCollections() {
  if (_colsCache === null) _colsCache = GM_getValue(COLLECTIONS_KEY, {});
  return _colsCache;
}

export function setCollections(cols) {
  _colsCache = cols;
  GM_setValue(COLLECTIONS_KEY, cols);
}

// See invalidateFavoritesCache() in data/storage.js for why this is a
// function rather than an exported mutable binding.
export function invalidateCollectionsCache() {
  _colsCache = null;
}

export function createCollection(name) {
  const cols = getCollections();
  let id;
  do {
    id = "col_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  } while (cols[id]);
  cols[id] = createCollectionRecord(name);
  setCollections(cols);
  return id;
}

export function deleteCollection(id) {
  const cols = getCollections();
  delete cols[id];
  setCollections(cols);
}

// Adds/removes a beatmap from a collection; returns the new membership state.
export function toggleMapInCollection(collectionId, mapId) {
  const cols = getCollections();
  const col = cols[collectionId];
  if (!col) return false;
  if (!Array.isArray(col.ids)) col.ids = [];
  const idx = col.ids.indexOf(mapId);
  let nowIn;
  if (idx === -1) {
    col.ids.push(mapId);
    nowIn = true;
  } else {
    col.ids.splice(idx, 1);
    nowIn = false;
  }
  setCollections(cols);
  return nowIn;
}

export function collectionsContainingMap(mapId) {
  const cols = getCollections();
  return Object.entries(cols)
    .filter(([, c]) => c && Array.isArray(c.ids) && c.ids.includes(mapId))
    .map(([id]) => id);
}

// Per-render membership index: one pass over every collection's id list,
// producing mapId -> count. buildCard() needs only the count for the
// "+ Playlist" badge, and the direct scan (collectionsContainingMap) is
// O(collections x ids) per card - quadratic across a 1000-card render and
// re-paid on every filter/sort/enrichment-triggered rebuild. Callers should
// build this once per renderList() and pass it down instead.
export function buildCollectionCountIndex() {
  const cols = getCollections();
  const counts = new Map();
  for (const col of Object.values(cols)) {
    if (!col || !Array.isArray(col.ids)) continue;
    for (const mapId of col.ids) counts.set(mapId, (counts.get(mapId) || 0) + 1);
  }
  return counts;
}

