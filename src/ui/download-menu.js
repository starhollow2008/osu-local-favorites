import { GM_getValue } from "../core/gm-shim.js";
import { DL_SOURCE_PREF_KEY, DL_VIDEO_PREF_KEY, MIRRORS, isLoggedIn, isMirrorEnabled } from "../data/mirrors.js";
import { el, hover } from "./dom.js";
import { createPopupMenu } from "./popup-menu.js";

// ═══ Download options & popover menu ═══
export function buildDownloadOptions(id) {
  const videoPref = GM_getValue(DL_VIDEO_PREF_KEY, "video");
  const sourcePref = GM_getValue(DL_SOURCE_PREF_KEY, "official");
  const loggedIn = isLoggedIn();

  const officialEntries = loggedIn
    ? [
        { label: "Official Download", url: `https://osu.ppy.sh/beatmapsets/${id}/download` },
        { label: "Official Download (no video)", url: `https://osu.ppy.sh/beatmapsets/${id}/download?noVideo=1` },
      ]
    : [{ label: "Official Download (requires sign-in)", url: `https://osu.ppy.sh/beatmapsets/${id}/download` }];
  if (loggedIn && videoPref === "novideo") officialEntries.reverse();

  const mirrorEntries = [];
  MIRRORS.forEach((m) => {
    if (!isMirrorEnabled(m)) return;
    const variants = m.variants(id);
    if (videoPref === "novideo" && variants.length > 1) variants.reverse();
    mirrorEntries.push(...variants);
  });

  if (!loggedIn || sourcePref === "mirrors") return [...mirrorEntries, ...officialEntries];
  return [...officialEntries, ...mirrorEntries];
}

export function showDownloadMenu(anchorEl, beatmapId) {
  const popup = createPopupMenu(anchorEl, "osu-fav-dl-menu", "min-width:180px;max-width:240px;");
  if (!popup) return;
  const { menu, cleanup, show } = popup;
  const options = buildDownloadOptions(beatmapId);

  if (!options.length) {
    menu.appendChild(el("div", { css: "font-size:11px;color:var(--osu-fav-muted);padding:8px 10px;line-height:1.4", text: "No download source available - enable a mirror in Settings." }));
  } else {
    options.forEach((opt) => {
      const row = hover.props(
        el("a", {
          cls: "olf-menu-row",
          css: "display:block;overflow:hidden;text-overflow:ellipsis",
          href: opt.url,
          target: "_blank",
          rel: "noopener",
          text: opt.label,
          on: { click: cleanup },
        }),
        { background: "var(--osu-fav-accent)", color: "var(--osu-fav-accent-contrast, #fff)" },
        { background: "transparent", color: "var(--osu-fav-text)" },
      );
      menu.appendChild(row);
    });
  }
  show();
}
