import { GH_AUTO_BACKUP_KEY, GH_GIST_ID_KEY, GH_GIST_URL_KEY, GH_LAST_SYNC_KEY, GH_PRIVACY_KEY, GH_TOKEN_KEY, GH_USERNAME_KEY, OSU_API_SESSION_KEY, OSU_API_USERNAME_KEY, ghAdoptGist, ghDetectGistVisibility, ghFindExistingGist, ghGetGistContent, parseGistId } from "../api/gist-backup.js";
import { LOCAL_PROFILES_AUTO_SYNC_KEY, LOCAL_PROFILES_CONNECTED_KEY, LOCAL_PROFILES_DEFAULT_URL, LOCAL_PROFILES_URL_KEY, localProfilesConnect, localProfilesFavoriteIds, localProfilesImportFavoriteIds, localProfilesIsRunning, normalizeLocalProfilesUrl } from "../api/local-profiles.js";
import { osuApiDisconnect, osuApiIsConfigured, osuApiIsConnected, osuApiStartAuth, performGistBackup, scheduleAutoBackup } from "../api/osu-api.js";
import { authorizeGithub, githubOAuthStorageIsSafe } from "../api/github-oauth.js";
import { PREVIEW_FULLSONG_KEY, fullSongPreviewsEnabled } from "../api/previews.js";
import { reportError } from "../core/errors.js";
import { GM_getValue, GM_setValue, gmSandboxIsIsolated, gmStorageIsNative } from "../core/gm-shim.js";
import { showOsuFavToast } from "../core/toast.js";
import { COLLECTION_LIMITS, createCollectionRecord, getCollections, parseImportedCollections, setCollections } from "../data/collections.js";
import { addManyToEnrichQueue, ensureEnrichDrainerRunning, getEnrichQueue } from "../data/enrichment.js";
import { createFavoriteRecord, isValidBeatmapsetId, MAX_FAVORITE_IMPORT_BYTES } from "../data/favorite-schema.js";
import { CACHE_CUSTOM_MINUTES_KEY, CACHE_DURATION_KEY, CACHE_SIZE_CUSTOM_MB_KEY, CACHE_SIZE_KEY, cacheClearAll, cacheCustomMinutes, cacheDurationMode, cacheSizeCustomMb, cacheSizeMode, cacheStats, formatCacheBytes, pruneMediaCache } from "../data/media-cache-db.js";
import { DL_DEFAULT_MIRROR_KEY, DL_SOURCE_PREF_KEY, DL_VIDEO_PREF_KEY, MIRRORS, getAllDownloadDestinations, isMirrorEnabled } from "../data/mirrors.js";
import { MUSIC_AUTONEXT_KEY, MUSIC_LOOP_KEY, MUSIC_SHUFFLE_KEY, MUSIC_VOLUME_KEY, musicAutoNextEnabled, musicLoopEnabled, musicShuffleEnabled, musicVolumePct } from "../data/playback-settings.js";
import { cancelGlobalReenrichment, isReenrichRunning, runGlobalReenrichment, updateReenrichmentUI } from "../data/reenrichment.js";
import { getFavorites, mergeImportedFavorites, parseImportedFavorites, serializeFavorites, setFavorites } from "../data/storage.js";
import { AUTO_UPDATE_CHECK_KEY, UPDATE_SCRIPT_URL, autoUpdateChecksEnabled, checkVersionUpdate, getCurrentVersion } from "../data/version-check.js";
import { el, hover, styledInput } from "./dom.js";
import { updateFloatingHeart } from "./floating-heart.js";
import { THEME_ACCENT_KEY, THEME_ACTIVE_OPACITY_KEY, THEME_DEFAULTS, THEME_HEART_KEY, THEME_HOVER_DIM_KEY, THEME_IDLE_DIM_KEY, THEME_IDLE_OPACITY_KEY, THEME_PALETTES, THEME_STYLE_KEY, applyTheme, getThemePalette, getThemeSettings } from "./theme.js";

const _visibilityChecked = new Set();
let _settingsLabelSeq = 0;
const OSU_LOGO_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.698 10.362c-.1855-.2184-.4189-.3905-.7002-.5162-.2813-.1257-.6104-.1885-.9874-.1885s-.7046.0628-.9829.1885-.5088.2978-.6912.5162c-.1827.2185-.3203.4773-.413.7765-.0928.2993-.1391.6194-.1391.9605 0 .3412.0463.6584.1391.9516.0927.2933.2303.5491.413.7675.1824.2185.4129.3891.6912.5116.2783.1226.6059.1841.9829.1841s.7061-.0615.9875-.1841c.2813-.1226.5146-.2931.7002-.5116.1855-.2184.3231-.4742.413-.7675.0897-.2933.1346-.6104.1346-.9516 0-.3411-.0449-.6612-.1346-.9605-.0899-.2992-.2276-.558-.4131-.7765zm-.965 2.8096c-.1467.2484-.3875.3725-.7227.3725-.3291 0-.567-.1242-.7136-.3725-.1467-.2483-.2199-.6059-.2199-1.0727s.0732-.8243.2199-1.0727c.1466-.2482.3844-.3725.7136-.3725.3352 0 .5759.1243.7227.3725.1466.2484.2199.6059.2199 1.0727.0001.4668-.0733.8245-.2199 1.0727zm11.8894-.8303-.0898-4.3896a4.5409 4.5409 0 0 1 .6912-.0539c.2334 0 .4668.0179.7002.0539l-.0898 4.3896c-.2096.0359-.41.0538-.6015.0538a3.4957 3.4957 0 0 1-.6103-.0538zm1.3196 1.4003c0 .2215-.0179.443-.0538.6643a4.2055 4.2055 0 0 1-.6553.0538 4.1414 4.1414 0 0 1-.6642-.0538 4.0882 4.0882 0 0 1-.0539-.6553c0-.2154.018-.4367.0539-.6643a4.0876 4.0876 0 0 1 .6552-.0538c.2155 0 .4368.018.6643.0538.0359.2276.0538.446.0538.6553zm-3.2226-4.0305c.2095 0 .422.018.6373.0539v4.4614c-.1916.0659-.4443.1302-.7585.193-.3141.0629-.6418.0943-.9829.0943-.3052 0-.5985-.024-.8798-.0718-.2813-.0479-.5282-.1495-.7405-.3052-.2125-.1555-.3815-.3829-.5072-.6823-.1257-.2991-.1885-.697-.1885-1.1938V9.765a3.8725 3.8725 0 0 1 .6373-.0539c.2094 0 .4219.018.6373.0539v2.4596c0 .2455.0194.4474.0584.6059.0388.1586.0988.2843.1795.377a.6606.6606 0 0 0 .3007.1974c.1197.0391.2603.0584.4219.0584.2214 0 .407-.0209.5566-.0628V9.765a3.8218 3.8218 0 0 1 .6284-.0539zm-4.3625 2.6841c.0538.1497.0808.3321.0808.5476 0 .2215-.0464.428-.1392.6194-.0928.1916-.2274.3577-.4039.4982-.1766.1407-.3905.2514-.6418.3322-.2514.0808-.5356.1212-.8528.1212a5.2984 5.2984 0 0 1-.395-.0135 3.1226 3.1226 0 0 1-.3456-.0448 4.0482 4.0482 0 0 1-.3277-.0763 3.9336 3.9336 0 0 1-.35-.1166 2.5768 2.5768 0 0 1 .0852-.4893 3.0737 3.0737 0 0 1 .1751-.4802c.1975.0779.3844.1362.561.1751.1765.039.3605.0584.5521.0584.0838 0 .175-.0075.2738-.0225a.9945.9945 0 0 0 .2737-.0808.6467.6467 0 0 0 .2109-.1526c.0569-.0628.0853-.145.0853-.2469 0-.1436-.0434-.2469-.1302-.3097-.0868-.0628-.208-.1181-.3636-.1661l-.5565-.1616c-.3352-.0956-.5969-.2379-.7855-.4263-.1885-.1886-.2827-.4713-.2827-.8484 0-.4547.163-.8108.4892-1.0682.3261-.2573.7705-.386 1.333-.386.2334 0 .4638.021.6913.0629.2273.0419.4578.1048.6912.1885-.012.1557-.0419.3173-.0897.4847-.048.1676-.1048.3142-.1706.4398a3.58 3.58 0 0 0-.4757-.1571 2.18 2.18 0 0 0-.5477-.0673c-.2034 0-.3621.0314-.4758.0943-.1137.0629-.1705.1631-.1705.3007 0 .1317.0403.2244.1211.2783.0809.0538.1959.1048.3456.1526l.5117.1526c.1675.048.3187.1063.4533.1751.1347.0688.2498.1541.3456.2558.0958.1016.1707.2272.2246.3768zM12 0C5.3726 0 0 5.3726 0 12.0001 0 18.6273 5.3726 24 12 24c6.6275 0 12-5.3727 12-11.9999C24 5.3726 18.6275 0 12 0zm0 22.8c-5.9647 0-10.8-4.8354-10.8-10.7999S6.0353 1.2 12 1.2s10.8 4.8353 10.8 10.8001S17.9647 22.8 12 22.8z"/></svg>';

