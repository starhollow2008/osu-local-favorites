import { GM_getValue } from "../core/gm-shim.js";

// ═══ Theme & SVG icons ═══
export const THEME_ACCENT_KEY = "osu_theme_accent";
export const THEME_HEART_KEY = "osu_theme_heart_color";
export const THEME_IDLE_OPACITY_KEY = "osu_theme_idle_opacity";
export const THEME_IDLE_DIM_KEY = "osu_theme_idle_dim";
export const THEME_HOVER_DIM_KEY = "osu_theme_hover_dim";
export const THEME_ACTIVE_OPACITY_KEY = "osu_theme_active_opacity";
export const THEME_STYLE_KEY = "osu_theme_style";

export const THEME_DEFAULTS = {
  style: "neo",
  accent: "#ff91bb",
  heartColor: "#ce7698",
  idleOpacity: 0.15,
  idleDim: 0,
  hoverDim: 0.65,
  activeOpacity: 0.8,
};

export const THEME_PALETTES = {
  neo: {
    colors: {
      "panel-bg": "#111", surface: "#1a1a1a", "surface-alt": "#242424", "floating-button-bg": "rgba(17,17,17,0.95)",
      divider: "#222", border: "#333", "border-strong": "#444",
      "muted-strong": "#555", muted: "#666", "muted-soft": "#888",
      secondary: "#999", "secondary-soft": "#aaa", "secondary-bright": "#bbb",
      "text-soft": "#ccc", text: "#ddd", "text-bright": "#eee",
      "header-bg": "#1a1a1a", "header-bg-low": "#1a1a1a", "nav-bg": "#242424", "stats-bg": "#333",
      "surface-soft": "#242424", "bio-box": "#1a1a1a", "mode-active": "#ff91bb",
      "section-bar": "#444", heading: "#ff91bb", label: "#ddd",
      "username-link": "#ff91bb", "login-link": "#ff91bb", "nav-text": "#ddd",
      "chart-line": "#ff91bb", "rank-ss": "#ce7698",
    },
  },
  modern: {
    colors: {
      "panel-bg": "#2a2226", surface: "#382e32", "surface-alt": "#46393f", "floating-button-bg": "#2a2226",
      divider: "#2a2226", border: "#514047", "border-strong": "#6b505c",
      "muted-strong": "#c8b8bf", muted: "#b8a8af", "muted-soft": "#a9959e",
      secondary: "#d9a6bd", "secondary-soft": "#c8b8bf", "secondary-bright": "#ffffff",
      "text-soft": "#ffffff", text: "#ffffff", "text-bright": "#ffffff",
      "header-bg": "#2e1f25", "header-bg-low": "#2e1f25", "nav-bg": "#382e32", "stats-bg": "#46393f",
      "surface-soft": "#46393f", "bio-box": "#382e32", "mode-active": "#514047",
      "section-bar": "#514047", heading: "#ff66ab", label: "#ffffff",
      "username-link": "#ff66ab", "login-link": "#ff66ab", "nav-text": "#e0d5da",
      "chart-line": "#ff66ab", "rank-ss": "#ce1c9d",
    },
  },
  classic: {
    colors: {
      "panel-bg": "#e9e7e9", surface: "#dedbdf", "surface-alt": "#e5e2e6", "floating-button-bg": "#5f5f5f",
      divider: "#d5d1d6", border: "#c5c0c8", "border-strong": "#aaa2ad",
      "muted-strong": "#77717a", muted: "#77717a", "muted-soft": "#918a94",
      secondary: "#625966", "secondary-soft": "#756b79", "secondary-bright": "#514956",
      "text-soft": "#5e5762", text: "#49434d", "text-bright": "#38333c",
      "header-bg": "#817985", "header-bg-low": "#a29aa5", "nav-bg": "#e3dfe4", "stats-bg": "#d3ced5",
      "surface-soft": "#e7e3e8", "bio-box": "#e2dee4", "mode-active": "#d4cdd7",
      "section-bar": "#c9c2cc", heading: "#75647a", label: "#655b6b",
      "username-link": "#625c78", "login-link": "#625c78", "nav-text": "#514a56",
      "chart-line": "#a97863", "rank-ss": "#aa718c",
    },
  },
};

function osuColor(token, fallback) {
  // osu-web defines its palette on body (not :root) as HSL component variables.
  const styles = getComputedStyle(document.body || document.documentElement);
  const components = styles.getPropertyValue(`--hsl-${token}`).trim();
  if (components) return `hsl(${components})`;
  const direct = styles.getPropertyValue(`--osu-colour-${token}`).trim();
  return direct || fallback;
}

