import { GM_getValue } from "../core/gm-shim.js";

// ═══ Download Mirrors ═══
const makeMirror = (key, label, defaultOn, videoUrl, novideoUrl) => ({
  key,
  settingKey: `osu_mirror_${key}`,
  label,
  defaultOn,
  variants: (id) => {
    const list = [{ key: "video", label, top: label, bottom: null, url: videoUrl(id) }];
    if (novideoUrl) list.push({ key: "novideo", label: `${label} (no video)`, top: label, bottom: "no video", url: novideoUrl(id) });
    return list;
  },
});

export const MIRRORS = [
  makeMirror("beatconnect", "Beatconnect", true, (id) => `https://beatconnect.io/b/${id}`),
  makeMirror("nerinyan", "NeriNyan", true, (id) => `https://api.nerinyan.moe/d/${id}`, (id) => `https://api.nerinyan.moe/d/${id}?nv=1`),
  makeMirror("sayobot", "Sayobot", false, (id) => `https://dl.sayobot.cn/beatmaps/download/full/${id}`, (id) => `https://dl.sayobot.cn/beatmaps/download/novideo/${id}`),
  makeMirror("mino", "Mino", false, (id) => `https://catboy.best/d/${id}`),
];

export const isMirrorEnabled = (mirror) => GM_getValue(mirror.settingKey, mirror.defaultOn);

let _loggedInCache = null;
let _loggedInCacheKey = null;
export function isLoggedIn() {
  const el = document.getElementById("json-current-user");
  if (!el) return false;
  const raw = el.textContent;
  if (_loggedInCache !== null && _loggedInCacheKey === raw) return _loggedInCache;
  let result = false;
  try { result = !!JSON.parse(raw)?.id; } catch (_) {}
  _loggedInCache = result;
  _loggedInCacheKey = raw;
  return result;
}

export function invalidateLoginCache() {
  _loggedInCache = null;
  _loggedInCacheKey = null;
}

export const DL_VIDEO_PREF_KEY = "osu_dl_video_pref";
export const DL_SOURCE_PREF_KEY = "osu_dl_source_pref";
export const DL_DEFAULT_MIRROR_KEY = "osu_dl_default_mirror";

export function getAllDownloadDestinations() {
  const list = [
    { key: "official", label: "Official Download" },
    { key: "official_novideo", label: "Official Download (no video)" },
  ];
  MIRRORS.forEach((m) => {
    m.variants("0").forEach((v) => {
      list.push({
        key: v.key === "novideo" ? `${m.key}_novideo` : m.key,
        label: v.bottom ? `${v.top} (${v.bottom})` : v.top,
      });
    });
  });
  return list;
}

export function resolveDefaultMirror(id) {
  const key = GM_getValue(DL_DEFAULT_MIRROR_KEY, "");
  if (!key) return null;
  if (key === "official" || key === "official_novideo") {
    if (!isLoggedIn()) return null;
    const nv = key === "official_novideo";
    return {
      label: nv ? "Official Download (no video)" : "Official Download",
      url: `https://osu.ppy.sh/beatmapsets/${id}/download${nv ? "?noVideo=1" : ""}`,
    };
  }
  const novideo = key.endsWith("_novideo");
  const mirrorKey = novideo ? key.slice(0, -"_novideo".length) : key;
  const mirror = MIRRORS.find((m) => m.key === mirrorKey);
  if (!mirror || !isMirrorEnabled(mirror)) return null;
  const v = mirror.variants(id).find((c) => c.key === (novideo ? "novideo" : "video"));
  return v ? { label: v.bottom ? `${v.top} (${v.bottom})` : v.top, url: v.url } : null;
}
