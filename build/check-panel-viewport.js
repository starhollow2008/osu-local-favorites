"use strict";
const path = require("path");
const { pathToFileURL } = require("url");

const listeners = new Map();
const viewport = {
  width: 1200, height: 800, offsetLeft: 0, offsetTop: 0,
  addEventListener(name, fn) { listeners.set(name, fn); },
  removeEventListener(name) { listeners.delete(name); },
};
globalThis.window = { visualViewport: viewport, innerWidth: 1200, innerHeight: 800 };

async function main() {
  const { pinToVisualViewport } = await import(pathToFileURL(path.join(__dirname, "..", "src", "ui", "dom.js")).href);
  const target = { style: {} };
  const cleanup = pinToVisualViewport(target, viewport);
  const check = (name, ok) => {
    console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
    if (!ok) process.exitCode = 1;
  };

  check("panel initially anchors to the visual viewport right edge", target.style.left === "840px" && target.style.width === "360px");
  viewport.offsetLeft = 240;
  viewport.offsetTop = 18;
  viewport.width = 720;
  viewport.height = 500;
  listeners.get("scroll")();
  check("panel follows horizontal and vertical visual viewport panning", target.style.left === "600px" && target.style.top === "18px");
  check("panel resizes to the visible viewport", target.style.width === "360px" && target.style.height === "500px");
  viewport.width = 280;
  listeners.get("resize")();
  check("panel never exceeds a narrow visual viewport", target.style.left === "240px" && target.style.width === "280px");
  cleanup();
  check("viewport listeners are removed on cleanup", listeners.size === 0);
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
