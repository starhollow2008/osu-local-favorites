import { showOsuFavToast } from "../core/toast.js";
import { UPDATE_SCRIPT_URL, checkVersionUpdate, getCurrentVersion, isNewerVersion } from "../data/version-check.js";
import { showFavoritesPanel } from "./main-panel.js";

// ═══ Menu commands ═══
try {
  if (typeof GM_registerMenuCommand === "function") {
    GM_registerMenuCommand("View Local Favorites", showFavoritesPanel);
    GM_registerMenuCommand("Check for Updates", () => {
      showOsuFavToast("Checking for updates...");
      checkVersionUpdate(true).then((latest) => {
        const current = getCurrentVersion();
        if (latest && isNewerVersion(current, latest)) {
          if (document.getElementById("osu-local-fav-panel")) showFavoritesPanel();
          showFavoritesPanel();
          showOsuFavToast(`New version v${latest} is available!`);
          window.open(UPDATE_SCRIPT_URL, "_blank");
        } else {
          showOsuFavToast(`You are up to date! (v${current})`);
        }
      });
    });
  } else {
    console.warn("[osu-local-favorites] GM_registerMenuCommand not supported - menu commands disabled");
  }
} catch (e) {
  console.warn("[osu-local-favorites] menu command registration failed:", e);
}
