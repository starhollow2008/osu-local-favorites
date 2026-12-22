"use strict";
const fs = require("fs");
const path = require("path");

const source = fs.readFileSync(path.join(__dirname, "..", "src", "core", "init.js"), "utf8");
const floating = fs.readFileSync(path.join(__dirname, "..", "src", "ui", "floating-heart.js"), "utf8");
const theme = fs.readFileSync(path.join(__dirname, "..", "src", "ui", "theme.js"), "utf8");
const settings = fs.readFileSync(path.join(__dirname, "..", "src", "ui", "settings.js"), "utf8");
const panel = fs.readFileSync(path.join(__dirname, "..", "src", "ui", "main-panel.js"), "utf8");
const dom = fs.readFileSync(path.join(__dirname, "..", "src", "ui", "dom.js"), "utf8");
const filterMenu = fs.readFileSync(path.join(__dirname, "..", "src", "ui", "filter-menu.js"), "utf8");
const audioPlayer = fs.readFileSync(path.join(__dirname, "..", "src", "ui", "audio-player.js"), "utf8");
const allUi = [dom, panel, settings, theme, filterMenu, floating, audioPlayer].join("\n");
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
  ["Settings teardown does not reference removed GitHub device-flow state", (file) => !/_activeGithubDeviceFlow|cancelGithubDeviceFlow/.test(file)],
  ["closing the panel removes the Settings storage listener", /removeEventListener\("osu-local-favorites:gm-change", onGMChange\)/],
  ["closing the panel tears down Settings resources", /settings\?\.destroy\?\.\(\)/],
  ["filter chips use an outline instead of an accent fill for changed settings", /paintChip\(btn, active \|\| changedSort \? "changed" : "idle"/],
  ["default newest-by-date sort does not mark the Date chip as changed", /const changedSort = isSort && \(currentSort !== "date" \|\| sortAsc\)/],
  ["re-clicking the same filter button closes its popover", /const reopening = existing && existing\._anchor === anchorEl;[\s\S]*?if \(reopening\) return null;/],
  ["popover outside-click dismissal does not pre-empt its anchor toggle", /!menu\.contains\(e\.target\) && !anchorEl\.contains\(e\.target\)/],
  ["theme defines one centralized 25-percent darkened alternate button surface", /setProperty\("--osu-fav-button-bg", "color-mix\(in srgb, var\(--osu-fav-surface-alt\) 75%, #000 25%\)"\)/],
  ["filter chip backgrounds use the centralized button surface", /btn\.style\.background = mode === "active" \? "var\(--osu-fav-accent\)" : "var\(--osu-fav-button-bg\)"/],
  ["header Settings and Close buttons use the centralized button surface", /\.olf-icon-btn\{background:var\(--osu-fav-button-bg\)/],
  ["panel action buttons use the centralized button surface", /\.olf-btn\{[^}]*background:var\(--osu-fav-button-bg\)/],
  ["popup action buttons use the centralized button surface", /\.olf-popup \.olf-btn\{[^}]*background:var\(--osu-fav-button-bg\)/],
  ["inactive dropdown sort buttons use the centralized button surface and stronger border", /b\.style\.borderColor = on \? "var\(--osu-fav-accent\)" : "var\(--osu-fav-border-strong\)"[\s\S]*?b\.style\.background = on \? "var\(--osu-fav-accent\)" : "var\(--osu-fav-button-bg\)"/],
  ["off-state dropdown filter options use the centralized button surface and stronger border", /\{ bg: "var\(--osu-fav-button-bg\)", border: "var\(--osu-fav-border-strong\)"/],
  ["dropdown filter options retain semantic include and exclude fills", /s === "include"[\s\S]*?s === "exclude"[\s\S]*?var\(--osu-fav-button-bg\)/],
  ["clear-filter action uses the centralized button surface", /text: config\.clearLabel \|\| "Clear this filter",[\s\S]*?background:var\(--osu-fav-button-bg\)/],
  ["inactive Settings segmented controls use the centralized button surface", /value === current \? "var\(--osu-fav-accent\)" : "var\(--osu-fav-button-bg\)"/],
  ["Settings percentage button uses the centralized button surface", /background:var\(--osu-fav-button-bg\);font-family:inherit;cursor:text/],
  ["idle Danger Zone button uses the centralized button surface", /idleRemoveCss = "[^\"]*background:var\(--osu-fav-button-bg\)/],
  ["the old duplicated 20-percent darkening formula is absent", (file) => !/color-mix\(in srgb,?\s*var\(--osu-fav-surface\)\s*80%,\s*#000\s*20%\)/.test(file)],
  ["collection chip uses the Font Awesome folder icon without emoji", /fa-solid fa-folder/.test(panel) && !/📁/.test(panel)],
  ["collection chip places its label before the folder icon", /replaceChildren\(document\.createTextNode\(`\$\{label\} `\), icon, document\.createTextNode\(" ▾"\)\)/.test(panel)],
  ["card action uses a Font Awesome plus and Collection label", /fa-solid fa-plus/.test(panel) && /" Collection"/.test(panel) && !/\+ Playlist/.test(panel)],
  ["playback and heart icons use Font Awesome classes", /fa-backward-step/.test(theme) && /fa-forward-step/.test(theme) && /fa-shuffle/.test(theme) && /fa-repeat/.test(theme) && /fa-heart/.test(theme)],
  ["Settings uses the official osu! SVG mark and sizes the GitHub section icon above standard section icons", /const OSU_LOGO_SVG = '<svg/.test(settings) && /html: OSU_LOGO_SVG/.test(settings) && /fa-brands fa-github/.test(settings) && /name === "fa-github" \? "1\.6em" : "1\.25em"/.test(settings)],
  ["floating heart loads Font Awesome before the panel is opened", /osu-fav-font-awesome[\s\S]*?fontAwesome\.rel = "stylesheet"[\s\S]*?fontAwesome\.href = "https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/font-awesome\/6\.7\.2\/css\/all\.min\.css"/.test(floating)],
  ["UI icon renderers contain no unintended inline SVG markup", (file) => !/<svg/.test(file.replace(/const OSU_LOGO_SVG = '[\s\S]*?<\/svg>';/, ""))],
  ["main panel no longer creates the backup status footer", (file) => !/osu-fav-footer-status|const footer\s*=/.test(file)],
  ["Settings no longer depends on a footer status callback", (file) => !/updateFooterStatus/.test(file)],
  ["release API is the source of latest-version metadata", (file) => /releases\/latest/.test(file) && /JSON\.parse\(r\.responseText/.test(file)],
  ["update actions install the latest published release asset", /releases\/latest\/download\/osu-local-favorites\.user\.js/],
  ["userscript manager update and download URLs use the release asset", (file) => /@updateURL\s+https:\/\/github\.com\/starhollow2008\/osu-local-favorites\/releases\/latest\/download\/osu-local-favorites\.user\.js/.test(file) && /@downloadURL\s+https:\/\/github\.com\/starhollow2008\/osu-local-favorites\/releases\/latest\/download\/osu-local-favorites\.user\.js/.test(file)],
  ["userscript version is 6.6.3", /@version\s+6\.6\.3/],
  ["release asset redirect host is allowed by userscript permissions", /@connect\s+release-assets\.githubusercontent\.com/],
];

let failed = false;
for (const [label, pattern] of checks) {
  const file = label.includes("floating") ? floating
    : label.includes("readable") ? theme
      : label.includes("panel state") || label.includes("SPA navigation") ? source
      : label.includes("provider state") || label.includes("storage listener") || label.includes("Settings teardown") ? settings
          : label.includes("tears down") || label.includes("filter chips") || label.includes("newest-by-date") || label.includes("chip backgrounds") ? panel
      : label.includes("re-clicking") || label.includes("outside-click") ? popupMenu
        : label.includes("footer") || label.includes("Settings no longer") ? label.includes("footer") ? panel : settings
          : label.includes("release API") || label.includes("update actions") ? updater
            : label.includes("userscript manager") || label.includes("userscript version") || label.includes("release asset redirect") ? userscriptHeader
              : label.includes("old duplicated 20-percent") || label.includes("UI icon renderers") ? allUi
                : label.includes("collection chip") ? panel
                  : label.includes("playback and heart") ? theme
                    : label.includes("Settings uses") ? settings
              : label.includes("dropdown sort") || label.includes("dropdown filter") || label.includes("clear-filter action") ? filterMenu
                : label.includes("header Settings") || label.includes("panel action buttons") || label.includes("popup action buttons") ? dom
                  : label.includes("centralized 25-percent") ? theme
                : label.includes("segmented controls") || label.includes("percentage button") || label.includes("Danger Zone") ? settings : source;
  const ok = typeof pattern === "function" ? pattern(file) : pattern instanceof RegExp ? pattern.test(file) : Boolean(pattern);
  console.log(`${ok ? "PASS" : "FAIL"} ${label}`);
  failed ||= !ok;
}
if (failed) process.exitCode = 1;
else console.log("UI lifecycle contract holds.");
