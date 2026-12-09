"use strict";
const { pathToFileURL } = require("url");
const path = require("path");

let failures = 0;
function check(name, ok) {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
  if (!ok) failures++;
}

async function main() {
  const { nextQueueIndex } = await import(pathToFileURL(path.join(__dirname, "..", "src", "data", "shuffle-navigation.js")).href);
  const entries = [["a", {}], ["b", {}], ["c", {}], ["d", {}]];
  const history = { previousId: null };
  const deterministicRandom = () => 0.5;

  const shuffledNext = nextQueueIndex(entries, "a", 1, true, history, deterministicRandom);
  check("shuffle Next selects a different track", shuffledNext !== 0);
  check("shuffle Next records the current track as the -1 buffer", history.previousId === "a");
  const shuffledPrevious = nextQueueIndex(entries, entries[shuffledNext][0], -1, true, history, deterministicRandom);
  check("shuffle Previous returns to the recorded track", entries[shuffledPrevious][0] === "a");
  check("using Previous consumes the one-track buffer", history.previousId === null);
  const fallbackPrevious = nextQueueIndex(entries, "a", -1, true, history, deterministicRandom);
  check("Previous without history uses list order, not a random pick", fallbackPrevious === 3);
  nextQueueIndex(entries, "a", 1, true, history, deterministicRandom);
  nextQueueIndex(entries, "b", 1, false, history, deterministicRandom);
  check("disabling shuffle clears stale previous history", history.previousId === null);
  check("empty queues return no selection", nextQueueIndex([], null, 1, true, history) === -1);

  if (failures) process.exit(1);
}

main().catch((error) => { console.error(error); process.exit(1); });
