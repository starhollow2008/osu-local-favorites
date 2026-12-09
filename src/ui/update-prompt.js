import { GM_getValue } from "../core/gm-shim.js";
import { createUpdateCard } from "./update-card.js";

// ═══ Update prompt UI ═══
// Shown on page load when a new version is detected and the panel isn't open.
// Reuses the same palette as the panel so it looks consistent.
export function showUpdatePrompt(latestVersion) {
  const dismissed = GM_getValue("osu_dismissed_version", "");
  if (dismissed === latestVersion) return;
  if (document.getElementById("osu-local-update-prompt")) return;

  // Inject slide-in keyframe if not already present
  if (!document.getElementById("osu-fav-panel-style")) {
    const s = document.createElement("style");
    s.id = "osu-fav-panel-style";
    s.textContent =
      "#osu-fav-list::-webkit-scrollbar{width:4px}" +
      "#osu-fav-list::-webkit-scrollbar-thumb{background:var(--osu-fav-border);border-radius:2px}" +
      "#osu-fav-list::-webkit-scrollbar-thumb:hover{background:var(--osu-fav-accent)}" +
      "@keyframes osuFavSlideDown{from{max-height:0;opacity:0;overflow:hidden}to{max-height:50px;opacity:1}}" +
      "@keyframes osuFavSlideUp{from{transform:translateY(16px);opacity:0}to{transform:translateY(0);opacity:1}}";
    document.head.appendChild(s);
  }

  const modal = document.createElement("div");
  modal.id = "osu-local-update-prompt";
  // Matches panel: dark background, border and shadow.
  Object.assign(modal.style, {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    zIndex: "100002",
    width: "300px",
    background: "var(--osu-fav-panel-bg)",
    border: "1px solid var(--osu-fav-border)",
    borderRadius: "4px",
    color: "var(--osu-fav-text)",
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: "13px",
    boxShadow: "0 4px 24px rgba(0,0,0,0.6)",
    overflow: "hidden",
    animation: "osuFavSlideUp 0.25s ease-out",
  });

  modal.appendChild(createUpdateCard(latestVersion, {
    compact: true,
    onDismiss: () => modal.remove(),
    onUpdate: () => modal.remove(),
  }));
  document.body.appendChild(modal);
}

