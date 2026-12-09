"use strict";

const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const ROOT = path.join(__dirname, "..");
const gmValues = new Map();
globalThis.GM_getValue = (key, fallback) => gmValues.has(key) ? gmValues.get(key) : fallback;
globalThis.GM_setValue = (key, value) => gmValues.set(key, value);
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
globalThis.window = { addEventListener() {}, removeEventListener() {} };

async function main() {
  const schemaUrl = pathToFileURL(path.join(ROOT, "src", "data", "favorite-schema.js"));
  const storageUrl = pathToFileURL(path.join(ROOT, "src", "data", "storage.js"));
  const extractionUrl = pathToFileURL(path.join(ROOT, "src", "data", "beatmap-extraction.js"));
  const schema = await import(schemaUrl.href);
  const storage = await import(storageUrl.href);
  const extraction = await import(extractionUrl.href);

  const created = schema.createFavoriteRecord({ id: "42", title: "Map", duration_sec: null, audio_cached: true, unknown: "drop" });
  assert.equal(created.id, "42");
  assert.equal(created.title, "Map");
  assert.equal(created.duration_sec, null);
  assert.equal(created.audio_cached, true);
  assert.equal(Object.hasOwn(created, "unknown"), false, "factory enforces the declared schema");

  const imported = storage.parseImportedFavorites(JSON.parse(
    '{"42":{"title":"Map","url":"javascript:alert(1)","preview":"javascript:bad()","extra":"drop",' +
    '"covers":{"card":"https://evil.example/cover.jpg","list":"https://assets.ppy.sh/beatmaps/42/covers/list.jpg"},' +
    '"duration_sec":123.5,"audio_cached":true}}',
  ));
  assert.equal(imported["42"].id, "42");
  assert.equal(imported["42"].url, "https://osu.ppy.sh/beatmapsets/42");
  assert.equal(imported["42"].preview, "https://b.ppy.sh/preview/42.mp3");
  assert.equal(imported["42"].covers.card, undefined, "untrusted cover hosts are discarded");
  assert.equal(imported["42"].covers.list, "https://assets.ppy.sh/beatmaps/42/covers/list.jpg");
  assert.equal(imported["42"].duration_sec, 123.5);
  assert.equal(imported["42"].audio_cached, true);
  assert.equal(imported["42"].extra, undefined);

  const existing = extraction.normalizeBeatmapset({
    id: 42, artist: "Artist", artist_unicode: "藝術家", title: "Title", title_unicode: "標題",
    is_artist_featured: true, nsfw: true, covers: { card: "https://assets.ppy.sh/old.jpg" },
  }, false);
  existing.duration_sec = 91.5;
  existing.audio_cached = true;
  existing.unrecognized_field = "discard";
  const merged = extraction.mergeFavoriteRecord(existing, {
    id: 42, artist: "Updated Artist", favourite_count: 0, is_artist_featured: false,
  });
  assert.equal(merged.artist, "Updated Artist");
  assert.equal(merged.artist_unicode, "藝術家", "missing unicode fields retain their existing value");
  assert.equal(merged.title_unicode, "標題");
  assert.equal(merged.favourite_count, 0, "an explicit zero is retained");
  assert.equal(merged.is_artist_featured, false, "an explicit false clears stale metadata");
  assert.equal(merged.nsfw, true, "an omitted boolean retains its existing value");
  assert.deepEqual(merged.covers, existing.covers, "empty API covers retain existing artwork");
  assert.equal(merged.duration_sec, 91.5);
  assert.equal(merged.audio_cached, true);
  assert.equal(merged.unrecognized_field, undefined, "merged records are rebuilt through the canonical schema");

  assert.throws(
    () => storage.parseImportedFavorites({ "1": { extra: "x".repeat(schema.MAX_FAVORITE_IMPORT_BYTES + 1) } }),
    /too large/,
  );
  assert.throws(
    () => storage.parseImportedFavorites({ "1": { title: "x".repeat(schema.FAVORITE_RECORD_LIMITS.fieldLength + 1) } }),
    /oversized title/,
  );

  console.log("Favorite schema contract holds: canonical defaults, safe imports, bounded payloads and lossless metadata merges.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
