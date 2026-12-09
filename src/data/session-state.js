import { GM_getValue, GM_setValue } from "../core/gm-shim.js";

// ═══ Session state across osu.ppy.sh navigations ═══
const PANEL_STATE_KEY = "osu_lof_panel_state_v1";
const PLAYBACK_STATE_KEY = "osu_lof_playback_state_v1";
export const PANEL_STATE_MAX_AGE_MS = 30 * 60 * 1000;
export const PLAYBACK_STATE_MAX_AGE_MS = 30 * 60 * 1000;

function loadFresh(key, maxAge) {
  try {
    const s = GM_getValue(key, null);
    if (!s || typeof s !== "object" || s.v !== 1) return null;
    return Date.now() - (Number(s.at) || 0) <= maxAge ? s : null;
  } catch (_) { return null; }
}

function saveState(key, data) {
  try { GM_setValue(key, data === null ? null : { v: 1, at: Date.now(), ...data }); } catch (_) {}
}

export const loadPanelState = () => loadFresh(PANEL_STATE_KEY, PANEL_STATE_MAX_AGE_MS);
export const savePanelState = (state) => saveState(PANEL_STATE_KEY, state);
export const wasPanelOpen = () => !!loadPanelState()?.panelOpen;

export function loadPlaybackState() {
  const s = loadFresh(PLAYBACK_STATE_KEY, PLAYBACK_STATE_MAX_AGE_MS);
  return s && s.id ? { id: String(s.id), position: Math.max(0, Number(s.position) || 0), playing: !!s.playing } : null;
}

export const savePlaybackState = (id, position, playing) =>
  saveState(PLAYBACK_STATE_KEY, { id: String(id), position: Number(position) || 0, playing: !!playing });

export const clearPlaybackState = () => saveState(PLAYBACK_STATE_KEY, null);

let _onPageHide = null;
export function flushOnPageHide(saveFn) {
  if (_onPageHide) window.removeEventListener("pagehide", _onPageHide);
  _onPageHide = saveFn ? () => { try { saveFn(); } catch (_) {} } : null;
  if (_onPageHide) window.addEventListener("pagehide", _onPageHide);
}
