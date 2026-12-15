"use strict";
const fs = require("fs");
const path = require("path");

const source = fs.readFileSync(path.join(__dirname, "..", "src", "core", "init.js"), "utf8");
const floating = fs.readFileSync(path.join(__dirname, "..", "src", "ui", "floating-heart.js"), "utf8");
const theme = fs.readFileSync(path.join(__dirname, "..", "src", "ui", "theme.js"), "utf8");
const settings = fs.readFileSync(path.join(__dirname, "..", "src", "ui", "settings.js"), "utf8");
const panel = fs.readFileSync(path.join(__dirname, "..", "src", "ui", "main-panel.js"), "utf8");
const dom = fs.readFileSync(path.join(__dirname, "..", "src", "ui", "dom.js"), "utf8");
const popupMenu = fs.readFileSync(path.join(__dirname, "..", "src", "ui", "popup-menu.js"), "utf8");
const updater = fs.readFileSync(path.join(__dirname, "..", "src", "data", "version-check.js"), "utf8");
const userscriptHeader = fs.readFileSync(path.join(__dirname, "..", "meta", "userscript-header.txt"), "utf8");
const checks = [
  ["page observer survives osu! body replacement", /mainObserver\.observe\(document\.documentElement, \{ childList: true, subtree: true \}\)/],
  ["SPA URL changes run the complete hard resync", /if \(currentUrl !== lastUrl\) \{[\s\S]*?hardResync\(\);/],
  ["hard resync reapplies the active osu! theme", /function hardResync\(\) \{[\s\S]*?applyTheme\(\);/],
  ["delayed SPA content receives follow-up UI syncs", /\[180, 650\]\.forEach/],
  ["theme changes on body/html attributes are observed", /themeObserver\.observe\(document\.body, \{ attributes: true, attributeFilter: \["class", "style"\] \}\)/],
  ["Local Profiles theme changes refresh the shared palette", /profileThemeObserver\.observe\(document\.body, \{ attributes: true, attributeFilter: \["style", "class"\] \}\)/],
  ["floating indicator background is bound to the active theme", /setProperty\("background-color", "var\(--osu-fav-floating-button-bg/],
  ["theme exposes a readable foreground for accent-filled controls", /--osu-fav-accent-contrast/],
  ["saved panel state is not auto-restored on mobile", /!isMobileViewport\(\) && wasPanelOpen\(\)/],
  ["SPA navigation does not auto-restore the panel on mobile", /!isMobileViewport\(\) && \(restorePanelAfterNavigation/],
  ["provider state changes refresh visible Settings", /osu-local-favorites:gm-change/],
  ["closing the panel removes the Settings storage listener", /removeEventListener\("osu-local-favorites:gm-change", onGMChange\)/],
  ["closing the panel tears down Settings resources", /settings\?\.destroy\?\.\(\)/],
  ["filter chips use an outline instead of an accent fill for changed settings", /paintChip\(btn, active \|\| changedSort \? "changed" : "idle"/],
  ["default newest-by-date sort does not mark the Date chip as changed", /const changedSort = isSort && \(currentSort !== "date" \|\| sortAsc\)/],
  ["re-clicking the same filter button closes its popover", /const reopening = existing && existing\._anchor === anchorEl;[\s\S]*?if \(reopening\) return null;/],
  ["popover outside-click dismissal does not pre-empt its anchor toggle", /!menu\.contains\(e\.target\) && !anchorEl\.contains\(e\.target\)/],
  ["filter chip backgrounds are 20 percent darker than the toolbar surface", /color-mix\(in srgb, var\(--osu-fav-surface\) 80%, #000 20%\)/],
  ["header Settings and Close buttons use the darkened surface", /\.olf-icon-btn\{background:color-mix\(in srgb,var\(--osu-fav-surface\) 80%,#000 20%\)/],
  ["panel action buttons use the darkened surface", /\.olf-btn\{[^}]*background:color-mix\(in srgb,var\(--osu-fav-surface\) 80%,#000 20%\)/],
  ["inactive Settings segmented controls use the darkened surface", /value === current \? "var\(--osu-fav-accent\)" : "color-mix\(in srgb, var\(--osu-fav-surface\) 80%, #000 20%\)"/],
  ["Settings percentage button uses the darkened surface", /background:color-mix\(in srgb, var\(--osu-fav-surface\) 80%, #000 20%\);font-family:inherit;cursor:text/],
  ["idle Danger Zone button uses the darkened surface", /idleRemoveCss = "[^\"]*background:color-mix\(in srgb, var\(--osu-fav-surface\) 80%, #000 20%\)/],
  ["main panel no longer creates the backup status footer", (file) => !/osu-fav-footer-status|const footer\s*=/.test(file)],
  ["Settings no longer depends on a footer status callback", (file) => !/updateFooterStatus/.test(file)],
  ["release API is the source of latest-version metadata", (file) => /releases\/latest/.test(file) && /JSON\.parse\(r\.responseText/.test(file)],
  ["update actions install the latest published release asset", /releases\/latest\/download\/osu-local-favorites\.user\.js/],
  ["userscript manager update and download URLs use the release asset", (file) => /@updateURL\s+https:\/\/github\.com\/starhollow2008\/osu-local-favorites\/releases\/latest\/download\/osu-local-favorites\.user\.js/.test(file) && /@downloadURL\s+https:\/\/github\.com\/starhollow2008\/osu-local-favorites\/releases\/latest\/download\/osu-local-favorites\.user\.js/.test(file)],
  ["userscript version is 6.6.1", /@version\s+6\.6\.1/],
  ["release asset redirect host is allowed by userscript permissions", /@connect\s+release-assets\.githubusercontent\.com/],
];

let failed = false;
for (const [label, pattern] of checks) {
  const file = label.includes("floating") ? floating
    : label.includes("readable") ? theme
      : label.includes("panel state") || label.includes("SPA navigation") ? source
        : label.includes("provider state") || label.includes("storage listener") ? settings
          : label.includes("tears down") || label.includes("filter chips") || label.includes("newest-by-date") || label.includes("chip backgrounds") ? panel
      : label.includes("re-clicking") || label.includes("outside-click") ? popupMenu
        : label.includes("footer") || label.includes("Settings no longer") ? label.includes("footer") ? panel : settings
          : label.includes("release API") || label.includes("update actions") ? updater
            : label.includes("userscript manager") || label.includes("userscript version") || label.includes("release asset redirect") ? userscriptHeader
              : label.includes("header Settings") || label.includes("panel action buttons") ? dom
                : label.includes("segmented controls") || label.includes("percentage button") || label.includes("Danger Zone") ? settings : source;
  const ok = typeof pattern === "function" ? pattern(file) : pattern instanceof RegExp ? pattern.test(file) : Boolean(pattern);
  console.log(`${ok ? "PASS" : "FAIL"} ${label}`);
  failed ||= !ok;
}
if (failed) process.exitCode = 1;
else console.log("UI lifecycle contract holds.");