// ═══ Settings view ═══
const showToast = (msg) => showOsuFavToast(msg, "380px");
const SECTION_ICONS = {
  About: ["fa-solid", "fa-circle-info"],
  "osu! API": ["fa-solid", "fa-gamepad"],
  "GitHub Gist Backup": ["fa-brands", "fa-github"],
  "osu! local profiles": ["fa-solid", "fa-user-group"],
  "Backup & Restore": ["fa-solid", "fa-up-down"],
  "Download Mirrors": ["fa-brands", "fa-instalod"],
  "Music Playback": ["fa-solid", "fa-play"],
  "Media Cache": ["fa-solid", "fa-folder"],
  Appearance: ["fa-solid", "fa-palette"],
  "Library Maintenance": ["fa-solid", "fa-person-digging"],
  "Danger Zone": ["fa-solid", "fa-triangle-exclamation"],
};
const sectionLabel = (text) => {
  if (text === "osu! API") {
    return el("div", { cls: "olf-sec", css: "display:flex;align-items:center;gap:7px" },
      el("span", { html: OSU_LOGO_SVG, css: "display:inline-flex;width:16.25px;height:16.25px;align-items:center;justify-content:center;flex:0 0 16.25px" }),
      el("span", { text }),
    );
  }
  const [family, name] = SECTION_ICONS[text] || ["fas", "fa-circle-info"];
  return el("div", { cls: "olf-sec", css: "display:flex;align-items:center;gap:7px" },
    el("i", { cls: `${family} ${name}`, attrs: { "aria-hidden": "true" }, css: "width:16.25px;font-size:1.25em;text-align:center;flex:0 0 16.25px" }),
    el("span", { text }),
  );
};
const divider = () => el("div", { cls: "olf-div" });
const hintBox = (opts) => el("div", { cls: "olf-hint", ...opts });

function settingsRow(labelText, controlEl, subtitle) {
  const lbl = el("div", { id: `osu-fav-setting-label-${++_settingsLabelSeq}`, cls: "olf-row-lbl", text: labelText });
  if (controlEl?.setAttribute) controlEl.setAttribute("aria-labelledby", lbl.id);
  const left = el("div", { css: "flex:1;min-width:0" }, lbl);
  if (subtitle) left.appendChild(el("div", { cls: "olf-row-sub" }, subtitle));
  return el("div", { cls: "olf-row" }, left, controlEl);
}

function makeToggleSwitch(initialOn, onChange) {
  let on = initialOn;
  const knob = el("span", { css: `position:absolute;top:1px;left:${on ? "17px" : "1px"};width:14px;height:14px;border-radius:50%;background:#fff;transition:left .15s` });
  const wrap = el("button", {
    type: "button",
    attrs: { role: "switch", "aria-checked": on ? "true" : "false" },
    css: `position:relative;width:34px;height:18px;border-radius:9px;flex-shrink:0;padding:0;cursor:pointer;border:1px solid ${on ? "var(--osu-fav-accent)" : "var(--osu-fav-border)"};background:${on ? "var(--osu-fav-accent)" : "var(--osu-fav-divider)"};transition:background .15s,border-color .15s`,
    on: {
      click: () => {
        on = !on;
        wrap.setAttribute("aria-checked", on ? "true" : "false");
        wrap.style.background = on ? "var(--osu-fav-accent)" : "var(--osu-fav-divider)";
        wrap.style.borderColor = on ? "var(--osu-fav-accent)" : "var(--osu-fav-border)";
        knob.style.left = on ? "17px" : "1px";
        onChange(on);
      },
    },
  }, knob);
  return wrap;
}

function makeSegmented(options, initial, onChange) {
  let current = initial;
  const btns = {};
  const wrap = el("div", {
    attrs: { role: "group" },
    css: "display:flex;gap:2px;background:var(--osu-fav-panel-bg);border:1px solid var(--osu-fav-border);border-radius:3px;padding:2px;flex-shrink:0",
  });
  options.forEach(({ value, label }) => {
    const btn = el("button", {
      type: "button",
      text: label,
      attrs: { "aria-pressed": value === current ? "true" : "false" },
      css: `font-size:10px;font-weight:500;padding:3px 10px;border:none;border-radius:2px;cursor:pointer;background:${value === current ? "var(--osu-fav-accent)" : "color-mix(in srgb, var(--osu-fav-surface) 80%, #000 20%)"};color:${value === current ? "#fff" : "var(--osu-fav-muted)"}`,
      on: {
        click: () => {
          if (current === value) return;
          current = value;
          options.forEach((o) => {
            const active = o.value === current;
            btns[o.value].style.background = active ? "var(--osu-fav-accent)" : "color-mix(in srgb, var(--osu-fav-surface) 80%, #000 20%)";
            btns[o.value].style.color = active ? "#fff" : "var(--osu-fav-muted)";
            btns[o.value].setAttribute("aria-pressed", active ? "true" : "false");
          });
          onChange(current);
        },
      },
    });
    btns[value] = btn;
    wrap.appendChild(btn);
  });
  return wrap;
}

function makeStylePreviews(options, initial, onChange) {
  let current = initial;
  const buttons = {};
  const box = (css, text, ...ch) => el("div", { css, text }, ...ch);
  const paint = (opt) => {
    const c = opt.palette.colors, sel = opt.value === current;
    buttons[opt.value].style.border = `2px solid ${sel ? c.heading : c.border}`;
    buttons[opt.value].style.background = c["panel-bg"];
    buttons[opt.value].setAttribute("aria-pressed", sel ? "true" : "false");
  };

  const wrap = el("div", { css: "display:flex;justify-content:stretch;align-items:center;gap:8px;width:100%;padding:12px 0 8px;box-sizing:border-box" });
  options.forEach((opt) => {
    const c = opt.palette.colors;
    const btn = el(
      "button",
      {
        type: "button",
        title: `${opt.label} appearance`,
        attrs: { "aria-label": `${opt.label} appearance preview` },
        css: "display:flex;flex:1 1 0;flex-direction:column;box-sizing:border-box;width:0;min-width:0;height:136px;padding:0;border-radius:5px;overflow:hidden;cursor:pointer;box-shadow:none;transition:border-color .15s ease,transform .15s ease",
        on: {
          click: () => {
            if (current === opt.value) return;
            current = opt.value;
            options.forEach(paint);
            onChange(current);
          },
        },
      },
      box(`height:12px;flex:0 0 12px;background:linear-gradient(to bottom,${c["header-bg"]},${c["header-bg-low"]})`),
      box(`height:7px;flex:0 0 7px;background:${c["nav-bg"]}`),
      box(
        `display:flex;flex:1;min-height:0;flex-direction:column;gap:2px;padding:3px;box-sizing:border-box;background:${c["panel-bg"]}`,
        undefined,
        box(`height:9px;flex:0 0 9px;background:${c["stats-bg"]};border-radius:1px`),
        box(
          "display:flex;flex:1;min-height:0;gap:2px",
          undefined,
          box(
            `display:flex;flex:1;flex-direction:column;gap:2px;padding:3px;box-sizing:border-box;background:${c.surface}`,
            undefined,
            box(`height:3px;width:70%;background:${c.heading};border-radius:1px`),
            box(`height:2px;width:48%;background:${c.label};border-radius:1px`),
            box(`height:8px;background:${c["surface-soft"]};border-radius:1px`),
          ),
          box(`width:20%;flex:0 0 20%;background:${c["surface-alt"]};border-radius:1px`, undefined, box(`height:8px;margin:2px;background:${c["bio-box"]};border-radius:1px`)),
        ),
      ),
      box(`height:13px;flex:0 0 13px;display:flex;align-items:center;justify-content:center;background:${c["surface-soft"]};border-top:1px solid ${c["section-bar"]};color:${c.heading};font-size:8px;font-weight:700;line-height:1`, opt.label),
    );
    buttons[opt.value] = btn;
    paint(opt);
    wrap.appendChild(btn);
  });
  return wrap;
}

function makeDropdown(options, initial, onChange) {
  const select = el("select", { cls: "olf-select", on: { change: () => onChange(select.value) } });
  options.forEach(({ value, label }) => {
    const o = el("option", { value, text: label });
    if (value === initial) o.selected = true;
    select.appendChild(o);
  });
  return select;
}

