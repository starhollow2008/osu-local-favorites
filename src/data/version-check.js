import { GM_getValue, GM_setValue } from "../core/gm-shim.js";

// ═══ Version check & update helper ═══
export const AUTO_UPDATE_CHECK_KEY = "osu_auto_update_checks";
export const UPDATE_SCRIPT_URL = "https://raw.githubusercontent.com/starhollow2008/osu-local-favorites/refs/heads/main/dist/osu-local-favorites.user.js";

export const autoUpdateChecksEnabled = () => GM_getValue(AUTO_UPDATE_CHECK_KEY, true);

export function getCurrentVersion() {
  if (typeof GM_info !== "undefined" && GM_info.script?.version) return GM_info.script.version;
  try {
    for (const s of document.querySelectorAll("script")) {
      const v = (s.textContent || "").match(/@version\s+([0-9.]+)/);
      if (v) return v[1];
    }
  } catch (_) {}
  return "0.0.0";
}

export function isNewerVersion(current, latest) {
  if (!current || !latest) return false;
  const c = current.split(".").map((n) => parseInt(n, 10) || 0);
  const l = latest.split(".").map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(c.length, l.length); i++) {
    if ((l[i] || 0) > (c[i] || 0)) return true;
    if ((c[i] || 0) > (l[i] || 0)) return false;
  }
  return false;
}

export function checkVersionUpdate(force = false) {
  const currentVersion = getCurrentVersion();
  const lastCheck = GM_getValue("osu_last_version_check", 0);
  if (!force && Date.now() - lastCheck < 12 * 60 * 60 * 1000) {
    return Promise.resolve(GM_getValue("osu_latest_version", null));
  }
  return new Promise((resolve) => {
    if (typeof GM_xmlhttpRequest === "undefined") return resolve(null);
    GM_xmlhttpRequest({
      method: "GET",
      url: UPDATE_SCRIPT_URL,
      timeout: 10000,
      onload: (r) => {
        GM_setValue("osu_last_version_check", Date.now());
        const match = (r.responseText || "").slice(0, 2048).match(/@version\s+(\d+\.\d+\.\d+)/);
        const latest = match && isNewerVersion(currentVersion, match[1].trim()) ? match[1].trim() : null;
        GM_setValue("osu_latest_version", latest);
        resolve(latest);
      },
      onerror: () => resolve(null),
      ontimeout: () => resolve(null),
    });
  });
}
