// ═══ Page-world XHR/fetch interceptor ═══
// Also blocks login redirects triggered by unauthenticated favourite actions.
export function injectInterceptor() {
  const script = document.createElement("script");
  script.textContent = `(${function () {
    const favouriteCounts = new Map();
    ["turbolinks:load", "turbo:load"].forEach((eventName) => {
      document.addEventListener(eventName, () => favouriteCounts.clear());
    });

    function initialFavouriteCount(beatmapsetId) {
      const detail = document.getElementById("json-beatmapset");
      if (detail) {
        try {
          const raw = JSON.parse(detail.textContent || "{}");
          const beatmapset = raw.beatmapset || raw;
          if (String(beatmapset.id) === beatmapsetId) {
            const count = Number(beatmapset.favourite_count);
            if (Number.isFinite(count) && count >= 0) return count;
          }
        } catch (_) { }
      }

      for (const card of document.querySelectorAll("[data-beatmapset-panel]")) {
        try {
          const raw = JSON.parse(card.getAttribute("data-beatmapset-panel") || "{}");
          const beatmapset = raw.beatmapset || raw;
          if (String(beatmapset.id) !== beatmapsetId) continue;
          const count = Number(beatmapset.favourite_count);
          if (Number.isFinite(count) && count >= 0) return count;
        } catch (_) { }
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

    // ── XHR intercept: block /favourites write requests ──
    // Only the write verbs (POST/PUT/PATCH/DELETE) are faked - osu!'s own
    // favorites *listing* endpoints share the /favourites path and must
    // keep hitting the network, or page code silently receives "{}"
    // instead of real JSON.
    const BLOCKED_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);
    const origOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url) {
      const urlString = String(url || "");
      this.__blocked = false;
      this.__favouriteUrl = urlString;
      if (
        urlString.includes("/favourites") &&
        BLOCKED_METHODS.has(String(method || "GET").toUpperCase())
      ) {
        this.__blocked = true;
      }
      return origOpen.apply(this, arguments);
    };
    const origSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.send = function () {
      if (this.__blocked) {
        const responseText = favouriteResponse(this.__favouriteUrl, arguments[0]);
        const succeeded = responseText !== null;
        const body = responseText || JSON.stringify({ error: "Unable to determine the favorite count" });
        const headers = "Content-Type: application/json; charset=utf-8\r\n";
        const properties = {
          readyState: 4,
          status: succeeded ? 200 : 500,
          statusText: succeeded ? "OK" : "Internal Server Error",
          responseText: body,
          response: body,
          responseURL: this.__favouriteUrl,
        };
        for (const [key, value] of Object.entries(properties)) {
          try { Object.defineProperty(this, key, { value, writable: true, configurable: true }); } catch (_) { }
        }
        this.getAllResponseHeaders = () => headers;
        this.getResponseHeader = (name) => String(name).toLowerCase() === "content-type"
          ? "application/json; charset=utf-8"
          : null;
        setTimeout(() => {
          this.dispatchEvent(new Event("readystatechange"));
          if (succeeded) this.dispatchEvent(new Event("load"));
          else this.dispatchEvent(new Event("error"));
          this.dispatchEvent(new Event("loadend"));
        }, 0);
        return;
      }
      return origSend.apply(this, arguments);
    };

    // ── Fetch intercept: block /favourites write requests ──
    const origFetch = window.fetch;
    window.fetch = function (url, options) {
      const urlStr = typeof url === "string" ? url : (url && (url.url || url.href)) || "";
      const method = String((options && options.method) || (url && url.method) || "GET").toUpperCase();
      if (urlStr.includes("/favourites") && BLOCKED_METHODS.has(method)) {
        const responseText = favouriteResponse(urlStr, options && options.body);
        return Promise.resolve(new Response(
          responseText || JSON.stringify({ error: "Unable to determine the favorite count" }),
          { status: responseText ? 200 : 500, headers: { "Content-Type": "application/json; charset=utf-8" } },
        ));
      }
      return origFetch.apply(this, arguments);
    };

    // ── Navigation intercept: block login redirects from favourite clicks ──
    // osu! SPA navigates via history.pushState when not logged in for some actions.
    // We trap history and anchor navigation that redirect to /login.
    // Only redirects that originate within 500ms of a favourite-click are blocked.
    let _favClickPending = false;
    document.addEventListener("click", function (e) {
      const btn = e.target && e.target.closest && e.target.closest("button, a");
      if (!btn) return;
      // Check if this looks like a favourite button
      const title = (btn.getAttribute("title") || btn.getAttribute("aria-label") || "").toLowerCase();
      const cls = (btn.className || "").toLowerCase();
      const text = (btn.textContent || "").toLowerCase();
      const href = (btn.getAttribute("href") || "");
      const isFavLike =
        title.includes("avourite") || title.includes("avorite") ||
        cls.includes("avourite") || cls.includes("avorite") ||
        text.includes("avourite") || text.includes("avorite") ||
        btn.querySelector(".fa-heart, .fas.fa-heart, .far.fa-heart") ||
        href.includes("/favourites");
      if (isFavLike) {
        _favClickPending = true;
        setTimeout(() => { _favClickPending = false; }, 800);
      }
    }, true);

    const _origPushState = history.pushState.bind(history);
    history.pushState = function (state, title, url) {
      if (_favClickPending && typeof url === "string" && url.includes("/login")) {
        return; // block login redirect
      }
      return _origPushState(state, title, url);
    };

    const _origReplaceState = history.replaceState.bind(history);
    history.replaceState = function (state, title, url) {
      if (_favClickPending && typeof url === "string" && url.includes("/login")) {
        return; // block login redirect
      }
      return _origReplaceState(state, title, url);
    };

    // Intercept anchor navigation to /login triggered by favourite actions
    document.addEventListener("click", function (e) {
      const a = e.target && e.target.closest && e.target.closest("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.includes("/login") && _favClickPending) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    }, true);
  }})();`;
  (document.head || document.documentElement).appendChild(script);
}

