// ═══ Page-world XHR/fetch interceptor ═══
// Blocks native /favourites write requests and login redirects from unauthenticated favourite clicks.
export function injectInterceptor() {
  const script = document.createElement("script");
  script.textContent = `(${function () {
    const favouriteCounts = new Map();
    ["turbolinks:load", "turbo:load"].forEach((ev) => document.addEventListener(ev, () => favouriteCounts.clear()));

    function extractFavCount(jsonText, beatmapsetId) {
      try {
        const raw = JSON.parse(jsonText || "{}");
        const bm = raw.beatmapset || raw;
        if (String(bm.id) !== beatmapsetId) return null;
        const count = Number(bm.favourite_count);
        return Number.isFinite(count) && count >= 0 ? count : null;
      } catch (_) {
        return null;
      }
    }

    function initialFavouriteCount(beatmapsetId) {
      const detail = document.getElementById("json-beatmapset");
      if (detail) {
        const count = extractFavCount(detail.textContent, beatmapsetId);
        if (count !== null) return count;
      }
      for (const card of document.querySelectorAll("[data-beatmapset-panel]")) {
        const count = extractFavCount(card.getAttribute("data-beatmapset-panel"), beatmapsetId);
        if (count !== null) return count;
      }
      return null;
    }

    function favouriteResponse(url, body) {
      const match = String(url || "").match(/\/beatmapsets\/(\d+)\/favourites(?:[?#]|$)/);
      if (!match) return null;
      let action = "";
      if (typeof body === "string") action = new URLSearchParams(body).get("action") || "";
      else if (body instanceof URLSearchParams) action = body.get("action") || "";
      else if (body && typeof body === "object") action = body.action || "";
      if (action !== "favourite" && action !== "unfavourite") return null;

      const id = match[1];
      let count = favouriteCounts.get(id);
      if (count === undefined) count = initialFavouriteCount(id);
      if (!Number.isFinite(count)) return null;
      count = Math.max(0, count + (action === "favourite" ? 1 : -1));
      favouriteCounts.set(id, count);
      return JSON.stringify({ favourite_count: count });
    }

    function fakeResult(url, body) {
      const text = favouriteResponse(url, body);
      const ok = text !== null;
      return {
        ok,
        status: ok ? 200 : 500,
        body: text || '{"error":"Unable to determine the favorite count"}',
      };
    }

    const BLOCKED_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);
    const CT = "application/json; charset=utf-8";

    const origOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url) {
      const urlString = String(url || "");
      this.__favouriteUrl = urlString;
      this.__blocked = urlString.includes("/favourites") && BLOCKED_METHODS.has(String(method || "GET").toUpperCase());
      return origOpen.apply(this, arguments);
    };

    const origSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.send = function () {
      if (!this.__blocked) return origSend.apply(this, arguments);
      const res = fakeResult(this.__favouriteUrl, arguments[0]);
      const props = {
        readyState: 4,
        status: res.status,
        statusText: res.ok ? "OK" : "Internal Server Error",
        responseText: res.body,
        response: res.body,
        responseURL: this.__favouriteUrl,
      };
      for (const [k, v] of Object.entries(props)) {
        try { Object.defineProperty(this, k, { value: v, writable: true, configurable: true }); } catch (_) {}
      }
      this.getAllResponseHeaders = () => `Content-Type: ${CT}\r\n`;
      this.getResponseHeader = (n) => (String(n).toLowerCase() === "content-type" ? CT : null);
      setTimeout(() => {
        this.dispatchEvent(new Event("readystatechange"));
        this.dispatchEvent(new Event(res.ok ? "load" : "error"));
        this.dispatchEvent(new Event("loadend"));
      }, 0);
    };

    const origFetch = window.fetch;
    window.fetch = function (url, options) {
      const urlStr = typeof url === "string" ? url : (url && (url.url || url.href)) || "";
      const method = String((options && options.method) || (url && url.method) || "GET").toUpperCase();
      if (urlStr.includes("/favourites") && BLOCKED_METHODS.has(method)) {
        const res = fakeResult(urlStr, options && options.body);
        return Promise.resolve(new Response(res.body, { status: res.status, headers: { "Content-Type": CT } }));
      }
      return origFetch.apply(this, arguments);
    };

    let _favClickPending = false;
    document.addEventListener("click", (e) => {
      const btn = e.target && e.target.closest && e.target.closest("button, a");
      if (!btn) return;
      const hay = [
        btn.getAttribute("title"),
        btn.getAttribute("aria-label"),
        btn.className,
        btn.textContent,
      ].join(" ").toLowerCase();
      const href = btn.getAttribute("href") || "";
      if (
        hay.includes("avourite") || hay.includes("avorite") ||
        btn.querySelector(".fa-heart") || href.includes("/favourites")
      ) {
        _favClickPending = true;
        setTimeout(() => { _favClickPending = false; }, 800);
      }
    }, true);

    ["pushState", "replaceState"].forEach((fnName) => {
      const orig = history[fnName].bind(history);
      history[fnName] = function (state, title, url) {
        if (_favClickPending && typeof url === "string" && url.includes("/login")) return;
        return orig(state, title, url);
      };
    });

    document.addEventListener("click", (e) => {
      const a = e.target && e.target.closest && e.target.closest("a");
      if (a && _favClickPending && (a.getAttribute("href") || "").includes("/login")) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    }, true);
  }})();`;
  (document.head || document.documentElement).appendChild(script);
}
