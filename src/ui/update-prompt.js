import { GM_getValue, GM_setValue } from "../core/gm-shim.js";
import { UPDATE_SCRIPT_URL } from "../data/version-check.js";
import { el, ensurePanelStyles, hover } from "./dom.js";

// ═══ Update prompt & card UI ═══
export function createUpdateCard(latestVersion, { compact = false, onDismiss = () => {}, onUpdate = () => {} } = {}) {
  const pad = compact ? "8px" : "10px";
  const dismiss = () => {
    GM_setValue("osu_dismissed_version", latestVersion);
    onDismiss();
  };

  const close = hover.props(
    el("button", {
      type: "button",
      text: "×",
      title: "Dismiss",
      attrs: { "aria-label": "Dismiss update" },
      css: "background:none;border:none;color:#fff;cursor:pointer;font-size:13px;font-weight:bold;padding:0 2px;opacity:0.8;flex-shrink:0",
      on: { click: dismiss },
    }),
    { opacity: "1" },
    { opacity: "0.8" },
  );

  const later = hover.props(
    el("button", {
      type: "button",
      text: "Later",
      css: "font-size:10px;padding:4px 10px;border:1px solid var(--osu-fav-border);border-radius:3px;background:transparent;color:var(--osu-fav-muted-soft);cursor:pointer;font-weight:500",
      on: { click: dismiss },
    }),
    { borderColor: "var(--osu-fav-accent)", color: "var(--osu-fav-accent)" },
    { borderColor: "var(--osu-fav-border)", color: "var(--osu-fav-muted-soft)" },
  );

  const update = hover.props(
    el("button", {
      type: "button",
      text: "Update Now",
      css: "font-size:10px;padding:4px 10px;border:none;border-radius:3px;background:var(--osu-fav-accent);color:var(--osu-fav-accent-contrast, #fff);cursor:pointer;font-weight:600",
      on: { click: () => { window.open(UPDATE_SCRIPT_URL, "_blank"); onUpdate(); } },
    }),
    { background: "var(--osu-fav-accent-dark)" },
    { background: "var(--osu-fav-accent)" },
  );

  return el(
    "div",
    { css: "width:100%;max-width:280px;background:var(--osu-fav-panel-bg);border:1px solid var(--osu-fav-border);border-radius:4px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,0.7);animation:osuFavSlideUp 0.2s ease-out" },
    el(
      "div",
      { css: `background:var(--osu-fav-accent);padding:${pad} 14px;display:flex;align-items:center;justify-content:space-between;gap:8px` },
      el("span", { css: "font-size:12px;font-weight:700;color:var(--osu-fav-accent-contrast, #fff)" }, "Update available - ", el("strong", { text: `v${latestVersion}` })),
      close,
    ),
    el(
      "div",
      { css: `padding:${compact ? "12px 14px" : "14px"};font-size:12px;color:var(--osu-fav-secondary-bright);line-height:1.5` },
      el("strong", { css: "color:var(--osu-fav-text)", text: "osu! Local Favorites" }),
      " has a new version ready. Install it to get the latest fixes and features.",
    ),
    el("div", { css: `display:flex;justify-content:flex-end;gap:6px;padding:${pad} 14px;border-top:1px solid var(--osu-fav-divider);background:var(--osu-fav-surface)` }, later, update),
  );
}

export function showUpdatePrompt(latestVersion) {
  if (GM_getValue("osu_dismissed_version", "") === latestVersion) return;
  if (document.getElementById("osu-local-update-prompt")) return;
  ensurePanelStyles();
  const modal = el("div", {
    id: "osu-local-update-prompt",
    css: 'position:fixed;bottom:20px;right:20px;z-index:100002;width:300px;background:var(--osu-fav-panel-bg);border:1px solid var(--osu-fav-border);border-radius:4px;color:var(--osu-fav-text);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;font-size:13px;box-shadow:0 4px 24px rgba(0,0,0,0.6);overflow:hidden;animation:osuFavSlideUp 0.25s ease-out',
  });
  modal.appendChild(createUpdateCard(latestVersion, { compact: true, onDismiss: () => modal.remove(), onUpdate: () => modal.remove() }));
  document.body.appendChild(modal);
}