function makeSlider(initialPct, onChange) {
  const slider = el("input", {
    type: "range",
    value: String(initialPct),
    attrs: { min: "0", max: "100" },
    css: "flex:1;min-width:0;accent-color:var(--osu-fav-accent);cursor:pointer",
  });
  const valSpan = el("button", {
    type: "button",
    title: "Tap to enter a percentage",
    attrs: { "aria-label": "Edit percentage" },
    text: initialPct + "%",
    css: "font-size:10px;color:var(--osu-fav-muted-soft);width:46px;min-height:28px;text-align:right;flex-shrink:0;padding:3px 4px;border:1px solid transparent;border-radius:3px;background:color-mix(in srgb, var(--osu-fav-surface) 80%, #000 20%);font-family:inherit;cursor:text",
  });
  const wrap = el("div", { css: "display:flex;align-items:center;gap:8px;flex-shrink:0;width:150px" }, slider, valSpan);

  slider.addEventListener("input", () => {
    valSpan.textContent = slider.value + "%";
    onChange(Number(slider.value) / 100);
  });

  valSpan.addEventListener("click", () => {
    if (valSpan.parentNode !== wrap) return;
    let cancelled = false;
    const editor = el("input", {
      type: "text",
      value: slider.value,
      attrs: { inputMode: "numeric", pattern: "[0-9]*", maxLength: "3", "aria-label": "Percentage from 0 to 100" },
      css: "box-sizing:border-box;width:46px;height:28px;padding:3px 4px;text-align:right;border:1px solid var(--osu-fav-accent);border-radius:3px;background:var(--osu-fav-panel-bg);color:var(--osu-fav-text);font-size:11px;font-family:inherit;flex-shrink:0",
      on: {
        keydown: (e) => {
          if (e.key === "Enter") { e.preventDefault(); editor.blur(); }
          else if (e.key === "Escape") { e.preventDefault(); cancelled = true; editor.blur(); }
        },
        blur: () => {
          if (editor.parentNode !== wrap) return;
          if (!cancelled && /^\d{1,3}$/.test(editor.value.trim())) {
            const pct = Math.max(0, Math.min(100, Number(editor.value.trim())));
            slider.value = String(pct);
            valSpan.textContent = pct + "%";
            onChange(pct / 100);
          }
          editor.replaceWith(valSpan);
        },
      },
    });
    valSpan.replaceWith(editor);
    editor.focus();
    editor.select();
  });
  return wrap;
}

