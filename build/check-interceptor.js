"use strict";

const assert = require("node:assert/strict");
const path = require("node:path");
const vm = require("node:vm");
const { pathToFileURL } = require("node:url");

const ROOT = path.join(__dirname, "..");

class FakeXHR extends EventTarget {
  constructor() {
    super();
    this.handlers = {};
    this.sentByNative = false;
  }
  set onreadystatechange(callback) { this.handlers.readystatechange = callback; }
  get onreadystatechange() { return this.handlers.readystatechange; }
  set onload(callback) { this.handlers.load = callback; }
  get onload() { return this.handlers.load; }
  set onerror(callback) { this.handlers.error = callback; }
  get onerror() { return this.handlers.error; }
  set onloadend(callback) { this.handlers.loadend = callback; }
  get onloadend() { return this.handlers.loadend; }
  dispatchEvent(event) {
    const result = super.dispatchEvent(event);
    const handler = this.handlers[event.type];
    if (handler) handler.call(this, event);
    return result;
  }
  open(method, url) {
    this.method = method;
    this.url = url;
    this.readyState = 1;
  }
  send(body) {
    this.sentByNative = true;
    this.body = body;
  }
}

async function main() {
  const document = {
    head: {
      appendChild(script) {
        vm.runInNewContext(script.textContent, context);
      },
    },
    createElement: () => ({ textContent: "" }),
    getElementById(id) {
      return id === "json-beatmapset"
        ? { textContent: JSON.stringify({ beatmapset: { id: 42, favourite_count: 10 } }) }
        : null;
    },
    querySelectorAll: () => [],
    addEventListener() {},
  };
  const window = {
    fetch: async () => new Response("native", { status: 200 }),
  };
  const context = {
    document, window, history: { pushState() {}, replaceState() {} },
    XMLHttpRequest: FakeXHR, URLSearchParams, URL, Response, Event,
    Map, Set, Object, String, Number, JSON, Promise, setTimeout, clearTimeout,
  };
  globalThis.document = document;
  const { injectInterceptor } = await import(pathToFileURL(path.join(ROOT, "src", "core", "interceptor.js")).href);
  injectInterceptor();

  const xhr = new FakeXHR();
  let loadCount = 0;
  let readyStateCount = 0;
  xhr.onload = () => { loadCount++; };
  xhr.onreadystatechange = () => { readyStateCount++; };
  xhr.open("POST", "https://osu.ppy.sh/beatmapsets/42/favourites");
  xhr.send("action=favourite");
  await new Promise((resolve) => setTimeout(resolve, 10));
  assert.equal(xhr.sentByNative, false, "favorite writes are blocked before reaching osu!");
  assert.equal(xhr.status, 200);
  assert.equal(xhr.getResponseHeader("Content-Type"), "application/json; charset=utf-8");
  assert.equal(JSON.parse(xhr.responseText).favourite_count, 11);
  assert.equal(loadCount, 1, "jQuery's onload completion is fired");
  assert.ok(readyStateCount >= 1);

  const fetchResponse = await window.fetch("https://osu.ppy.sh/beatmapsets/42/favourites", {
    method: "POST",
    body: "action=unfavourite",
  });
  assert.equal(fetchResponse.status, 200);
  assert.equal((await fetchResponse.json()).favourite_count, 10);

  const unrelated = new FakeXHR();
  unrelated.open("GET", "https://osu.ppy.sh/beatmapsets/42");
  unrelated.send();
  assert.equal(unrelated.sentByNative, true, "ordinary XHR requests remain untouched");

  console.log("Favorite interceptor contract holds: native writes blocked, valid JSON count returned, XHR events fired and unrelated requests pass through.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
