// Canonical shape shared by beatmap extraction and untrusted import handling.
// Keep new persisted favorite fields here so every creation and import path
// agrees on the same field names and primitive types.
export const FAVORITE_RECORD_SCHEMA = Object.freeze({
  identity: Object.freeze(["id", "url", "preview"]),
  strings: Object.freeze([
    "title", "title_unicode", "artist", "artist_unicode", "creator",
    "user_id", "status", "source", "tags", "genre", "language",
    "favourited_at",
  ]),
  numbers: Object.freeze(["favourite_count", "play_count", "bpm"]),
  nullableNumbers: Object.freeze(["duration_sec"]),
  booleans: Object.freeze(["is_artist_featured", "nsfw", "metadata_enriched", "audio_cached"]),
  nullableBooleans: Object.freeze(["is_artist_featured"]),
});

export const FAVORITE_RECORD_DEFAULTS = Object.freeze({
  artist: "",
  artist_unicode: "",
  title: "",
  title_unicode: "",
  creator: "",
  user_id: "",
  covers: Object.freeze({}),
  status: "",
  favourite_count: 0,
  play_count: 0,
  bpm: 0,
  source: "",
  tags: "",
  genre: "",
  language: "",
  id: "",
  url: "",
  preview: "",
  favourited_at: "",
  is_artist_featured: false,
  nsfw: false,
  metadata_enriched: false,
});

export function isValidBeatmapsetId(id) {
  return typeof id === "string" && id.length > 0 && id.length <= FAVORITE_RECORD_LIMITS.idLength && /^\d+$/.test(id);
}

export const MAX_FAVORITE_IMPORT_BYTES = 10 * 1024 * 1024;
export const FAVORITE_RECORD_LIMITS = Object.freeze({
  importRecords: 50000,
  fieldLength: 10000,
  covers: 12,
  coverKeyLength: 64,
  coverUrlLength: 2048,
  idLength: 20,
});

export function createFavoriteRecord(fields = {}) {
  const record = { ...FAVORITE_RECORD_DEFAULTS, covers: {} };
  for (const key of [...FAVORITE_RECORD_SCHEMA.identity, ...FAVORITE_RECORD_SCHEMA.strings]) {
    if (typeof fields[key] === "string") record[key] = fields[key];
  }
  for (const key of FAVORITE_RECORD_SCHEMA.numbers) {
    if (typeof fields[key] === "number" && Number.isFinite(fields[key])) record[key] = fields[key];
  }
  for (const key of FAVORITE_RECORD_SCHEMA.nullableNumbers) {
    if (fields[key] === null || (typeof fields[key] === "number" && Number.isFinite(fields[key]))) record[key] = fields[key];
  }
  for (const key of FAVORITE_RECORD_SCHEMA.booleans) {
    if (typeof fields[key] === "boolean") record[key] = fields[key];
  }
  for (const key of FAVORITE_RECORD_SCHEMA.nullableBooleans) {
    if (fields[key] === null) record[key] = null;
  }
  if (fields.covers && typeof fields.covers === "object" && !Array.isArray(fields.covers)) {
    record.covers = fields.covers;
  }
  return record;
}

export function assertFavoriteImportSize(data) {
  let count = 0;
  for (const id in data) {
    if (!Object.prototype.hasOwnProperty.call(data, id)) continue;
    if (++count > FAVORITE_RECORD_LIMITS.importRecords) {
      throw new Error(`Backup contains too many entries (maximum ${FAVORITE_RECORD_LIMITS.importRecords})`);
    }
    const favorite = data[id];
    if (!favorite || typeof favorite !== "object" || Array.isArray(favorite)) continue;
    for (const key of FAVORITE_RECORD_SCHEMA.strings) {
      if (typeof favorite[key] === "string" && favorite[key].length > FAVORITE_RECORD_LIMITS.fieldLength) {
        throw new Error(`Favorite ${id} has an oversized ${key} field`);
      }
    }
    if (favorite.covers && typeof favorite.covers === "object" && !Array.isArray(favorite.covers)) {
      let coverCount = 0;
      for (const key in favorite.covers) {
        if (!Object.prototype.hasOwnProperty.call(favorite.covers, key)) continue;
        if (++coverCount > FAVORITE_RECORD_LIMITS.covers || key.length > FAVORITE_RECORD_LIMITS.coverKeyLength) {
          throw new Error(`Favorite ${id} has too many or oversized cover entries`);
        }
      }
    }
  }
  let serialized;
  try {
    serialized = JSON.stringify(data);
  } catch (_) {
    throw new Error("Backup data cannot be serialized");
  }
  if (new Blob([serialized]).size > MAX_FAVORITE_IMPORT_BYTES) {
    throw new Error("Backup is too large (maximum 10 MB)");
  }
}
