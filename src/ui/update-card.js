import { GM_setValue } from "../core/gm-shim.js";
import { hover } from "./hover.js";

const UPDATE_SCRIPT_URL = "https://github.com/starhollow2008/osu-local-favorites/raw/refs/heads/main/dist/osu-local-favorites.user.js";

// Shared content for the page-level prompt and the panel overlay. Containers
// own placement and dismissal; this builder owns the card's content and UI.
export function createUpdateCard(latestVersion, { compact = false, onDismiss = () => {}, onUpdate = () => {} } = {}) {
  const card = document.createElement("div");
  card.style.cssText =
    "width:100%;max-width:280px;background:var(--osu-fav-panel-bg);border:1px solid var(--osu-fav-border);" +
    "border-radius:4px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,0.7);animation:osuFavSlideUp 0.2s ease-out";

  const accent = document.createElement("div");
  accent.style.cssText =
    `background:var(--osu-fav-accent);padding:${compact ? "8px" : "10px"} 14px;` +
    "display:flex;align-items:center;justify-content:space-between;gap:8px";

  const heading = document.createElement("span");
  heading.style.cssText = "font-size:12px;font-weight:700;color:#fff";
  heading.append("Update available - ");
  const version = document.createElement("strong");
  version.textContent = `v${latestVersion}`;
  heading.appendChild(version);

  const close = document.createElement("button");
  close.type = "button";
  close.textContent = "×";
  close.title = "Dismiss";
  close.setAttribute("aria-label", "Dismiss update");
  close.style.cssText =
    "background:none;border:none;color:#fff;cursor:pointer;font-size:13px;" +
    "font-weight:bold;padding:0 2px;opacity:0.8;flex-shrink:0";
  hover.props(close, { opacity: "1" }, { opacity: "0.8" });
  close.addEventListener("click", () => {
    GM_setValue("osu_dismissed_version", latestVersion);
    onDismiss();
  });
  accent.append(heading, close);

  const body = document.createElement("div");
  body.style.cssText =
    `padding:${compact ? "12px 14px" : "14px"};font-size:12px;` +
    "color:var(--osu-fav-secondary-bright);line-height:1.5";
  const appName = document.createElement("strong");
  appName.style.color = "var(--osu-fav-text)";
  appName.textContent = "osu! Local Favorites";
  body.append(appName, " has a new version ready. Install it to get the latest fixes and features.");

  const footer = document.createElement("div");
  footer.style.cssText =
    `display:flex;justify-content:flex-end;gap:6px;padding:${compact ? "8px" : "10px"} 14px;` +
    "border-top:1px solid var(--osu-fav-divider);background:var(--osu-fav-surface)";

  const later = document.createElement("button");
  later.type = "button";
  later.textContent = "Later";
  later.style.cssText =
    "font-size:10px;padding:4px 10px;border:1px solid var(--osu-fav-border);border-radius:3px;" +
    "background:transparent;color:var(--osu-fav-muted-soft);cursor:pointer;font-weight:500";
  hover.props(
    later,
    { borderColor: "var(--osu-fav-accent)", color: "var(--osu-fav-accent)" },
    { borderColor: "var(--osu-fav-border)", color: "var(--osu-fav-muted-soft)" },
  );
  later.addEventListener("click", () => {
    GM_setValue("osu_dismissed_version", latestVersion);
    onDismiss();
  });

  const update = document.createElement("button");
  update.type = "button";
  update.textContent = "Update Now";
  update.style.cssText =
    "font-size:10px;padding:4px 10px;border:none;border-radius:3px;" +
    "background:var(--osu-fav-accent);color:#fff;cursor:pointer;font-weight:600";
  hover.props(update, { background: "var(--osu-fav-accent-dark)" }, { background: "var(--osu-fav-accent)" });
  update.addEventListener("click", () => {
    window.open(UPDATE_SCRIPT_URL, "_blank");
    onUpdate();
  });

  footer.append(later, update);
  card.append(accent, body, footer);
  return card;
}
