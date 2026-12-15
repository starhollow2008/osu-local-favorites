import { GM_getValue, GM_setValue } from "../core/gm-shim.js";

// ═══ Version check & update helper ═══
export const AUTO_UPDATE_CHECK_KEY = "osu_auto_update_checks";
export const RELEASE_API_URL = "https://api.github.com/repos/starhollow2008/osu-local-favorites/releases/latest";
export const UPDATE_SCRIPT_URL = "https://github.com/starhollow2008/osu-local-favorites/releases/latest/download/osu-local-favorites.user.js";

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
      url: RELEASE_API_URL,
      headers: { Accept: "application/vnd.github+json" },
      timeout: 10000,
      onload: (r) => {
        if (r.status < 200 || r.status >= 300) return resolve(null);
        GM_setValue("osu_last_version_check", Date.now());
        let release;
        try { release = JSON.parse(r.responseText || "{}"); } catch (_) { return resolve(null); }
        const match = String(release.tag_name || "").match(/^v?(\d+\.\d+\.\d+)$/);
        const latest = !release.draft && !release.prerelease && match && isNewerVersion(currentVersion, match[1]) ? match[1] : null;
        GM_setValue("osu_latest_version", latest);
        resolve(latest);
      },
      onerror: () => resolve(null),
      ontimeout: () => resolve(null),
    });
  });
}