// ── Custom HSV color picker ──
function hexToRgb(hex) {
  hex = String(hex).replace("#", "");
  if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("");
  const num = parseInt(hex, 16);
  return Number.isNaN(num) ? { r: 255, g: 145, b: 187 } : { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}
function rgbToHex(r, g, b) {
  return "#" + [r, g, b].map((n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0")).join("");
}
function rgbToHsv(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) {
    h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    if ((h *= 60) < 0) h += 360;
  }
  return { h, s: max ? d / max : 0, v: max };
}
function hsvToRgb(h, s, v) {
  const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
  const idx = Math.floor(h / 60) % 6;
  const [r, g, b] = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][idx] || [c, 0, x];
  return { r: (r + m) * 255, g: (g + m) * 255, b: (b + m) * 255 };
}

function attachColorDrag(target, onMove) {
  let dragging = false, rafId = null, lastX = 0, lastY = 0;
  const apply = () => {
    rafId = null;
    const r = target.getBoundingClientRect();
    onMove(lastX - r.left, lastY - r.top, r.width, r.height);
  };
  const point = (e) => {
    lastX = e.clientX;
    lastY = e.clientY;
    if (rafId == null) rafId = requestAnimationFrame(apply);
  };
  target.addEventListener("pointerdown", (e) => { dragging = true; target.setPointerCapture(e.pointerId); point(e); e.preventDefault(); });
  target.addEventListener("pointermove", (e) => { if (dragging) point(e); });
  const stop = () => { dragging = false; };
  target.addEventListener("pointerup", stop);
  target.addEventListener("pointercancel", stop);
}

let _openColorPanelCleanup = null;
function makeColorInput(root, initialHex, onChange) {
  const swatch = el("div", { css: `width:40px;height:24px;border:1px solid var(--osu-fav-border);border-radius:3px;cursor:pointer;background:${initialHex};flex-shrink:0` });
  const rgb0 = hexToRgb(initialHex);
  let hsv = rgbToHsv(rgb0.r, rgb0.g, rgb0.b), panel = null;
  const currentHex = () => { const { r, g, b } = hsvToRgb(hsv.h, hsv.s, hsv.v); return rgbToHex(r, g, b); };

  function openPanel() {
    if (_openColorPanelCleanup) _openColorPanelCleanup();
    const planeCursor = el("div", { css: "position:absolute;width:12px;height:12px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.6);transform:translate(-50%,-50%);pointer-events:none" });
    const plane = el("div", { css: "position:relative;width:100%;height:130px;border-radius:3px;cursor:crosshair;touch-action:none" }, planeCursor);
    const hueCursor = el("div", { css: "position:absolute;top:-2px;bottom:-2px;width:4px;border-radius:2px;background:#fff;border:1px solid #000;box-shadow:0 0 2px rgba(0,0,0,.8);transform:translateX(-50%);pointer-events:none" });
    const hueBar = el("div", { css: "position:relative;width:100%;height:14px;border-radius:3px;cursor:pointer;touch-action:none;background:linear-gradient(to right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)" }, hueCursor);
    const preview = el("div", { css: "width:24px;height:24px;border:1px solid var(--osu-fav-border);border-radius:3px;flex-shrink:0" });
    const hexInput = el("input", {
      type: "text",
      attrs: { maxLength: "7" },
      css: "flex:1;min-width:0;box-sizing:border-box;background:var(--osu-fav-panel-bg);border:1px solid var(--osu-fav-border);border-radius:3px;color:var(--osu-fav-text);font-size:11px;font-family:inherit;padding:5px 6px",
      on: {
        change: () => {
          let v = hexInput.value.trim();
          if (!/^#?[0-9a-f]{6}$/i.test(v)) return (hexInput.value = currentHex());
          if (v[0] !== "#") v = "#" + v;
          const rgb = hexToRgb(v);
          hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
          render();
          onChange(currentHex());
        },
        keydown: (e) => { if (e.key === "Enter") hexInput.blur(); },
      },
    });
    panel = el(
      "div",
      { cls: "olf-popup", css: "width:200px;box-sizing:border-box;padding:10px;display:flex;flex-direction:column;gap:8px" },
      plane, hueBar, el("div", { css: "display:flex;gap:6px;align-items:center" }, preview, hexInput),
    );
    document.body.appendChild(panel);

    function render() {
      plane.style.background = `linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent),hsl(${hsv.h},100%,50%)`;
      planeCursor.style.left = hsv.s * 100 + "%";
      planeCursor.style.top = (1 - hsv.v) * 100 + "%";
      hueCursor.style.left = (hsv.h / 360) * 100 + "%";
      const hex = currentHex();
      preview.style.background = swatch.style.background = hex;
      if (document.activeElement !== hexInput) hexInput.value = hex;
    }
    render();

    attachColorDrag(plane, (x, y, w, h) => { hsv.s = Math.max(0, Math.min(1, x / w)); hsv.v = Math.max(0, Math.min(1, 1 - y / h)); render(); onChange(currentHex()); });
    attachColorDrag(hueBar, (x, _y, w) => { hsv.h = Math.max(0, Math.min(360, (x / w) * 360)); render(); onChange(currentHex()); });

    const rect = swatch.getBoundingClientRect();
    let left = rect.left - 228;
    if (left < 8) left = rect.right + 8;
    panel.style.left = Math.max(8, Math.min(window.innerWidth - 228, left)) + "px";
    panel.style.top = Math.max(8, Math.min(window.innerHeight - 218, rect.top)) + "px";

    const onOutsideDown = (e) => { if (!panel.contains(e.target) && e.target !== swatch) cleanup(); };
    const onKey = (e) => { if (e.key === "Escape") cleanup(); };
    const onScroll = (e) => { if (!panel.contains(e.target)) cleanup(); };
    function cleanup() {
      panel.remove();
      panel = null;
      if (_openColorPanelCleanup === cleanup) _openColorPanelCleanup = null;
      document.removeEventListener("pointerdown", onOutsideDown, true);
      document.removeEventListener("keydown", onKey, true);
      window.removeEventListener("scroll", onScroll, true);
    }
    document.addEventListener("pointerdown", onOutsideDown, true);
    document.addEventListener("keydown", onKey, true);
    window.addEventListener("scroll", onScroll, true);
    panel._cleanup = cleanup;
    _openColorPanelCleanup = cleanup;
  }

  swatch.addEventListener("click", () => (panel ? panel._cleanup() : openPanel()));
  root.addEventListener("osu-fav-settings-teardown", () => { if (panel) panel._cleanup(); }, { once: true });
  return swatch;
}

export function createSettingsView(deps) {
  const { makeBtn, formatDate, renderList, updateCollectionsBtn, setView } = deps;
  const settingsView = el("div", { id: "osu-fav-settings" });

  const liveConnectionKeys = new Set([
    GH_TOKEN_KEY, GH_USERNAME_KEY, GH_GIST_ID_KEY, GH_GIST_URL_KEY, GH_LAST_SYNC_KEY, GH_PRIVACY_KEY, GH_AUTO_BACKUP_KEY,
    LOCAL_PROFILES_URL_KEY, LOCAL_PROFILES_AUTO_SYNC_KEY, LOCAL_PROFILES_CONNECTED_KEY,
    OSU_API_SESSION_KEY, OSU_API_USERNAME_KEY,
  ]);
  const onGMChange = (event) => {
    const key = event?.detail?.key;
    if (settingsView.isConnected && settingsView.style.display !== "none" && (key == null || liveConnectionKeys.has(key))) {
      renderSettingsView();
    }
  };
  window.addEventListener("osu-local-favorites:gm-change", onGMChange);

  function renderSettingsView() {
    settingsView.dispatchEvent(new Event("osu-fav-settings-teardown"));
    settingsView.innerHTML = "";
    const wrap = el("div", { css: "padding:0 14px 20px" });
    settingsView.appendChild(wrap);

    const withBusyBtn = (btn, busyText, fn) => {
      const idle = btn.textContent;
      btn.disabled = true;
      btn.textContent = busyText;
      return Promise.resolve().then(fn).finally(() => {
        btn.disabled = false;
        btn.textContent = idle;
      });
    };

    const makeFullBtn = (label, extraCss = "", onClick) =>
      el("button", { type: "button", cls: "olf-btn olf-btn-full", css: extraCss, text: label, on: onClick ? { click: onClick } : undefined });

    const makeProviderBtn = (provider, label, color, onClick) => {
      const logo = provider === "osu"
        ? '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.698 10.362c-.1855-.2184-.4189-.3905-.7002-.5162-.2813-.1257-.6104-.1885-.9874-.1885s-.7046.0628-.9829.1885-.5088.2978-.6912.5162c-.1827.2185-.3203.4773-.413.7765-.0928.2993-.1391.6194-.1391.9605 0 .3412.0463.6584.1391.9516.0927.2933.2303.5491.413.7675.1824.2185.4129.3891.6912.5116.2783.1226.6059.1841.9829.1841s.7061-.0615.9875-.1841c.2813-.1226.5146-.2931.7002-.5116.1855-.2184.3231-.4742.413-.7675.0897-.2931.1346-.6104.1346-.9516 0-.3411-.0449-.6612-.1346-.9605-.0899-.2992-.2276-.558-.4131-.7765zm-.965 2.8096c-.1467.2484-.3875.3725-.7227.3725-.3291 0-.567-.1241-.7136-.3725-.1467-.2483-.2199-.6059-.2199-1.0727s.0732-.8243.2199-1.0727c.1466-.2482.3844-.3725.7136-.3725.3352 0 .5759.1243.7227.3725.1466.2484.2199.6059.2199 1.0727.0001.4668-.0733.8245-.2199 1.0727zm11.8894-.8303-.0898-4.3896a4.5409 4.5409 0 0 1 .6912-.0539c.2334 0 .4668.0179.7002.0539l-.0898 4.3896c-.2096.0359-.41.0538-.6015.0538a3.4957 3.4957 0 0 1-.6103-.0538zm1.3196 1.4003c0 .2215-.0179.443-.0538.6643a4.2055 4.2055 0 0 1-.6553.0538 4.1414 4.1414 0 0 1-.6642-.0538 4.0882 4.0882 0 0 1-.0539-.6553c0-.2154.018-.4367.0539-.6643a4.0876 4.0876 0 0 1 .6552-.0538c.2155 0 .4368.018.6643.0538.0359.2276.0538.446.0538.6553zm-3.2226-4.0305c.2095 0 .422.018.6373.0539v4.4614c-.1916.0659-.4443.1302-.7585.193-.3141.0629-.6418.0943-.9829.0943-.3052 0-.5985-.024-.8798-.0718-.2813-.0479-.5282-.1495-.7405-.3052-.2125-.1555-.3815-.3829-.5072-.6823-.1257-.2991-.1885-.697-.1885-1.1938V9.765a3.8725 3.8725 0 0 1 .6373-.0539c.2094 0 .4219.018.6373.0539v2.4596c0 .2455.0194.4474.0584.6059.0388.1586.0988.2843.1795.377a.6606.6606 0 0 0 .3007.1974c.1197.0391.2603.0584.4219.0584.2214 0 .407-.0209.5566-.0628V9.765a3.8218 3.8218 0 0 1 .6284-.0539zm-4.3625 2.6841c.0538.1497.0808.3321.0808.5476 0 .2215-.0464.428-.1392.6194-.0928.1916-.2274.3577-.4039.4982-.1766.1407-.3905.2514-.6418.3322-.2514.0808-.5356.1212-.8528.1212a5.2984 5.2984 0 0 1-.395-.0135 3.1226 3.1226 0 0 1-.3456-.0448 4.0482 4.0482 0 0 1-.3277-.0763 3.9336 3.9336 0 0 1-.35-.1166 2.5768 2.5768 0 0 1 .0852-.4893 3.0737 3.0737 0 0 1 .1751-.4802c.1975.0779.3844.1362.561.1751.1765.039.3605.0584.5521.0584.0838 0 .175-.0075.2738-.0225a.9945.9945 0 0 0 .2737-.0808.6467.6467 0 0 0 .2109-.1526c.0569-.0628.0853-.145.0853-.2469 0-.1436-.0434-.2469-.1302-.3097-.0868-.0628-.208-.1181-.3636-.1661l-.5565-.1616c-.3352-.0956-.5969-.2379-.7855-.4263-.1885-.1886-.2827-.4713-.2827-.8484 0-.4547.163-.8108.4892-1.0682.3261-.2573.7705-.386 1.333-.386.2334 0 .4638.0211.6913.0629.2273.0419.4578.1048.6912.1885-.012.1557-.0419.3173-.0897.4847-.048.1676-.1048.3142-.1706.4398a3.58 3.58 0 0 0-.4757-.1571 2.18 2.18 0 0 0-.5477-.0673c-.2034 0-.3621.0314-.4758.0943-.1137.0629-.1705.1631-.1705.3007 0 .1317.0403.2244.1211.2783.0809.0538.1959.1048.3456.1526l.5117.1526c.1675.048.3187.1063.4533.1751.1347.0688.2498.1541.3456.2558.0958.1016.1707.2272.2246.3768zM12 0C5.3726 0 0 5.3726 0 12.0001 0 18.6273 5.3726 24 12 24c6.6275 0 12-5.3727 12-11.9999C24 5.3726 18.6275 0 12 0zm0 22.8c-5.9647 0-10.8-4.8354-10.8-10.7999C1.2 6.0353 6.0353 1.2 12 1.2s10.8 4.8353 10.8 10.8001C22.8 17.9646 17.9647 22.8 12 22.8z"/></svg>'
        : '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>';
      const button = el("button", {
        type: "button", cls: "olf-btn olf-btn-full",
        css: `margin-bottom:4px;display:flex;flex-direction:row;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;text-align:center;color:${color};border-color:${color};font-weight:600`,
        on: onClick ? { click: onClick } : undefined,
      },
      el("span", { css: "display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;flex:0 0 20px", html: logo }),
      el("span", { css: "display:inline-block;text-align:center;line-height:20px", text: label }));
      button.setLabel = (next) => { button.querySelector("span").textContent = next; };
      return button;
    };

    const mergeAndRefreshFavorites = (rawObj) => {
      const result = mergeImportedFavorites(parseImportedFavorites(rawObj));
      updateFloatingHeart();
      renderList();
      return result;
    };

    const makeStatusRow = (text, onAction, actionLabel = "Disconnect") =>
      el(
        "div",
        { cls: "olf-status-row" },
        el("span", { cls: "olf-dot" }),
        el("span", { css: "font-size:11px;color:var(--osu-fav-text);flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap", text }),
        onAction ? el("button", { type: "button", cls: "olf-btn", text: actionLabel, on: { click: onAction } }) : null,
      );

    const downloadJson = (filename, content, toastMsg) => {
      const a = el("a", { href: URL.createObjectURL(new Blob([content], { type: "application/json" })) });
      a.download = filename;
      a.click();
      URL.revokeObjectURL(a.href);
      showToast(toastMsg);
    };

    const makeFilePickerRow = (exportLabel, importLabel, accept, onExport, onImport, errLabel) => {
      const fileInput = el("input", { type: "file", css: "display:none", attrs: { accept } });
      fileInput.addEventListener("change", async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try {
          if (file.size > MAX_FAVORITE_IMPORT_BYTES) throw new Error("Backup is too large (maximum 10 MB)");
          await onImport(JSON.parse(await file.text()));
        } catch (err) {
          reportError(errLabel, err);
        }
        e.target.value = "";
      });
      return el(
        "div",
        { css: "display:flex;gap:6px;padding-bottom:4px" },
        makeBtn(exportLabel, "flex:1;text-align:center;padding:6px", onExport),
        makeBtn(importLabel, "flex:1;text-align:center;padding:6px", () => fileInput.click()),
        fileInput,
      );
    };

    settingsView.addEventListener("osu-fav-settings-teardown", () => {
      if (!_activeGithubDeviceFlow) return;
      clearTimeout(_activeGithubDeviceFlow.timer);
      cancelGithubDeviceFlow(_activeGithubDeviceFlow.sessionId);
      _activeGithubDeviceFlow = null;
    }, { once: true });

    const appendGistFetchBlock = (authToken, afterMerge) => {
      const fetchInput = styledInput({ type: "text", placeholder: "Gist ID or URL", css: "flex:1;min-width:0;font-size:11px" });
      const fetchBtn = makeBtn("Fetch", "flex-shrink:0;padding:6px 12px");
      fetchBtn.addEventListener("click", () => {
        const raw = fetchInput.value.trim();
        if (!raw) return showToast("Paste a gist ID or URL first");
        withBusyBtn(fetchBtn, "Fetching...", () =>
          ghGetGistContent(authToken, parseGistId(raw))
            .then((data) => {
              const { added } = mergeAndRefreshFavorites(data);
              if (afterMerge) afterMerge();
              fetchInput.value = "";
              showToast(`Fetched - added ${added} maps`);
            })
            .catch((err) => reportError("Gist fetch", err)),
        );
      });
      wrap.append(
        el("div", { css: `display:flex;gap:6px;margin-top:${authToken ? "6px" : "10px"}` }, fetchInput, fetchBtn),
        el("div", {
          css: "font-size:10px;color:var(--osu-fav-muted);margin-top:4px;line-height:1.4",
          text: "Pull from any gist - your own or someone else's shared list - without changing what Backup now targets. Handy on a new device before your first backup.",
        }),
      );
    };

    // ── About / version / update check ──
    wrap.appendChild(sectionLabel("About"));
    wrap.appendChild(hintBox({
      html:
        `osu! Local Favorites v${getCurrentVersion()} - ` +
        '<a href="https://github.com/starhollow2008/osu-local-favorites" target="_blank" rel="noopener" style="color:var(--osu-fav-accent);text-decoration:none">GitHub repository</a>' +
        " &middot; " +
        '<a href="https://github.com/starhollow2008/osu-local-favorites/issues" target="_blank" rel="noopener" style="color:var(--osu-fav-accent);text-decoration:none">Report an issue</a>',
    }));
    wrap.appendChild(settingsRow(
      "Automatic updates",
      makeToggleSwitch(autoUpdateChecksEnabled(), (on) => {
        GM_setValue(AUTO_UPDATE_CHECK_KEY, on);
        showToast(on ? "Automatic update checks enabled" : "Automatic update checks disabled");
      }),
      "Check for new script versions on page load and when opening this panel",
    ));
    const checkUpdateBtn = makeFullBtn("Check for update", "margin-bottom:4px", () =>
      withBusyBtn(checkUpdateBtn, "Checking...", () =>
        checkVersionUpdate(true)
          .then((latest) => {
            if (latest) {
              showToast(`Update available: v${latest} - reinstall from the repo to update`);
              setTimeout(() => window.open(UPDATE_SCRIPT_URL, "_blank"), 500);
            } else showToast(`You're on the latest version (v${getCurrentVersion()})`);
          })
          .catch(() => showToast("Update check failed - try again later")),
      ),
    );
    wrap.appendChild(checkUpdateBtn);

    wrap.appendChild(divider());

    // ── osu! API v2 (OAuth) ──
    wrap.appendChild(sectionLabel("osu! API"));
    if (!osuApiIsConnected()) {
      wrap.appendChild(hintBox({
        text: osuApiIsConfigured()
          ? "Connect the shared Local Favorites OAuth application. osu! will ask you to authorize access to your public profile and public data. No credentials need to be copied or pasted."
          : "The shared osu! OAuth service has not been configured in this userscript build yet.",
      }));
      if (osuApiIsConfigured()) wrap.appendChild(makeProviderBtn("osu", "Login with osu!", "#ce7698", osuApiStartAuth));
    } else {
      const apiUser = GM_getValue(OSU_API_USERNAME_KEY, "");
      wrap.appendChild(makeStatusRow("Connected" + (apiUser ? " as " + apiUser : ""), () => {
        osuApiDisconnect();
        showToast("Disconnected from osu! API");
        renderSettingsView();
      }));
    }

    wrap.appendChild(divider());

    // ── GitHub Gist Backup ──
    wrap.appendChild(sectionLabel("GitHub Gist Backup"));
    const token = GM_getValue(GH_TOKEN_KEY, "");
    const username = GM_getValue(GH_USERNAME_KEY, "");
    const safeGitHubAuth = githubOAuthStorageIsSafe();
    if (!safeGitHubAuth && token) {
      wrap.appendChild(hintBox({
        text: !gmStorageIsNative()
          ? "GitHub credentials are in page-visible localStorage. Switch to a userscript manager with native GM storage, or clear the stored credentials below."
          : !gmSandboxIsIsolated()
            ? "GitHub credentials cannot be used in the page's main JavaScript world. Switch to a supported isolated userscript manager, or clear the stored credentials below."
            : "This browser lacks Web Locks support required for safe cross-tab GitHub refresh and backup. Clear the stored credentials or use a supported browser.",
      }));
      wrap.appendChild(makeFullBtn("Clear stored GitHub credentials", "", () => {
        GM_setValue(GH_TOKEN_KEY, "");
        GM_setValue(GH_USERNAME_KEY, "");
        GM_setValue(GH_AUTO_BACKUP_KEY, false);
        showToast("Stored GitHub credentials cleared");
        renderSettingsView();
      }));
    }
    if (!token || !safeGitHubAuth) {
      if (!token) wrap.appendChild(hintBox({
        text: !gmStorageIsNative()
          ? "Native userscript-manager storage is required for GitHub OAuth credentials. This browser is using the page-visible localStorage fallback, so GitHub connection is disabled."
          : !gmSandboxIsIsolated()
            ? "An isolated userscript sandbox is required for GitHub OAuth. This userscript is running in the page's main JavaScript world, so GitHub connection is disabled."
          : !safeGitHubAuth
            ? "GitHub backup requires native userscript storage, an isolated sandbox, and browser Web Locks support."
          : !osuApiIsConfigured()
            ? "Deploy and configure the shared Cloudflare Worker before connecting GitHub."
          : "Connect using GitHub's secure browser authorization. Only gist access is requested; no personal access token or client secret is needed.",
      }));
      if (safeGitHubAuth && osuApiIsConfigured()) {
        const connectBtn = makeProviderBtn("github", "Connect to GitHub", "var(--osu-fav-text)", async () => {
          const popup = window.open("about:blank", "osu-local-favorites-github-oauth", "popup,width=600,height=720");
          if (!popup) return showToast("Allow popups to connect GitHub");
          connectBtn.disabled = true;
          connectBtn.setLabel("Waiting for GitHub...");
          try {
            const authorized = await authorizeGithub(popup);
            const token = authorized.token;
            const user = authorized.user;
            if (!user || typeof user.login !== "string") throw new Error("GitHub identity verification failed");
            GM_setValue(GH_TOKEN_KEY, token);
            GM_setValue(GH_USERNAME_KEY, user.login);
            let found = null;
            let gistLookupFailed = false;
            try { found = await ghFindExistingGist(token); }
            catch (_) { gistLookupFailed = true; }
            const vis = found ? ghAdoptGist(found) : null;
            showToast(gistLookupFailed
              ? "Connected as " + user.login + " - couldn't check for an existing backup Gist"
              : found
                ? "Connected - linked existing " + (vis ? vis + " " : "") + "backup gist"
                : "Connected as " + user.login);
            renderSettingsView();
          } catch (err) {
            try { if (!popup.closed) popup.close(); } catch (_) {}
            reportError("GitHub connect", err);
          } finally {
            connectBtn.disabled = false;
            connectBtn.setLabel("Connect to GitHub");
          }
        });
        wrap.appendChild(connectBtn);
      }
      appendGistFetchBlock("");
    } else {
      wrap.appendChild(makeStatusRow("Connected as " + (username || "GitHub user"), () => {
        GM_setValue(GH_TOKEN_KEY, "");
        GM_setValue(GH_USERNAME_KEY, "");
        GM_setValue(GH_AUTO_BACKUP_KEY, false);
        _visibilityChecked.clear();
        showToast("Disconnected from GitHub");
        renderSettingsView();
      }));

      wrap.appendChild(settingsRow(
        "Auto-backup",
        makeToggleSwitch(GM_getValue(GH_AUTO_BACKUP_KEY, false), (on) => {
          GM_setValue(GH_AUTO_BACKUP_KEY, on);
          showToast(on ? "Auto-backup enabled" : "Switched to manual backup");
          if (on) scheduleAutoBackup();
        }),
        "Automatically push newly added maps to the Gist",
      ));

      const privacy = GM_getValue(GH_PRIVACY_KEY, "private");
      const linkedGistId = GM_getValue(GH_GIST_ID_KEY, "");
      wrap.appendChild(settingsRow(
        "Gist visibility",
        makeSegmented([{ value: "private", label: "Private" }, { value: "public", label: "Public" }], privacy, (val) => {
          const gistToCheck = GM_getValue(GH_GIST_ID_KEY, "");
          GM_setValue(GH_PRIVACY_KEY, val);
          if (!gistToCheck) return;
          const resetLinkedGist = (msg) => {
            GM_setValue(GH_GIST_ID_KEY, "");
            GM_setValue(GH_GIST_URL_KEY, "");
            showToast(msg);
            renderSettingsView();
          };
          ghDetectGistVisibility(token, gistToCheck)
            .then((actual) => {
              GM_setValue(GH_PRIVACY_KEY, val);
              if (actual === val) return showToast(`This gist is already ${val} - nothing to change`);
              resetLinkedGist(`Visibility changed - a new ${val} gist will be created on next backup`);
            })
            .catch(() => resetLinkedGist("Visibility changed - a new gist will be created on next backup"));
        }),
        "Detected from the linked gist. GitHub can't change visibility later, so switching creates a new gist",
      ));

      if (linkedGistId && !_visibilityChecked.has(linkedGistId)) {
        _visibilityChecked.add(linkedGistId);
        ghDetectGistVisibility(token, linkedGistId)
          .then((actual) => { if (actual && actual !== privacy) renderSettingsView(); })
          .catch(() => _visibilityChecked.delete(linkedGistId));
      }

      const backupNowBtn = makeBtn("Backup now", "flex:1;text-align:center;padding:6px", () =>
        withBusyBtn(backupNowBtn, "Backing up...", () =>
          performGistBackup()
            .then(() => { showToast("Backup complete!"); renderSettingsView(); })
            .catch((err) => reportError("Gist backup", err)),
        ),
      );
      const restoreBtn = makeBtn("Restore from Gist", "flex:1;text-align:center;padding:6px", () => {
        const gistId = GM_getValue(GH_GIST_ID_KEY, "");
        if (!gistId) return showToast("No backup gist linked yet - run a backup first");
        withBusyBtn(restoreBtn, "Restoring...", () =>
          ghGetGistContent(token, gistId)
            .then((data) => showToast(`Restored ${mergeAndRefreshFavorites(data).added} maps from Gist backup`))
            .catch((err) => reportError("Gist restore", err)),
        );
      });
      if (!GM_getValue(GH_GIST_ID_KEY, "")) restoreBtn.style.opacity = "0.5";

      wrap.appendChild(el("div", { css: "display:flex;gap:6px;margin-top:10px" }, backupNowBtn, restoreBtn));
      appendGistFetchBlock(token, scheduleAutoBackup);

      const gistUrl = GM_getValue(GH_GIST_URL_KEY, "");
      const lastSync = GM_getValue(GH_LAST_SYNC_KEY, 0);
      wrap.appendChild(el(
        "div",
        { css: "font-size:10px;color:var(--osu-fav-muted);margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:8px" },
        el("span", { text: lastSync ? "Last synced " + formatDate(new Date(lastSync).toISOString()) : "Not yet synced" }),
        gistUrl ? el("a", { href: gistUrl, target: "_blank", text: "View on GitHub →", css: "color:var(--osu-fav-accent);text-decoration:none;flex-shrink:0" }) : null,
      ));
    }

    wrap.appendChild(divider());

    // ── Local Profiles integration ──
    wrap.appendChild(sectionLabel("osu! local profiles"));
    wrap.appendChild(hintBox({
      text: "Transfer beatmap favorites between this userscript and the active Local Profiles profile. The connection stays on this computer.",
    }));
    const localProfilesUrl = styledInput({
      type: "url",
      value: GM_getValue(LOCAL_PROFILES_URL_KEY, LOCAL_PROFILES_DEFAULT_URL),
      placeholder: LOCAL_PROFILES_DEFAULT_URL,
      css: "width:100%;box-sizing:border-box;font-size:11px;margin:2px 0 6px",
    });
    const saveLocalProfilesUrl = () => {
      try {
        const normalized = normalizeLocalProfilesUrl(localProfilesUrl.value);
        GM_setValue(LOCAL_PROFILES_URL_KEY, normalized);
        localProfilesUrl.value = normalized;
        return normalized;
      } catch (error) {
        showToast(error.message);
        throw error;
      }
    };
    localProfilesUrl.addEventListener("change", () => {
      try {
        saveLocalProfilesUrl();
        renderSettingsView();
      } catch (_) {}
    });
    wrap.appendChild(localProfilesUrl);

    let localProfilesRunning = false;
    let localProfilesConnected = GM_getValue(LOCAL_PROFILES_CONNECTED_KEY, null);
    const disconnectLocalProfiles = () => {
      localProfilesConnected = false;
      GM_setValue(LOCAL_PROFILES_CONNECTED_KEY, false);
      GM_setValue(LOCAL_PROFILES_AUTO_SYNC_KEY, false);
      showToast("Disconnected from local profiles");
      setLocalProfilesStatus();
      renderSettingsView();
    };
    const localProfilesStatus = makeStatusRow("Checking Local Profiles...", null);
    const localProfilesStatusDot = localProfilesStatus.querySelector(".olf-dot");
    const localProfilesStatusText = localProfilesStatus.querySelector("span:last-of-type");
    const localProfilesActionBtn = el("button", { type: "button", cls: "olf-btn", text: "Connect to local profiles", on: { click: () => {
      if (localProfilesConnected === true) {
        disconnectLocalProfiles();
        return;
      }
      let baseUrl;
      try { baseUrl = saveLocalProfilesUrl(); } catch (_) { return; }
      withBusyBtn(localProfilesActionBtn, "Connecting...", async () => {
        localProfilesRunning = await localProfilesIsRunning(baseUrl);
        if (localProfilesRunning) {
          localProfilesConnected = true;
          GM_setValue(LOCAL_PROFILES_CONNECTED_KEY, true);
          showToast("Connected to local profiles");
        } else showToast("Local Profiles is not running");
        setLocalProfilesStatus();
      });
    } } });
    localProfilesStatus.appendChild(localProfilesActionBtn);
    wrap.appendChild(localProfilesStatus);

    const setLocalProfilesStatus = () => {
      const connected = localProfilesConnected === true;
      localProfilesStatusText.textContent = connected
        ? (localProfilesRunning ? "Connected to local profiles" : "Connected to local profiles · server is not running")
        : (localProfilesRunning ? "Local Profiles is running" : "Not connected to local profiles");
      localProfilesStatusText.style.color = connected && localProfilesRunning ? "var(--osu-fav-text)" : "var(--osu-fav-muted)";
      localProfilesStatusDot.style.background = connected && localProfilesRunning
        ? "#4caf50"
        : localProfilesRunning ? "#d6a64b" : "var(--osu-fav-muted)";
      localProfilesActionBtn.textContent = connected ? "Disconnect" : "Connect to local profiles";
      localProfilesActionBtn.disabled = false;
    };
    let checkingLocalProfiles = false;
    const checkLocalProfiles = async () => {
      if (checkingLocalProfiles || !settingsView.isConnected || settingsView.style.display === "none") return;
      checkingLocalProfiles = true;
      try {
        const baseUrl = GM_getValue(LOCAL_PROFILES_URL_KEY, LOCAL_PROFILES_DEFAULT_URL);
        localProfilesRunning = await localProfilesIsRunning(baseUrl);
        if (localProfilesConnected === null && localProfilesRunning) {
          localProfilesConnected = true;
          GM_setValue(LOCAL_PROFILES_CONNECTED_KEY, true);
        }
        setLocalProfilesStatus();
      } finally {
        checkingLocalProfiles = false;
      }
    };
    void checkLocalProfiles();
    const localProfilesPoll = setInterval(checkLocalProfiles, 5000);
    settingsView.addEventListener("osu-fav-settings-teardown", () => clearInterval(localProfilesPoll), { once: true });

    const transferButtons = el("div", { css: "display:flex;gap:6px;margin-top:10px" });
    const pullLocalProfilesBtn = makeFullBtn("Import favorites from Profiles", "flex:1;min-width:0;text-align:center;padding:6px", () => {
      let baseUrl;
      try { baseUrl = saveLocalProfilesUrl(); } catch (_) { return; }
      withBusyBtn(pullLocalProfilesBtn, "Importing...", () =>
        localProfilesFavoriteIds(baseUrl).then((ids) => {
          const existingIds = new Set(Object.keys(getFavorites()));
          const records = Object.fromEntries(ids.map((id) => [id, { id, favourited_at: new Date().toISOString() }]));
          const { added } = mergeAndRefreshFavorites(records);
          const missingMetadata = ids.filter((id) => !existingIds.has(id) && getFavorites()[id] && !getFavorites()[id].metadata_enriched);
          if (missingMetadata.length) {
            addManyToEnrichQueue(missingMetadata);
            ensureEnrichDrainerRunning();
          }
          showToast(`Imported ${added} favorites from Local Profiles`);
        }).catch((error) => reportError("Local Profiles import", error)),
      );
    });
    const pushLocalProfilesBtn = makeFullBtn("Send favorites to Profiles", "flex:1;min-width:0;text-align:center;padding:6px", () => {
      let baseUrl;
      try { baseUrl = saveLocalProfilesUrl(); } catch (_) { return; }
      withBusyBtn(pushLocalProfilesBtn, "Sending...", () =>
        localProfilesImportFavoriteIds(Object.keys(getFavorites()), baseUrl).then(({ added, total }) => {
          showToast(`Sent ${added} new favorites to Local Profiles (${total} total)`);
        }).catch((error) => reportError("Local Profiles export", error)),
      );
    });
    transferButtons.append(pullLocalProfilesBtn, pushLocalProfilesBtn);
    wrap.appendChild(transferButtons);
    wrap.appendChild(settingsRow(
      "Sync favorite changes automatically",
      makeToggleSwitch(GM_getValue(LOCAL_PROFILES_AUTO_SYNC_KEY, false), (on) => {
        GM_setValue(LOCAL_PROFILES_AUTO_SYNC_KEY, on);
        showToast(on ? "New favorite changes will sync to Local Profiles" : "Automatic Local Profiles sync disabled");
      }),
      "Adds and removes are sent to the active Local Profiles profile. Existing favorites are transferred with the buttons above.",
    ));

    wrap.appendChild(divider());

    // ── Backup & Restore (Export / Import) ──
    wrap.appendChild(sectionLabel("Backup & Restore"));
    wrap.appendChild(makeFilePickerRow(
      "Export JSON",
      "Import JSON",
      ".json",
      () => downloadJson(`osu-favorites-${new Date().toISOString().slice(0, 10)}.json`, serializeFavorites(getFavorites()), "Exported!"),
      (parsed) => {
        const { added, total } = mergeAndRefreshFavorites(parsed);
        scheduleAutoBackup();
        showToast(`Added ${added}. Total: ${total}`);
      },
      "Import backup",
    ));

    const collectionBackupUser = () => {
      let name = "";
      try { name = JSON.parse(document.getElementById("json-current-user")?.textContent || "{}")?.username || ""; } catch (_) {}
      name = name || GM_getValue(OSU_API_USERNAME_KEY, "") || GM_getValue(GH_USERNAME_KEY, "") || "local";
      return String(name).trim().replace(/[\\/:*?"<>|]+/g, "_") || "local";
    };

    wrap.appendChild(makeFilePickerRow(
      "Backup Collections",
      "Import Collections",
      ".json,application/json",
      () => downloadJson(`collections-${collectionBackupUser()}.json`, JSON.stringify(getCollections(), null, 2), "Collections backed up!"),
      (parsed) => {
        const imported = parseImportedCollections(parsed);
        const collections = { ...getCollections() };
        const importedMapIds = new Set();
        const byName = new Map(Object.entries(collections).map(([id, col]) => [String(col?.name || "").trim().toLowerCase(), id]));
        let added = 0, merged = 0;

        for (const { id: sourceId, record } of imported) {
          record.ids.forEach((id) => importedMapIds.add(id));
          const nameKey = record.name.toLowerCase();
          const existingId = byName.get(nameKey);
          if (existingId && collections[existingId]) {
            const existingIds = Array.isArray(collections[existingId].ids) ? collections[existingId].ids.map(String).filter(isValidBeatmapsetId) : [];
            const combined = [...new Set([...existingIds, ...record.ids])];
            if (combined.length > COLLECTION_LIMITS.mapsPerCollection) {
              throw new Error(`Collection "${record.name}" would exceed ${COLLECTION_LIMITS.mapsPerCollection} beatmaps`);
            }
            if (combined.length !== existingIds.length) merged++;
            collections[existingId] = createCollectionRecord(collections[existingId].name, combined, collections[existingId].created);
            continue;
          }
          let id = String(sourceId || "");
          while (!id || collections[id] || ["__proto__", "constructor", "prototype"].includes(id)) {
            id = "col_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
          }
          collections[id] = record;
          byName.set(nameKey, id);
          added++;
        }

        const favorites = { ...getFavorites() };
        const idsToEnrich = [];
        for (const id of importedMapIds) {
          if (!favorites[id]) {
            favorites[id] = createFavoriteRecord({
              id,
              url: "https://osu.ppy.sh/beatmapsets/" + id,
              preview: "https://b.ppy.sh/preview/" + id + ".mp3",
              favourited_at: new Date().toISOString(),
              metadata_enriched: false,
            });
            idsToEnrich.push(id);
          } else if (!favorites[id].metadata_enriched) {
            idsToEnrich.push(id);
          }
        }
        if (idsToEnrich.length) {
          setFavorites(favorites);
          addManyToEnrichQueue(idsToEnrich);
          updateFloatingHeart();
          scheduleAutoBackup();
          ensureEnrichDrainerRunning();
        }
        setCollections(collections);
        updateCollectionsBtn();
        renderList();
        showToast(
          `Imported ${added} collection${added === 1 ? "" : "s"}${merged ? `; merged ${merged}` : ""}` +
            (idsToEnrich.length ? `; resolving ${idsToEnrich.length} map${idsToEnrich.length === 1 ? "" : "s"} in background` : ""),
        );
      },
      "Import collections",
    ));

    wrap.appendChild(divider());

    // ── Download Mirrors ──
    wrap.appendChild(sectionLabel("Download Mirrors"));
    wrap.appendChild(hintBox({
      css: "margin-bottom:4px",
      text: "osu!'s own download requires being signed in, and some maps have downloads disabled entirely. Enable mirrors below to download anyway - they're offered on the Download button in this panel and injected on beatmap pages.",
    }));
    MIRRORS.forEach((m) => wrap.appendChild(settingsRow(m.label, makeToggleSwitch(isMirrorEnabled(m), (on) => GM_setValue(m.settingKey, on)))));
    wrap.appendChild(settingsRow(
      "Default download mirror",
      makeDropdown([{ value: "", label: "Not set - show options" }, ...getAllDownloadDestinations().map((d) => ({ value: d.key, label: d.label }))], GM_getValue(DL_DEFAULT_MIRROR_KEY, ""), (v) => GM_setValue(DL_DEFAULT_MIRROR_KEY, v)),
      "Skips the dropdown and downloads straight from this source. Falls back to showing the dropdown if it's disabled or unavailable (e.g. Official while signed out).",
    ));
    wrap.appendChild(settingsRow(
      "Preferred video option",
      makeSegmented([{ value: "video", label: "With video" }, { value: "novideo", label: "No video" }], GM_getValue(DL_VIDEO_PREF_KEY, "video"), (v) => GM_setValue(DL_VIDEO_PREF_KEY, v)),
      "Only reorders - every option stays available in the dropdown",
    ));
    wrap.appendChild(settingsRow(
      "Preferred source order",
      makeSegmented([{ value: "official", label: "Official first" }, { value: "mirrors", label: "Mirrors first" }], GM_getValue(DL_SOURCE_PREF_KEY, "official"), (v) => GM_setValue(DL_SOURCE_PREF_KEY, v)),
      "Guests always see mirrors first - Official won't work without signing in",
    ));

    wrap.appendChild(divider());

    // ── Music Playback ──
    wrap.appendChild(sectionLabel("Music Playback"));
    wrap.appendChild(hintBox({
      css: "margin-bottom:4px",
      text: "The ▶ preview button in this panel plays osu!'s own ~10s clip by default. Hinamizawa's music mirror streams the full track instead whenever it has one cached, and falls back to that same clip automatically when it doesn't.",
    }));
    const fullSongSubtitle = document.createDocumentFragment();
    fullSongSubtitle.append("Streams from ", hover.props(
      el("a", { href: "https://mirror.hinamizawa.ai", target: "_blank", rel: "noopener", text: "mirror.hinamizawa.ai" }),
      { textDecoration: "underline" },
      { textDecoration: "none" },
    ));
    [
      ["Full-length previews", fullSongPreviewsEnabled(), PREVIEW_FULLSONG_KEY, fullSongSubtitle],
      ["Loop track", musicLoopEnabled(), MUSIC_LOOP_KEY, "Replays the current song instead of stopping when it ends"],
      ["Autoplay", musicAutoNextEnabled(), MUSIC_AUTONEXT_KEY, "Plays the next favorite automatically when a track ends - ignored while Loop track is on"],
      ["Shuffle", musicShuffleEnabled(), MUSIC_SHUFFLE_KEY, "Picks the next favorite at random instead of going in list order"],
    ].forEach(([label, init, key, sub]) => wrap.appendChild(settingsRow(label, makeToggleSwitch(init, (on) => GM_setValue(key, on)), sub)));

    wrap.appendChild(settingsRow(
      "Preview volume",
      makeSlider(musicVolumePct(), (frac) => {
        GM_setValue(MUSIC_VOLUME_KEY, Math.round(frac * 100));
        if (window._osuFavAudio) window._osuFavAudio.volume = frac;
      }),
      "Applies to both the panel's preview player and the Now Playing bar",
    ));

    wrap.appendChild(divider());

    // ── Media Cache ──
    wrap.appendChild(sectionLabel("Media Cache"));
    wrap.appendChild(hintBox({
      css: "margin-bottom:4px",
      text: 'Background covers and preview clips are stored locally so reloading the page or reopening the panel doesn\'t re-request them. Songs are written as they stream, so a track that was interrupted half-way resumes instead of downloading again; a fully cached song then plays from disk with no network request at all. "Never" turns this off entirely; "Always" keeps a cached copy until you clear it below, or until the size limit is reached (the oldest copies are dropped first).',
    }));

    const makeNumberRow = (label, min, step, initial, fallback, onCommit) => {
      const inp = el("input", {
        type: "number",
        value: String(initial),
        attrs: { min: String(min), step: String(step) },
        css: "width:70px;background:var(--osu-fav-panel-bg);border:1px solid var(--osu-fav-border);border-radius:3px;color:var(--osu-fav-text);font-size:10px;font-family:inherit;padding:4px 6px;flex-shrink:0",
        on: {
          change: () => {
            const n = Math.max(min, Math.round(Number(inp.value) || fallback));
            inp.value = String(n);
            onCommit(n);
          },
        },
      });
      return settingsRow(label, inp);
    };

    wrap.appendChild(settingsRow(
      "Cache duration",
      makeDropdown(
        [
          ["custom", "Custom..."], ["30min", "30 minutes"], ["1h", "1 hour"], ["6h", "6 hours"], ["12h", "12 hours"],
          ["24h", "24 hours"], ["1week", "1 week"], ["1month", "1 month"], ["always", "Always"], ["never", "Never"],
        ].map(([value, label]) => ({ value, label })),
        cacheDurationMode(),
        (v) => { GM_setValue(CACHE_DURATION_KEY, v); renderSettingsView(); },
      ),
      "How long a cached cover/preview stays valid before it's re-fetched",
    ));
    if (cacheDurationMode() === "custom") {
      wrap.appendChild(makeNumberRow("Custom duration (minutes)", 1, 1, cacheCustomMinutes(), 60, (n) => GM_setValue(CACHE_CUSTOM_MINUTES_KEY, n)));
    }

    const cacheStatsText = el("div", { css: "font-size:10px;color:var(--osu-fav-muted);margin:4px 0 8px", text: "Checking cache size…" });
    const refreshCacheStats = () => cacheStats().then(({ count, bytes, partialBytes }) => {
      const partial = partialBytes ? ` (+${formatCacheBytes(partialBytes)} in progress)` : "";
      cacheStatsText.textContent = count || partialBytes ? `${count} item${count === 1 ? "" : "s"} cached, ${formatCacheBytes(bytes)}${partial}` : "Nothing cached yet";
    });

    wrap.appendChild(settingsRow(
      "Cache size limit",
      makeDropdown(
        [
          ["custom", "Custom..."], ["100mb", "100 MB"], ["250mb", "250 MB"], ["512mb", "512 MB"],
          ["1gb", "1 GB"], ["2gb", "2 GB"], ["5gb", "5 GB"], ["unlimited", "Unlimited"],
        ].map(([value, label]) => ({ value, label })),
        cacheSizeMode(),
        (v) => { GM_setValue(CACHE_SIZE_KEY, v); pruneMediaCache(true).then(refreshCacheStats); renderSettingsView(); },
      ),
      "When the cache grows past this, the oldest copies are removed first",
    ));
    if (cacheSizeMode() === "custom") {
      wrap.appendChild(makeNumberRow("Custom size limit (MB)", 10, 10, cacheSizeCustomMb(), 512, (n) => {
        GM_setValue(CACHE_SIZE_CUSTOM_MB_KEY, n);
        pruneMediaCache(true).then(refreshCacheStats);
      }));
    }

    wrap.appendChild(cacheStatsText);
    refreshCacheStats();
    const clearCacheBtn = makeFullBtn("Clear cache", "", () =>
      withBusyBtn(clearCacheBtn, "Clearing…", () =>
        cacheClearAll().then(() => { cacheStatsText.textContent = "Nothing cached yet"; }),
      ),
    );
    wrap.appendChild(clearCacheBtn);

    wrap.appendChild(divider());

    // ── Appearance ──
    wrap.appendChild(sectionLabel("Appearance"));
    const theme = getThemeSettings();
    wrap.appendChild(makeStylePreviews(
      [["neo", "Neo"], ["modern", "Modern"], ["classic", "Classic"]].map(([value, label]) => ({ value, label, palette: getThemePalette(value) })),
      theme.style,
      (style) => { GM_setValue(THEME_STYLE_KEY, style); applyTheme(); updateFloatingHeart(); renderSettingsView(); },
    ));
    wrap.appendChild(settingsRow("Accent color", makeColorInput(settingsView, theme.accent, (hex) => { GM_setValue(THEME_ACCENT_KEY, hex); applyTheme(); })));
    wrap.appendChild(settingsRow("Heart fill color", makeColorInput(settingsView, theme.heartColor, (hex) => { GM_setValue(THEME_HEART_KEY, hex); applyTheme(); }), "Independent of accent - keeps our heart distinct from osu!'s own"));

    [
      ["Play button idle opacity", theme.idleOpacity, THEME_IDLE_OPACITY_KEY],
      ["Cover dim on idle", theme.idleDim, THEME_IDLE_DIM_KEY, "Baseline darkening on cover art before you hover - 0 leaves it untouched"],
      ["Cover dim on hover", theme.hoverDim, THEME_HOVER_DIM_KEY],
      ["Play button active opacity", theme.activeOpacity, THEME_ACTIVE_OPACITY_KEY],
    ].forEach(([label, val, key, sub]) =>
      wrap.appendChild(settingsRow(label, makeSlider(Math.round(val * 100), (v) => { GM_setValue(key, v); applyTheme(); }), sub)),
    );

    wrap.appendChild(makeFullBtn("Reset appearance to defaults", "margin-top:6px", () => {
      [
        [THEME_STYLE_KEY, THEME_DEFAULTS.style], [THEME_ACCENT_KEY, THEME_DEFAULTS.accent],
        [THEME_HEART_KEY, THEME_DEFAULTS.heartColor], [THEME_IDLE_OPACITY_KEY, THEME_DEFAULTS.idleOpacity],
        [THEME_IDLE_DIM_KEY, THEME_DEFAULTS.idleDim], [THEME_HOVER_DIM_KEY, THEME_DEFAULTS.hoverDim],
        [THEME_ACTIVE_OPACITY_KEY, THEME_DEFAULTS.activeOpacity],
      ].forEach(([k, v]) => GM_setValue(k, v));
      applyTheme();
      updateFloatingHeart();
      renderSettingsView();
    }));

    wrap.appendChild(divider());

    // ── Library Maintenance ──
    wrap.appendChild(sectionLabel("Library Maintenance"));
    wrap.appendChild(hintBox({
      text: "Re-fetches full metadata - tags, source, genre, language, BPM, status, cover - for every favorited map. Useful if fields look stale or were saved in an older, differently-formatted version. Runs one map at a time to respect osu!'s rate limits.",
    }));
    const currentFavorites = getFavorites();
    const queueLen = getEnrichQueue().filter((id) => currentFavorites[id] && !currentFavorites[id].metadata_enriched).length;
    if (queueLen > 0) {
      wrap.appendChild(el("div", {
        css: "font-size:10px;color:var(--osu-fav-accent);line-height:1.5;margin-bottom:8px",
        text: `${queueLen} map${queueLen === 1 ? "" : "s"} missing genre/tags/language - filling in automatically in the background as you browse (no need to run the button below for these).`,
      }));
    }
    const reenrichBtn = hover.accent(
      el("button", {
        id: "osu-fav-reenrich-btn",
        cls: "olf-btn olf-btn-full",
        on: { click: () => (isReenrichRunning() ? cancelGlobalReenrichment() : runGlobalReenrichment()) },
      }),
      () => !isReenrichRunning(),
    );
    wrap.append(
      reenrichBtn,
      el(
        "div",
        { id: "osu-fav-reenrich-progress", css: "display:none;margin-top:8px" },
        el("div", { css: "height:4px;background:var(--osu-fav-border);border-radius:2px;overflow:hidden" }, el("div", { id: "osu-fav-reenrich-bar", css: "height:100%;width:0%;background:var(--osu-fav-accent);border-radius:2px;transition:width .2s" })),
        el("div", { id: "osu-fav-reenrich-text", css: "font-size:10px;color:var(--osu-fav-muted);margin-top:4px;text-align:center" }),
      ),
    );
    updateReenrichmentUI(false, false);

    wrap.appendChild(divider());

    // ── Danger Zone ──
    wrap.appendChild(sectionLabel("Danger Zone"));
    let confirmingRemoveAll = false;
    const idleRemoveCss = "font-size:10px;padding:6px 10px;border:1px solid var(--osu-fav-muted-strong);border-radius:3px;background:color-mix(in srgb, var(--osu-fav-surface) 80%, #000 20%);color:var(--osu-fav-muted-soft);cursor:pointer;width:100%";
    const removeAllBtn = el("button", {
      text: "Remove all favorites",
      css: idleRemoveCss,
      on: {
        click: () => {
          if (!confirmingRemoveAll) {
            confirmingRemoveAll = true;
            removeAllBtn.textContent = "Click again to confirm";
            removeAllBtn.style.cssText = "font-size:10px;padding:6px 10px;border:1px solid #ff4444;border-radius:3px;background:#ff4444;color:#fff;cursor:pointer;width:100%;font-weight:600";
            setTimeout(() => {
              if (!confirmingRemoveAll) return;
              confirmingRemoveAll = false;
              removeAllBtn.textContent = "Remove all favorites";
              removeAllBtn.style.cssText = idleRemoveCss;
            }, 3000);
          } else {
            setFavorites({});
            updateFloatingHeart();
            scheduleAutoBackup();
            renderList();
            showToast("All favorites removed");
            setView(false);
          }
        },
      },
    });
    wrap.appendChild(removeAllBtn);
  }

  return {
    element: settingsView,
    render: renderSettingsView,
    destroy() {
      window.removeEventListener("osu-local-favorites:gm-change", onGMChange);
      settingsView.dispatchEvent(new Event("osu-fav-settings-teardown"));
    },
  };
}
