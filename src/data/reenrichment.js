import { scheduleAutoBackup } from "../api/osu-api.js";
import { showOsuFavToast } from "../core/toast.js";
import { ENRICH_RATE_LIMIT_MS, enrichBeatmapData } from "./enrichment.js";
import { getFavorites } from "./storage.js";

// ═══ Global re-enrichment (Settings → Library Maintenance) ═══
let _manualEnrichmentRunning = false;
let _reenrichCancelFlag = false;
let _reenrichDone = 0;
let _reenrichTotal = 0;
let _reenrichFailed = 0;

export function isReenrichRunning() {
  return _manualEnrichmentRunning;
}

export function updateReenrichmentUI(finished, cancelled) {
  const btn = document.getElementById("osu-fav-reenrich-btn");
  const progressWrap = document.getElementById("osu-fav-reenrich-progress");
  const bar = document.getElementById("osu-fav-reenrich-bar");
  const text = document.getElementById("osu-fav-reenrich-text");
  const pct = _reenrichTotal ? Math.round((_reenrichDone / _reenrichTotal) * 100) : 0;

  if (progressWrap) progressWrap.style.display = _manualEnrichmentRunning || finished || cancelled ? "block" : "none";
  if (bar) bar.style.width = pct + "%";
  if (text) {
    if (cancelled) text.textContent = `Cancelled at ${pct}% (${_reenrichDone}/${_reenrichTotal}), ${_reenrichFailed} failed`;
    else if (finished) text.textContent = `Done - refreshed ${_reenrichDone - _reenrichFailed}, ${_reenrichFailed} failed`;
    else text.textContent = `${pct}% (${_reenrichDone}/${_reenrichTotal})${_reenrichFailed ? `, ${_reenrichFailed} failed` : ""}`;
  }
  if (btn) {
    btn.disabled = false;
    btn.textContent = _manualEnrichmentRunning ? "Cancel re-enrichment" : `Re-enrich all maps (${Object.keys(getFavorites()).length})`;
  }
}

export function runGlobalReenrichment() {
  if (_manualEnrichmentRunning) return;
  const ids = Object.keys(getFavorites());
  if (!ids.length) return showOsuFavToast("No favorites to re-enrich");
  _manualEnrichmentRunning = true;
  _reenrichCancelFlag = false;
  _reenrichDone = 0;
  _reenrichTotal = ids.length;
  _reenrichFailed = 0;
  updateReenrichmentUI(false, false);

  function next(i) {
    if (_reenrichCancelFlag || i >= ids.length) {
      const cancelled = _reenrichCancelFlag;
      _manualEnrichmentRunning = false;
      updateReenrichmentUI(!cancelled, cancelled);
      if (!cancelled) showOsuFavToast(`Re-enrichment complete: ${_reenrichDone - _reenrichFailed} refreshed, ${_reenrichFailed} failed`);
      scheduleAutoBackup();
      return;
    }
    enrichBeatmapData(ids[i]).then((ok) => {
      _reenrichDone++;
      if (!ok && getFavorites()[ids[i]]) _reenrichFailed++;
      updateReenrichmentUI(false, false);
      setTimeout(() => next(i + 1), ENRICH_RATE_LIMIT_MS);
    });
  }
  next(0);
}

export function cancelGlobalReenrichment() {
  if (_manualEnrichmentRunning) _reenrichCancelFlag = true;
}