export function getThemePalette(style) {
  const palette = THEME_PALETTES[style] || THEME_PALETTES[THEME_DEFAULTS.style];
  if (style !== "modern") return palette;
  const c = palette.colors;
  const link = osuColor("l1", osuColor("h1", c.heading));
  const linkSecondary = osuColor("l2", link);
  const accent = osuColor("h1", link);
  const background = osuColor("b5", c["panel-bg"]);
  const surface = osuColor("b4", c.surface);
  const surfaceAlt = osuColor("b3", c["surface-alt"]);
  const header = osuColor("d4", c["header-bg"]);
  const headerLow = osuColor("d5", osuColor("d3", c["header-bg-low"]));
  const foreground = osuColor("c1", readableTextColor(background));
  const foregroundSecondary = osuColor("c2", foreground);
  const foregroundMuted = osuColor("f1", foregroundSecondary);
  return {
    ...palette,
    colors: {
      ...c,
      "panel-bg": background,
      "floating-button-bg": background,
      surface,
      "surface-alt": surfaceAlt,
      "header-bg": header,
      "header-bg-low": headerLow,
      "nav-bg": surface,
      "stats-bg": surfaceAlt,
      divider: surfaceAlt,
      border: header,
      "border-strong": headerLow,
      heading: link,
      label: foreground,
      "username-link": link,
      "login-link": linkSecondary,
      "nav-text": foreground,
      "text-soft": foregroundSecondary,
      text: foreground,
      "text-bright": foreground,
      secondary: foregroundSecondary,
      "secondary-soft": foregroundSecondary,
      "secondary-bright": foreground,
      muted: foregroundMuted,
      "muted-soft": foregroundMuted,
      "muted-strong": foregroundSecondary,
      "chart-line": link,
      "mode-active": accent,
      "section-bar": surfaceAlt,
      "rank-ss": osuColor("h2", accent),
      "surface-contrast": readableTextColor(surface),
    },
  };
}

function darkenHex(hex, amount = 0.25) {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!m) return hex;
  const rgb = [1, 2, 3].map((i) => Math.max(0, Math.min(255, Math.round(parseInt(m[i], 16) * (1 - amount)))));
  return "#" + rgb.map((n) => n.toString(16).padStart(2, "0")).join("");
}

function readableTextColor(background) {
  if (!document.body) return "#fff";
  const probe = document.createElement("span");
  probe.style.cssText = `position:absolute;visibility:hidden;color:${background}`;
  document.body.appendChild(probe);
  const match = getComputedStyle(probe).color.match(/[\d.]+/g);
  probe.remove();
  if (!match || match.length < 3) return "#fff";
  const channels = match.slice(0, 3).map((v) => {
    const n = Number(v) / 255;
    return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  const whiteContrast = 1.05 / (luminance + 0.05);
  const blackContrast = (luminance + 0.05) / 0.05;
  return blackContrast >= whiteContrast ? "#111" : "#fff";
}

export function getThemeSettings() {
  const storedStyle = GM_getValue(THEME_STYLE_KEY, THEME_DEFAULTS.style);
  return {
    style: Object.prototype.hasOwnProperty.call(THEME_PALETTES, storedStyle) ? storedStyle : THEME_DEFAULTS.style,
    accent: GM_getValue(THEME_ACCENT_KEY, THEME_DEFAULTS.accent),
    heartColor: GM_getValue(THEME_HEART_KEY, THEME_DEFAULTS.heartColor),
    idleOpacity: GM_getValue(THEME_IDLE_OPACITY_KEY, THEME_DEFAULTS.idleOpacity),
    idleDim: GM_getValue(THEME_IDLE_DIM_KEY, THEME_DEFAULTS.idleDim),
    hoverDim: GM_getValue(THEME_HOVER_DIM_KEY, THEME_DEFAULTS.hoverDim),
    activeOpacity: GM_getValue(THEME_ACTIVE_OPACITY_KEY, THEME_DEFAULTS.activeOpacity),
  };
}

export function applyTheme() {
  const t = getThemeSettings();
  const root = document.documentElement.style;
  const palette = getThemePalette(t.style);
  for (const [name, value] of Object.entries(palette.colors)) {
    root.setProperty(`--osu-fav-${name}`, value);
  }
  root.setProperty("--osu-fav-button-bg", "color-mix(in srgb, var(--osu-fav-surface-alt) 75%, #000 25%)");
  const siteAccent = t.style === "modern" ? palette.colors.heading : t.accent;
  const accent = t.style === "modern" && t.accent === THEME_DEFAULTS.accent ? siteAccent : t.accent;
  root.setProperty("--osu-fav-accent", accent);
  root.setProperty("--osu-fav-accent-dark", darkenHex(accent));
  root.setProperty("--osu-fav-accent-contrast", readableTextColor(accent));
  root.setProperty("--osu-fav-heart-color", t.heartColor);
  root.setProperty("--osu-fav-idle-opacity", t.idleOpacity);
  root.setProperty("--osu-fav-idle-dim", t.idleDim);
  root.setProperty("--osu-fav-hover-dim", t.hoverDim);
  root.setProperty("--osu-fav-active-opacity", t.activeOpacity);
}

export function heartIcon(filled, size = 26) {
  return `<i class="${filled ? "fa-solid" : "fa-regular"} fa-heart" style="font-size:${size}px;color:var(--osu-fav-heart-color)" aria-hidden="true"></i>`;
}
const faIcon = (name, size) => `<i class="fa-solid ${name}" style="font-size:${size}px" aria-hidden="true"></i>`;
export const playIcon = (size = 11) => faIcon("fa-play", size);
export const pauseIcon = (size = 11) => faIcon("fa-pause", size);
export const prevIcon = (size = 14) => faIcon("fa-backward-step", size);
export const nextIcon = (size = 14) => faIcon("fa-forward-step", size);
export const shuffleIcon = (size = 14) => faIcon("fa-shuffle", size);
export const loopIcon = (size = 14) => faIcon("fa-repeat", size);
