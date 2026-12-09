import { scheduleAutoBackup } from "./osu-api.js";
import { GM_getValue } from "../core/gm-shim.js";
import { getFavorites, setFavorites } from "../data/storage.js";

// ═══ Full-length previews (Hinamizawa music mirror) ═══
export const PREVIEW_FULLSONG_KEY = "osu_preview_fullsong";
const HINAI_MUSIC_API_BASE = "https://mirror.hinamizawa.ai/v3/osu/music";
const HINAI_MUSIC_USER_AGENT = "osu-Local-Favorites https://github.com/starhollow2008/osu-local-favorites";
const _hinaiSongRequests = new Map();

export function isFirefoxAndroid() {
  const ua = navigator.userAgent || "";
  return /Android/i.test(ua) && /Firefox\//i.test(ua);
}

export const fullSongPreviewsEnabled = () => GM_getValue(PREVIEW_FULLSONG_KEY, true);

export function previewSourceUrl(id, fallbackUrl) {
  return fullSongPreviewsEnabled() ? `${HINAI_MUSIC_API_BASE}/audio/${id}` : fallbackUrl;
}

export function fetchHinaiSong(id) {
  const key = String(id);
  if (_hinaiSongRequests.has(key)) return _hinaiSongRequests.get(key);
  const request = new Promise((resolve) => {
    if (typeof GM_xmlhttpRequest !== "function") return resolve(null);
    try {
      GM_xmlhttpRequest({
        method: "GET",
        url: `${HINAI_MUSIC_API_BASE}/song/${encodeURIComponent(key)}`,
        headers: { Accept: "application/json", "User-Agent": HINAI_MUSIC_USER_AGENT },
        timeout: 10000,
        onload: (r) => {
          if (r.status < 200 || r.status >= 300) return resolve(null);
          try {
            const song = JSON.parse(r.responseText);
            resolve(song && String(song.beatmapset_id) === key ? song : null);
          } catch (_) { resolve(null); }
        },
        onerror: () => resolve(null),
        ontimeout: () => resolve(null),
      });
    } catch (_) { resolve(null); }
  });
  _hinaiSongRequests.set(key, request);
  return request;
}

export function hinaiDurationSec(value) {
  const d = Number(value);
  return Number.isFinite(d) && d >= 0 ? d : null;
}

export function storeHinaiSongMetadata(id, song) {
  const favs = getFavorites();
  const key = String(id);
  const fav = favs[key];
  if (!fav || !song) return;
  const duration = hinaiDurationSec(song.duration_sec);
  if (fav.duration_sec === duration && fav.audio_cached === song.audio_cached) return;
  favs[key] = { ...fav, duration_sec: duration, audio_cached: song.audio_cached };
  setFavorites(favs);
  scheduleAutoBackup();
}
