import { osuApiFetchBeatmapset, osuApiIsConfigured, osuApiIsConnected, scheduleAutoBackup } from "../api/osu-api.js";
import { GM_getValue, GM_setValue } from "../core/gm-shim.js";
import { isReenrichRunning } from "./reenrichment.js";
import { mergeFavoriteRecord } from "./beatmap-extraction.js";
import { getFavorites, setFavorites } from "./storage.js";

// ═══ Background enrichment ═══
export const ENRICH_RATE_LIMIT_MS = 1000;
const ENRICH_QUEUE_KEY = "osu_enrich_queue";
const _enrichmentRequests = new Map();

export function getEnrichQueue() {
  const q = GM_getValue(ENRICH_QUEUE_KEY, []);
  return Array.isArray(q) ? q : [];
}
const setEnrichQueue = (q) => GM_setValue(ENRICH_QUEUE_KEY, q);

export function addToEnrichQueue(id) {
  const q = getEnrichQueue();
  if (!q.includes(id)) { q.push(id); setEnrichQueue(q); }
}

export function addManyToEnrichQueue(ids) {
  if (!Array.isArray(ids) || !ids.length) return;
  const q = getEnrichQueue();
  const known = new Set(q);
  let changed = false;
  for (const id of ids) {
    if (!known.has(id)) { known.add(id); q.push(id); changed = true; }
  }
  if (changed) setEnrichQueue(q);
}

export function removeFromEnrichQueue(id) {
  const q = getEnrichQueue();
  const idx = q.indexOf(id);
  if (idx !== -1) { q.splice(idx, 1); setEnrichQueue(q); }
}

export function enrichBeatmapData(beatmapId) {
  const id = String(beatmapId);
  if (_enrichmentRequests.has(id)) return _enrichmentRequests.get(id);

  const request = Promise.resolve()
    .then(() => {
      if (osuApiIsConnected() && osuApiIsConfigured()) return osuApiFetchBeatmapset(id);
      return fetch("https://osu.ppy.sh/beatmapsets/" + id, { credentials: "include" })
        .then((r) => (r.ok ? r.text() : null))
        .then((html) => {
          if (!html) return null;
          const el = new DOMParser().parseFromString(html, "text/html").getElementById("json-beatmapset");
          if (!el) return null;
          try {
            const raw = JSON.parse(el.textContent);
            const bm = raw.beatmapset || raw;
            return bm && bm.id ? bm : null;
          } catch (_) { return null; }
        });
    })
    .then((bm) => {
      if (!bm) return false;
      const favs = getFavorites();
      const sid = String(bm.id);
      if (!favs[sid]) {
        removeFromEnrichQueue(sid);
        return false;
      }
      favs[sid] = mergeFavoriteRecord(favs[sid], bm);
      setFavorites(favs);
      scheduleAutoBackup();
      removeFromEnrichQueue(sid);
      return true;
    })
    .catch(() => false);

  _enrichmentRequests.set(id, request);
  return request.finally(() => {
    if (_enrichmentRequests.get(id) === request) _enrichmentRequests.delete(id);
  });
}

let _enrichDrainerActive = false;
export function ensureEnrichDrainerRunning() {
  if (_enrichDrainerActive) return;
  _enrichDrainerActive = true;

  function drainNext() {
    if (isReenrichRunning()) return setTimeout(drainNext, ENRICH_RATE_LIMIT_MS);
    const queue = getEnrichQueue().filter((qid) => {
      const fav = getFavorites()[qid];
      return fav && !fav.metadata_enriched;
    });
    if (!queue.length) {
      setEnrichQueue(queue);
      _enrichDrainerActive = false;
      return;
    }
    const id = queue[0];
    enrichBeatmapData(id).then((ok) => {
      if (!ok) {
        const q2 = getEnrichQueue();
        const idx = q2.indexOf(id);
        if (idx !== -1) {
          q2.splice(idx, 1);
          q2.push(id);
          setEnrichQueue(q2);
        }
      }
      setTimeout(drainNext, ENRICH_RATE_LIMIT_MS);
    });
  }
  setTimeout(drainNext, ENRICH_RATE_LIMIT_MS);
}
