"use strict";

const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const ROOT = path.join(__dirname, "..");
const gmValues = new Map();
globalThis.GM_getValue = (key, fallback) => gmValues.has(key) ? gmValues.get(key) : fallback;
globalThis.GM_setValue = (key, value) => gmValues.set(key, value);

async function main() {
  const moduleUrl = pathToFileURL(path.join(ROOT, "src", "data", "collections.js"));
  const collections = await import(moduleUrl.href);

  const record = collections.createCollectionRecord("  " + "x".repeat(150), [42, "43", "bad-id", "42"], "invalid date");
  assert.equal(record.name.length, collections.COLLECTION_LIMITS.nameLength);
  assert.deepEqual(record.ids, ["42", "43"]);
  assert.ok(Number.isFinite(Date.parse(record.created)));

  const imported = collections.parseImportedCollections(JSON.parse(
    '{"valid_1":{"name":"Training","created":"2026-01-02T03:04:05.000Z","ids":[42,"43","invalid",42]},' +
    '"__proto__":{"name":"Unsafe key","ids":["99"]},' +
    '"constructor":{"name":"Unsafe key 2","ids":["100"]}}',
  ));
  assert.equal(imported.length, 3);
  assert.equal(imported[0].id, "valid_1");
  assert.deepEqual(imported[0].record.ids, ["42", "43"]);
  assert.equal(imported[1].id, "", "prototype keys are never reused as collection IDs");
  assert.equal(imported[2].id, "");

  const oversized = { one: { name: "Huge", ids: new Array(collections.COLLECTION_LIMITS.mapsPerCollection + 1).fill("1") } };
  assert.throws(() => collections.parseImportedCollections(oversized), /too many beatmaps/);
  assert.deepEqual(
    collections.parseImportedCollections({ one: { name: "Huge", ids: ["1".repeat(21)] } })[0].record.ids,
    [],
    "oversized and nonnumeric beatmap IDs are dropped",
  );

  gmValues.set(collections.COLLECTIONS_KEY, { invalid: null, valid: { name: "Set", ids: ["42"] } });
  assert.deepEqual(collections.collectionsContainingMap("42"), ["valid"]);
  assert.equal(collections.buildCollectionCountIndex().get("42"), 1);

  console.log("Collection schema contract holds: bounded imports, numeric beatmap IDs, safe collection keys and canonical records.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
