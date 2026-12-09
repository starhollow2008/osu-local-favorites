import { hinaiDurationSec } from "../api/previews.js";
import { getFavorites } from "../data/storage.js";

// ═══ Media Session (OS media controls) ═══
const mediaSession = () => (typeof navigator !== "undefined" && navigator.mediaSession) || null;
const OSU_COVER_SIZES = { "list@2x": "300x210", card: "400x140", "card@2x": "800x280", cover: "900x250", "cover@2x": "1800x500" };
const PPY_HOST_RE = /^https:\/\/([a-z0-9-]+\.)*ppy\.sh(\/|$)/i;

function buildArtwork(fav, id) {
  const c = fav?.covers || {};
  const candidates = [
    c.list, c["list@2x"], c.card, c["card@2x"], c.cover,
    id ? `https://assets.ppy.sh/beatmaps/${id}/covers/list@2x.jpg` : null,
    id ? `https://assets.ppy.sh/beatmaps/${id}/covers/card.jpg` : null,
  ];
  const seen = new Set();
  const artwork = [];
  for (const src of candidates) {
    if (!src || !PPY_HOST_RE.test(src) || seen.has(src)) continue;
    seen.add(src);
    const entry = { src, type: "image/jpeg" };
    const m = /\/covers\/([a-z@0-9]+)\.jpg/i.exec(src);
    if (m && OSU_COVER_SIZES[m[1].toLowerCase()]) entry.sizes = OSU_COVER_SIZES[m[1].toLowerCase()];
    artwork.push(entry);
  }
  return artwork;
}

export function setMediaSessionMetadata(audio, { force = false } = {}) {
  const session = mediaSession();
  if (!session || typeof MediaMetadata !== "function" || !audio?._npCurrentId) return;
  const sig = `${audio._npCurrentId}\u0000${audio._npCurrentTitle}\u0000${audio._npCurrentArtist}`;
  if (!force && audio._mediaSessionSignature === sig && session.metadata) return;
  try {
    session.metadata = new MediaMetadata({
      title: audio._npCurrentTitle || "Unknown",
      artist: audio._npCurrentArtist || "",
      album: "osu! Local Favorites",
      artwork: buildArtwork(getFavorites()[audio._npCurrentId], audio._npCurrentId),
    });
    audio._mediaSessionSignature = sig;
  } catch (_) { audio._mediaSessionSignature = null; }
}

export function setMediaSessionPlaybackState(state) {
  const s = mediaSession();
  if (s) try { s.playbackState = state; } catch (_) {}
}

export function updateMediaSessionPosition(audio) {
  const s = mediaSession();
  if (!s || typeof s.setPositionState !== "function") return;
  const hinted = hinaiDurationSec(audio._hinaiDurationSec);
  const duration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : (hinted > 0 ? hinted : null);
  if (duration === null) return;
  const rate = Number.isFinite(audio.playbackRate) && audio.playbackRate > 0 ? audio.playbackRate : 1;
  try {
    s.setPositionState({ duration, playbackRate: rate, position: Math.min(Math.max(0, audio.currentTime || 0), duration) });
  } catch (_) {}
}

function setHandler(session, action, handler) {
  try { session.setActionHandler(action, handler); } catch (_) {}
}

export function refreshMediaSessionQueueActions(audio) {
  const s = mediaSession();
  if (!s || typeof s.setActionHandler !== "function") return;
  const hasQueue = typeof audio._queueAdvance === "function";
  setHandler(s, "previoustrack", hasQueue ? () => audio._queueAdvance(-1, {}) : null);
  setHandler(s, "nexttrack", hasQueue ? () => audio._queueAdvance(1, {}) : null);
}

export function bindMediaSessionActions(audio) {
  const s = mediaSession();
  if (!s || typeof s.setActionHandler !== "function") return;
  const offset = (d) => (Number.isFinite(d?.seekOffset) ? d.seekOffset : 10);
  const end = () => (Number.isFinite(audio.duration) ? audio.duration : Infinity);

  setHandler(s, "play", () => audio.play()?.catch?.(() => {}));
  setHandler(s, "pause", () => audio.pause());
  setHandler(s, "stop", () => {
    audio.pause();
    try { audio.currentTime = 0; } catch (_) {}
    clearMediaSession();
  });
  setHandler(s, "seekbackward", (d) => { audio.currentTime = Math.max(0, audio.currentTime - offset(d)); updateMediaSessionPosition(audio); });
  setHandler(s, "seekforward", (d) => { audio.currentTime = Math.min(end(), audio.currentTime + offset(d)); updateMediaSessionPosition(audio); });
  setHandler(s, "seekto", (d) => {
    if (!d || !Number.isFinite(d.seekTime)) return;
    const target = Math.max(0, Math.min(end(), d.seekTime));
    if (d.fastSeek && typeof audio.fastSeek === "function") {
      try { audio.fastSeek(target); } catch (_) { audio.currentTime = target; }
    } else audio.currentTime = target;
    updateMediaSessionPosition(audio);
  });
  refreshMediaSessionQueueActions(audio);
}

export function clearMediaSession(audio) {
  const s = mediaSession();
  if (!s) return;
  try { s.metadata = null; } catch (_) {}
  if (audio) audio._mediaSessionSignature = null;
  if (typeof s.setPositionState === "function") try { s.setPositionState(); } catch (_) {}
  setMediaSessionPlaybackState("none");
}
