"use strict";
const fs = require("fs");
const path = require("path");

const source = fs.readFileSync(path.join(__dirname, "..", "src", "core", "init.js"), "utf8");
const floating = fs.readFileSync(path.join(__dirname, "..", "src", "ui", "floating-heart.js"), "utf8");
const theme = fs.readFileSync(path.join(__dirname, "..", "src", "ui", "theme.js"), "utf8");
const settings = fs.readFileSync(path.join(__dirname, "..", "src", "ui", "settings.js"), "utf8");
const panel = fs.readFileSync(path.join(__dirname, "..", "src", "ui", "main-panel.js"), "utf8");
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
];

let failed = false;
for (const [label, pattern] of checks) {
  const file = label.includes("floating") ? floating
    : label.includes("readable") ? theme
      : label.includes("panel state") || label.includes("SPA navigation") ? source
        : label.includes("provider state") || label.includes("storage listener") ? settings
          : label.includes("tears down") ? panel : source;
  const ok = pattern.test(file);
  console.log(`${ok ? "PASS" : "FAIL"} ${label}`);
  failed ||= !ok;
}
if (failed) process.exitCode = 1;
else console.log("UI lifecycle contract holds.");
