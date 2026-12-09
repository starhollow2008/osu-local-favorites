# Stripped comments

687 comments were removed from [`osu-local-favorites.user.js`](./osu-local-favorites.user.js) by `npm run build` - the built script ships without them.

Each entry links to the **line of the built userscript** the comment was attached to: the
line it documented, or the first code line after it when the comment sat on its own. The
`src L…` number on the right is the comment's line in the module it came from.

Not listed here, because they stay in the built file:

- the `==UserScript==` metadata block (`meta/userscript-header.txt`)
- the generated context table at the top of the file
- the per-module section banners (`// ━━━━━━━━━━ src/… ━━━━━━━━━━`)

## Contents

1. [`src/core/gm-shim.js`](#core-gm-shim-js) - 13 comments, [first](./osu-local-favorites.user.js#L82)
2. [`src/core/interceptor.js`](#core-interceptor-js) - 8 comments, [first](./osu-local-favorites.user.js#L186)
3. [`src/core/errors.js`](#core-errors-js) - 5 comments, [first](./osu-local-favorites.user.js#L348)
4. [`src/data/favorite-schema.js`](#data-favorite-schema-js) - 1 comments, [first](./osu-local-favorites.user.js#L395)
5. [`src/data/enrichment-state.js`](#data-enrichment-state-js) - 0 comments, [first](./osu-local-favorites.user.js#L506)
6. [`src/data/storage.js`](#data-storage-js) - 18 comments, [first](./osu-local-favorites.user.js#L519)
7. [`src/data/collections.js`](#data-collections-js) - 5 comments, [first](./osu-local-favorites.user.js#L674)
8. [`src/ui/theme.js`](#ui-theme-js) - 8 comments, [first](./osu-local-favorites.user.js#L810)
9. [`src/ui/hover.js`](#ui-hover-js) - 3 comments, [first](./osu-local-favorites.user.js#L943)
10. [`src/ui/update-card.js`](#ui-update-card-js) - 1 comments, [first](./osu-local-favorites.user.js#L970)
11. [`src/data/mirrors.js`](#data-mirrors-js) - 9 comments, [first](./osu-local-favorites.user.js#L1051)
12. [`src/api/previews.js`](#api-previews-js) - 6 comments, [first](./osu-local-favorites.user.js#L1162)
13. [`src/data/playback-settings.js`](#data-playback-settings-js) - 2 comments, [first](./osu-local-favorites.user.js#L1233)
14. [`src/data/media-cache-db.js`](#data-media-cache-db-js) - 69 comments, [first](./osu-local-favorites.user.js#L1252)
15. [`src/data/session-state.js`](#data-session-state-js) - 10 comments, [first](./osu-local-favorites.user.js#L1964)
16. [`src/ui/media-session.js`](#ui-media-session-js) - 13 comments, [first](./osu-local-favorites.user.js#L2028)
17. [`src/ui/audio-player.js`](#ui-audio-player-js) - 47 comments, [first](./osu-local-favorites.user.js#L2207)
18. [`src/ui/popup-menu.js`](#ui-popup-menu-js) - 3 comments, [first](./osu-local-favorites.user.js#L2751)
19. [`src/ui/download-menu.js`](#ui-download-menu-js) - 2 comments, [first](./osu-local-favorites.user.js#L2821)
20. [`src/ui/genre-filter.js`](#ui-genre-filter-js) - 4 comments, [first](./osu-local-favorites.user.js#L2857)
21. [`src/ui/filter-menu.js`](#ui-filter-menu-js) - 6 comments, [first](./osu-local-favorites.user.js#L2899)
22. [`src/ui/filters.js`](#ui-filters-js) - 7 comments, [first](./osu-local-favorites.user.js#L3089)
23. [`src/ui/collections-menu.js`](#ui-collections-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L3475)
24. [`src/api/gist-backup.js`](#api-gist-backup-js) - 11 comments, [first](./osu-local-favorites.user.js#L3559)
25. [`src/api/rate-pool.js`](#api-rate-pool-js) - 28 comments, [first](./osu-local-favorites.user.js#L3701)
26. [`src/api/osu-api.js`](#api-osu-api-js) - 61 comments, [first](./osu-local-favorites.user.js#L3855)
27. [`src/data/beatmap-extraction.js`](#data-beatmap-extraction-js) - 16 comments, [first](./osu-local-favorites.user.js#L4311)
28. [`src/data/favorite-detection.js`](#data-favorite-detection-js) - 7 comments, [first](./osu-local-favorites.user.js#L4597)
29. [`src/ui/heart-visual.js`](#ui-heart-visual-js) - 4 comments, [first](./osu-local-favorites.user.js#L4697)
30. [`src/data/enrichment.js`](#data-enrichment-js) - 13 comments, [first](./osu-local-favorites.user.js#L4730)
31. [`src/data/reenrichment.js`](#data-reenrichment-js) - 3 comments, [first](./osu-local-favorites.user.js#L4866)
32. [`src/data/toggle-favorite.js`](#data-toggle-favorite-js) - 4 comments, [first](./osu-local-favorites.user.js#L4940)
33. [`src/ui/copy-all-button.js`](#ui-copy-all-button-js) - 13 comments, [first](./osu-local-favorites.user.js#L4976)
34. [`src/ui/floating-heart.js`](#ui-floating-heart-js) - 26 comments, [first](./osu-local-favorites.user.js#L5125)
35. [`src/ui/settings.js`](#ui-settings-js) - 53 comments, [first](./osu-local-favorites.user.js#L5371)
36. [`src/ui/main-panel.js`](#ui-main-panel-js) - 133 comments, [first](./osu-local-favorites.user.js#L6922)
37. [`src/ui/menu-commands.js`](#ui-menu-commands-js) - 1 comments, [first](./osu-local-favorites.user.js#L8531)
38. [`src/ui/guest-fallback.js`](#ui-guest-fallback-js) - 10 comments, [first](./osu-local-favorites.user.js#L8566)
39. [`src/ui/guest-downloads.js`](#ui-guest-downloads-js) - 16 comments, [first](./osu-local-favorites.user.js#L8638)
40. [`src/core/toast.js`](#core-toast-js) - 1 comments, [first](./osu-local-favorites.user.js#L8790)
41. [`src/data/version-check.js`](#data-version-check-js) - 7 comments, [first](./osu-local-favorites.user.js#L8822)
42. [`src/ui/update-prompt.js`](#ui-update-prompt-js) - 3 comments, [first](./osu-local-favorites.user.js#L8900)
43. [`src/core/init.js`](#core-init-js) - 36 comments, [first](./osu-local-favorites.user.js#L8945)

---

## `src/core/gm-shim.js`

13 comments · userscript [L82](./osu-local-favorites.user.js#L82) - [L176](./osu-local-favorites.user.js#L176)

**[L82](./osu-local-favorites.user.js#L82)** · src L1

```js
// ═══ GM storage compatibility shim ═══
// Some userscript-manager environments (seen on certain mobile browsers)
// only partially implement the GM_ API: GM_getValue/GM_setValue exist as
// callable no-op stubs that log "GM_getValue is not supported" to the
// console instead of throwing - so a plain `typeof GM_getValue ===
// "function"` check passes even though nothing is actually being
// persisted, and every read comes back undefined regardless of the
// default value passed in. That alone was enough to make favoriting
// crash outright (toggleFavorite indexing into an undefined favorites
// object). We do a real write-then-read round trip once at startup and,
// if it doesn't survive, silently redirect all GM_getValue/GM_setValue
// calls to localStorage instead. Every one of this script's ~60 existing
// call sites keeps calling GM_getValue/GM_setValue exactly as before -
// shadowing the names here at the top of the IIFE is enough to redirect
// all of them, no need to touch each call site individually.
// Capture the manager's natives through globalThis, explicitly. In the
// bundled userscript every module shares one function scope, and this
// module declares its own GM_getValue/GM_setValue fallbacks - a plain
// `typeof GM_getValue` inside that shared scope resolves to THOSE
// (function declarations hoist to the top), so the probe below used to
// capture the shim's own GM_setValue and call it while `_gmStorageWorks`
// was still being initialized: TDZ ReferenceError, caught, probe returns
// false - every install silently ran on the localStorage fallback and
// native GM storage never actually worked. Going through globalThis only
// ever sees the real manager-injected API (or undefined), never the shim's
// own declarations, and stays correct in Node ESM too, where the named
// exports shadow a bare lookup the same way.
```

**[L85](./osu-local-favorites.user.js#L85)** · src L31

```js
// Cross-tab notification channel used when native GM storage works but the
// userscript manager does not expose a working GM_addValueChangeListener.
// Only the changed key is written here; the authoritative value remains in
// native GM storage. In fallback mode, GM_setValue already writes the shared
// localStorage object, so this extra signal is unnecessary.
```

**[L92](./osu-local-favorites.user.js#L92)** · src L43

```js
// Node exposes BroadcastChannel too; unref keeps the build checker from
// waiting forever for this browser-only communication channel.
```

**[L111](./osu-local-favorites.user.js#L111)** · src L64

```js
// Nothing more we can do if localStorage is also unavailable/full.
```

**[L114](./osu-local-favorites.user.js#L114)** · src L68

```js
// In-memory write-through cache over the localStorage fallback.
// Without this, EVERY GM_getValue call re-serialized the entire store -
// with a large favorites library (500+) that meant multi-megabyte
// JSON.parse calls hundreds of times per panel render, causing the
// exponential slowdown / "Forced reflow" violations. Reads hit the cache;
// writes update the cache and persist asynchronously-ish (sync write,
// but only one stringify per mutation instead of read+parse+stringify).
```

**[L114](./osu-local-favorites.user.js#L114)** · src L75

```js
// null = not loaded yet
```

**[L116](./osu-local-favorites.user.js#L116)** · src L77

```js
// A fallback-store write in another tab updates localStorage, but this tab's
// in-memory compatibility cache would otherwise keep returning the old object
// forever. In that mode the storage event is the authoritative invalidation
// signal; the data layer will separately notify the UI to re-render.
```

**[L139](./osu-local-favorites.user.js#L139)** · src L104

```js
// True when GM storage is the real userscript-manager store: asynchronous,
// chunked, and cheap to write. False in the localStorage fallback, where
// every write re-serializes the entire store synchronously - callers use
// this to skip high-frequency shared writes there (the favorites payload
// already dominates that budget).
```

**[L160](./osu-local-favorites.user.js#L160)** · src L130

```js
// Persist the mutated object directly - no re-parse needed.
```

**[L163](./osu-local-favorites.user.js#L163)** · src L134

```js
// Broadcast a scalar storage-event notification without duplicating the
// potentially large favorites/collections payload into localStorage. The
// timestamp + random suffix guarantees that repeated writes always produce a
// distinct storage event.
```

**[L166](./osu-local-favorites.user.js#L166)** · src L141

```js
// BroadcastChannel is the primary notification path because it is not
// dependent on storage-event delivery from the userscript sandbox.
```

**[L169](./osu-local-favorites.user.js#L169)** · src L146

```js
// localStorage notification below is the compatibility fallback.
```

**[L176](./osu-local-favorites.user.js#L176)** · src L154

```js
// Native GM storage remains authoritative; a localStorage failure only
// removes this supplementary notification path.
```


## `src/core/interceptor.js`

8 comments · userscript [L186](./osu-local-favorites.user.js#L186) - [L334](./osu-local-favorites.user.js#L334)

**[L186](./osu-local-favorites.user.js#L186)** · src L1

```js
// ═══ Page-world XHR/fetch interceptor ═══
// Also blocks login redirects triggered by unauthenticated favourite actions.
```

**[L237](./osu-local-favorites.user.js#L237)** · src L54

```js
// ── XHR intercept: block /favourites write requests ──
// Only the write verbs (POST/PUT/PATCH/DELETE) are faked - osu!'s own
// favorites *listing* endpoints share the /favourites path and must
// keep hitting the network, or page code silently receives "{}"
// instead of real JSON.
```

**[L284](./osu-local-favorites.user.js#L284)** · src L106

```js
// ── Fetch intercept: block /favourites write requests ──
```

**[L298](./osu-local-favorites.user.js#L298)** · src L121

```js
// ── Navigation intercept: block login redirects from favourite clicks ──
// osu! SPA navigates via history.pushState when not logged in for some actions.
// We trap history and anchor navigation that redirect to /login.
// Only redirects that originate within 500ms of a favourite-click are blocked.
```

**[L302](./osu-local-favorites.user.js#L302)** · src L129

```js
// Check if this looks like a favourite button
```

**[L321](./osu-local-favorites.user.js#L321)** · src L149

```js
// block login redirect
```

**[L329](./osu-local-favorites.user.js#L329)** · src L157

```js
// block login redirect
```

**[L334](./osu-local-favorites.user.js#L334)** · src L162

```js
// Intercept anchor navigation to /login triggered by favourite actions
```


## `src/core/errors.js`

5 comments · userscript [L348](./osu-local-favorites.user.js#L348) - [L377](./osu-local-favorites.user.js#L377)

**[L348](./osu-local-favorites.user.js#L348)** · src L3

```js
// ═══ Error reporting ═══
// One place for every failure in this script to end up: a structured
// console.error() (name/message/HTTP status/stack, so pasting that one
// line is enough to file a useful bug report) plus a small on-page toast
// when it's worth telling the user something failed. Call sites that
// already showed a plain toast on failure route through reportError()
// below instead of building their own message, so they pick up the
// console detail for free without changing what appears on screen.
```

**[L348](./osu-local-favorites.user.js#L348)** · src L11

```js
// don't flood the screen if something fails repeatedly
```

**[L351](./osu-local-favorites.user.js#L351)** · src L14

```js
// context: short human label for where this happened, shown in both the
// toast and the console line (e.g. "Gist backup", "Toggle favorite").
// err: whatever was thrown/rejected - normally an Error, handled
// gracefully either way. extra: optional {status, statusText, ...} for
// callers that know more than what's already on the Error object (most
// network helpers below attach .status/.statusText themselves, so this is
// rarely needed).
```

**[L369](./osu-local-favorites.user.js#L369)** · src L39

```js
// already told the user something just failed
```

**[L377](./osu-local-favorites.user.js#L377)** · src L47

```js
// Last-resort safety net for bugs that slip past every try/catch above.
// window-level "error"/"unhandledrejection" fire for *every* script on the
// page, not just this one, so each listener below only reports when the
// stack trace contains one of this script's own function names - a
// best-effort filter (Tampermonkey doesn't expose a reliable "this came
// from a userscript" flag), but good enough to avoid popping a Local
// Favorites error toast for osu!'s own unrelated page bugs.
```


## `src/data/favorite-schema.js`

1 comments · userscript [L395](./osu-local-favorites.user.js#L395) - [L395](./osu-local-favorites.user.js#L395)

**[L395](./osu-local-favorites.user.js#L395)** · src L1

```js
// Canonical shape shared by beatmap extraction and untrusted import handling.
// Keep new persisted favorite fields here so every creation and import path
// agrees on the same field names and primitive types.
```


## `src/data/enrichment-state.js`

*No comments.*

## `src/data/storage.js`

18 comments · userscript [L519](./osu-local-favorites.user.js#L519) - [L663](./osu-local-favorites.user.js#L663)

**[L519](./osu-local-favorites.user.js#L519)** · src L7

```js
// ═══ Storage ═══
// In-memory write-through cache over the favorites object. getFavorites()
// used to deserialize the ENTIRE favorites store out of GM storage on every
// single call, and it sits under hot paths that run constantly:
// refreshButtons() (every DOM mutation + a 1.5s fallback interval, once per
// heart button per pass via isFavorited), updateFloatingHeart(), and the
// enrichment drainer re-filtering the queue against it every second. With a
// large library that was several multi-megabyte JSON parses per second for
// the whole tab lifetime - constant CPU burn and GC churn bad enough to get
// the renderer OOM-killed ("Aw, Snap!" / SIGILL) and the page stuck loading.
// Every writer already goes through setFavorites(), so caching the last
// value in memory and persisting only on write is coherent; the cross-tab
// listeners (GM_addValueChangeListener in init() for native GM storage, the
// DOM "storage" event here for the localStorage fallback) invalidate it.
```

**[L531](./osu-local-favorites.user.js#L531)** · src L33

```js
// ── Change notification ───────────────────────────────────────────────
// Every surface that draws a heart (card buttons on the page, the floating
// indicator, the guest button, the panel) used to be refreshed by hand at
// each mutation site. There were eight such sites and none of them
// refreshed the card buttons, so removing a favorite from the panel left
// the page's own hearts filled until a full reload - and, because
// refreshButtons() marks a button as processed and never revisits it, a
// Turbolinks snapshot restored that stale state right back.
//
// Instead, storage announces membership changes once and the UI layer
// subscribes. Kept as a subscriber list rather than a DOM CustomEvent so
// the data layer stays free of DOM assumptions, and so a listener cannot
// be lost when Turbolinks swaps out <body>.
```

**[L539](./osu-local-favorites.user.js#L539)** · src L54

```js
// A cheap signature over *which ids are favorited*, deliberately ignoring
// the contents of each record. Background enrichment calls setFavorites()
// roughly once a second purely to attach metadata to an existing entry;
// without this, every one of those writes would trigger a full heart
// resync across the page for no visible change.
//
// Count alone is not enough (a restore can swap ids while keeping the
// count), so the id sum comes along for the ride. Both are O(n) integer
// work over keys that were about to be serialized by GM_setValue anyway.
```

**[L552](./osu-local-favorites.user.js#L552)** · src L76

```js
// Listeners always run; the detail tells them how much actually changed.
//
// `membershipChanged: true`  - a beatmap was added or removed. Hearts are
//                              now wrong everywhere and the panel list has
//                              the wrong contents. Repaint immediately.
// `membershipChanged: false` - same ids, different record contents. This is
//                              background enrichment filling in title and
//                              artist, which runs about once a second
//                              during a bulk pass. Hearts are unaffected;
//                              the panel only needs to catch up eventually,
//                              so subscribers debounce this case rather
//                              than rebuilding the list once per second.
```

**[L557](./osu-local-favorites.user.js#L557)** · src L93

```js
// One bad listener must not stop the others, and must never take
// down the write that triggered it.
```

**[L562](./osu-local-favorites.user.js#L562)** · src L100

```js
// Drops the in-memory cache so the next getFavorites() re-reads persisted
// state. Exported (rather than exposing _favsCache itself) so other modules
// - cross-tab sync in core/init.js, the localStorage-fallback listener right
// below - can invalidate it without holding a live, writable binding into
// this module's private state.
```

**[L563](./osu-local-favorites.user.js#L563)** · src L106

```js
// GM_addValueChangeListener supplies the new value directly. Prefer it when
// available: some managers deliver the notification before a subsequent
// GM_getValue() can observe the updated store, which made page A rebuild
// against its old cache after page B changed a favorite.
```

**[L564](./osu-local-favorites.user.js#L564)** · src L111

```js
// Another tab (or a restore) replaced the store wholesale, so this tab's
// idea of what is favorited is void - force listeners to re-read rather
// than comparing against a signature computed from the old contents.
```

**[L568](./osu-local-favorites.user.js#L568)** · src L118

```js
// Drops the cache and re-reads persisted state WITHOUT notifying listeners.
// invalidateFavoritesCache() always announces a change, which is right for a
// cross-tab write but wrong for a speculative re-read: the visibilitychange
// handler in core/init.js re-reads on every single return to the tab, and
// announcing that unconditionally rebuilt the open panel - losing the user's
// place in the list - even when nothing had changed while they were away.
// The caller compares favoritesFingerprint() before and after and decides.
```

**[L575](./osu-local-favorites.user.js#L575)** · src L132

```js
// A cheap content fingerprint: which ids are present, plus enough of each
// record to notice enrichment filling in metadata. Deliberately not a
// JSON.stringify of the store - that is multi-megabyte on a large library
// and this runs every time the tab regains focus. O(n) integer work.
```

**[L590](./osu-local-favorites.user.js#L590)** · src L151

```js
// Invalidate on cross-tab writes in the localStorage-fallback mode. (In
// native GM mode this event never fires for GM storage - init()'s
// GM_addValueChangeListener handler covers that path instead.)
```

**[L601](./osu-local-favorites.user.js#L601)** · src L165

```js
// ── Import sanitization ──
// Favorites can arrive from outside the script's own writes: JSON file import,
// Gist fetch, and Gist restore. All three are untrusted data - the README
// explicitly encourages importing someone else's shared list. Without a
// schema gate, a crafted file could (a) prototype-pollute the favorites
// object via "__proto__"/"constructor"/"prototype" keys, (b) plant record
// fields the UI consumes verbatim (f.url -> <a href>, f.preview -> <audio>,
// f.covers -> <img>/cache fetch), or (c) merge an unbounded payload that then
// taxes every render and backup forever. Records are therefore rebuilt
// field-by-field from a whitelist, ids must be numeric strings, and file/Gist
// readers enforce a raw 10 MB cap before parsing.
```

**[L607](./osu-local-favorites.user.js#L607)** · src L182

```js
// Rebuilds one favorite record from whitelisted fields only. Returns null
// when the entry is not an object at all. Unknown fields are dropped, not
// merged - the stored schema is exactly what the rest of the script reads.
// url and preview are NOT taken from the record: parseImportedFavorites()
// stamps them (plus id) canonically from the numeric key, so a shared
// record can't point the Open button or <audio> at a javascript: or
// lookalike URL.
```

**[L637](./osu-local-favorites.user.js#L637)** · src L219

```js
// Validates and sanitizes an import payload. Returns a fresh
// { [numericId]: sanitizedRecord } map keyed only by numeric beatmap ids,
// which also makes "__proto__"/"constructor"/"prototype" keys impossible to
// carry over. Throws with a readable message on structurally invalid data.
```

**[L644](./osu-local-favorites.user.js#L644)** · src L230

```js
// numeric beatmap ids only
```

**[L647](./osu-local-favorites.user.js#L647)** · src L233

```js
// Canonical identity fields come from the numeric key, never from the
// imported record (see sanitizeFavoriteRecord above).
```

**[L656](./osu-local-favorites.user.js#L656)** · src L244

```js
// Cover art is resolved from the id when a record carries no `covers`, so
// exports leave the object out (its URLs only differ by a cache-buster).
// Imported records are the untrusted path into `covers` (shared Gists), so
// anything not on an osu!/ppy.sh host is ignored here rather than rendered
// into <img>/MediaSession - a crafted record can't make the browser fetch
// attacker-chosen URLs.
```

**[L663](./osu-local-favorites.user.js#L663)** · src L257

```js
// The JSON written by Export and the Gist backup: same records as storage
// minus what is rebuilt on load (`covers`) or empty (`source`, `tags`).
```


## `src/data/collections.js`

5 comments · userscript [L674](./osu-local-favorites.user.js#L674) - [L799](./osu-local-favorites.user.js#L799)

**[L674](./osu-local-favorites.user.js#L674)** · src L4

```js
// ═══ Collections (playlists) ═══
// User-defined groupings of favorites, entirely separate from osu!'s own
// collections. Stored as { [collectionId]: { name, created, ids: [beatmapId,...] } }.
```

**[L742](./osu-local-favorites.user.js#L742)** · src L75

```js
// In-memory write-through cache, mirroring the favorites store above.
// Every card row's "+ Playlist" badge calls collectionsContainingMap() 2-3
// times during buildCard, and each of those used to deserialize the whole
// collections store out of GM storage - 1000+ reads for a single 500-card
// render. All writers go through setCollections(), so caching is coherent;
// cross-tab invalidation matches the favorites cache (storage event below +
// GM_addValueChangeListener in init()).
```

**[L753](./osu-local-favorites.user.js#L753)** · src L93

```js
// See invalidateFavoritesCache() in data/storage.js for why this is a
// function rather than an exported mutable binding.
```

**[L774](./osu-local-favorites.user.js#L774)** · src L116

```js
// Adds/removes a beatmap from a collection; returns the new membership state.
```

**[L799](./osu-local-favorites.user.js#L799)** · src L142

```js
// Per-render membership index: one pass over every collection's id list,
// producing mapId -> count. buildCard() needs only the count for the
// "+ Playlist" badge, and the direct scan (collectionsContainingMap) is
// O(collections x ids) per card - quadratic across a 1000-card render and
// re-paid on every filter/sort/enrichment-triggered rebuild. Callers should
// build this once per renderList() and pass it down instead.
```


## `src/ui/theme.js`

8 comments · userscript [L810](./osu-local-favorites.user.js#L810) - [L929](./osu-local-favorites.user.js#L929)

**[L810](./osu-local-favorites.user.js#L810)** · src L3

```js
// ═══ Theme ═══
// Accent color and the idle/hover/active opacity levels used by the cover
// preview button are all exposed as CSS custom properties on <html>, rather
// than hardcoded throughout the UI. Settings → Appearance just updates these
// variables (and persists them) - every element that references
// var(--osu-fav-accent) etc. picks up the change immediately, with no need
// to touch each individual style string.
```

**[L820](./osu-local-favorites.user.js#L820)** · src L20

```js
// v6 palette: softer sakura accent and a deeper heart fill so favorited
// hearts read as a distinct "filled" state against the pastel accent.
// Both remain user-overridable in Settings; only the DEFAULTS changed -
// stored theme settings keep whatever the user picked.
```

**[L872](./osu-local-favorites.user.js#L872)** · src L76

```js
// Simple hex darken for the accent's hover/pressed shade - keeps the same
// ~-25% lightness relationship for any picked color (the original pair
// was #ff66aa → #ff3377; the v6 default darkens equivalently).
```

**[L887](./osu-local-favorites.user.js#L887)** · src L94

```js
// Accent and heart fill are independent user settings, not part of a
// style preset. Switching palettes must never rewrite or substitute them.
```

**[L896](./osu-local-favorites.user.js#L896)** · src L105

```js
// Applies the current theme settings to :root as CSS custom properties.
// Safe to call repeatedly (e.g. right after a Settings change) - it just
// overwrites the same handful of variables.
```

**[L913](./osu-local-favorites.user.js#L913)** · src L125

```js
// Minimal heart glyph as real SVG (not emoji) - emoji hearts render from the
// system emoji font with a fixed, non-CSS-colorable presentation, which is
// exactly why they can't be recolored. This one uses fill/stroke, so
// --osu-fav-heart-color actually takes effect.
```

**[L921](./osu-local-favorites.user.js#L921)** · src L137

```js
// Play/pause icons as inline SVGs - the old U+25B6/U+23F8 text glyphs get
// emoji presentation on mobile (▶️ / colored ⏸), which broke sizing and
// theming. SVGs render identically everywhere and inherit currentColor.
```

**[L929](./osu-local-favorites.user.js#L929)** · src L148

```js
// Player-bar icons - previous/next/shuffle/loop, same inline-SVG approach
// as playSVG/pauseSVG above and for the same reason.
```


## `src/ui/hover.js`

3 comments · userscript [L943](./osu-local-favorites.user.js#L943) - [L959](./osu-local-favorites.user.js#L959)

**[L943](./osu-local-favorites.user.js#L943)** · src L1

```js
// ═══ Hover styling helper ═══
// Nearly every interactive element in this script gets the same treatment:
// mouseenter applies an "active" look, mouselease restores the resting one.
// That pair of listeners was hand-written at ~26 call sites, each with its
// own closure and its own string-pair typos waiting to happen. This module
// is the one idiomatic copy.
//
//   hover(el, over, out)          - apply two style functions
//   hover.props(el, over, out)    - apply two style objects (recommended:
//                                   diffs keys of both, so `out` only needs
//                                   the properties `over` touches)
//   hover.accent(el, opts)        - the panel's standard button hover
//                                   (accent border+text, var(--osu-fav-border)/var(--osu-fav-secondary) resting)
//
// Everything returns the element, so it composes at construction sites:
//   hover.accent(makeBtn("Clear")).addEventListener("click", ...)
//
// Deliberately NOT an event-delegation or CSS-class system: the resting
// styles here are set as inline styles at build time and the helpers must
// stay drop-in compatible with that, without a structural change.
```

**[L949](./osu-local-favorites.user.js#L949)** · src L28

```js
// Style-object form: `over` is applied on enter; every key it touches is
// reset to the value from `out` (or "" when not given) on leave.
```

**[L959](./osu-local-favorites.user.js#L959)** · src L40

```js
// The panel-standard button hover: border and text go accent while resting
// colors come back on leave. `guard` runs before each style application
// (e.g. "only when this row isn't the active one") and may return false to
// skip the styling entirely.
```


## `src/ui/update-card.js`

1 comments · userscript [L970](./osu-local-favorites.user.js#L970) - [L970](./osu-local-favorites.user.js#L970)

**[L970](./osu-local-favorites.user.js#L970)** · src L6

```js
// Shared content for the page-level prompt and the panel overlay. Containers
// own placement and dismissal; this builder owns the card's content and UI.
```


## `src/data/mirrors.js`

9 comments · userscript [L1051](./osu-local-favorites.user.js#L1051) - [L1138](./osu-local-favorites.user.js#L1138)

**[L1051](./osu-local-favorites.user.js#L1051)** · src L3

```js
// ═══ Download Mirrors ═══
// Third-party beatmap mirrors, used as a fallback wherever osu!'s own
// download doesn't work - guests (osu!'s own download button/route is
// gated behind a real logged-in session), beatmaps with downloads disabled,
// or just as an alternative when the official servers are slow. Modeled
// after the mirror list in limjeck/osuplus.
```

**[L1094](./osu-local-favorites.user.js#L1094)** · src L52

```js
// Detects a real logged-in osu! session via the page's own current-user
// JSON blob (empty object "{}" for guests, populated for a real session).
// Used to decide whether "Official Download" is worth offering at all -
// osu!'s download route requires server-side auth and simply doesn't work
// for guests regardless of what our script does.
//
// Memoized on the blob's exact text: buildCard() reaches this via both
// resolveDefaultMirror() and buildDownloadOptions() once per card, so a
// single 500-card panel render used to re-parse the same JSON blob ~1000
// times. Keying the cache on the raw text (not just a one-shot boolean)
// keeps it correct if Turbolinks swaps in a different user blob.
```

**[L1113](./osu-local-favorites.user.js#L1113)** · src L82

```js
// Exported invalidator (see invalidateFavoritesCache() in data/storage.js
// for why this is a function rather than exporting the raw bindings) -
// called from core/init.js's cross-tab sync handler when another tab's
// login state may have changed.
```

**[L1118](./osu-local-favorites.user.js#L1118)** · src L91

```js
// Which video variant to prefer, and whether Official or Mirrors should be
// listed first - both user-configurable in Settings → Download Mirrors.
// Nothing is ever hidden by these; they only decide ordering, so the full
// set of options is always one click away in the dropdown.
```

**[L1118](./osu-local-favorites.user.js#L1118)** · src L95

```js
// "video" | "novideo"
```

**[L1119](./osu-local-favorites.user.js#L1119)** · src L96

```js
// "official" | "mirrors"
```

**[L1120](./osu-local-favorites.user.js#L1120)** · src L97

```js
// "" | "official" | "official_novideo" | "<mirror.key>" | "<mirror.key>_novideo"
```

**[L1122](./osu-local-favorites.user.js#L1122)** · src L99

```js
// Flat, order-independent registry of every possible download destination
// (both Official variants + every mirror's variants), keyed stably so a
// stored "default mirror" choice keeps meaning the same thing no matter
// how the user's video/source-order preferences later reorder the
// dropdown itself. Used to populate the Settings picker and to resolve a
// stored default back into a real URL.
```

**[L1138](./osu-local-favorites.user.js#L1138)** · src L121

```js
// Resolves the stored default-mirror key into an actual {label, url} for
// this beatmap, or null if it can't currently be used - either because
// the setting is unset, the chosen mirror has since been disabled, or
// it's Official but the user isn't signed in. Returning null is the
// signal to fall back to showing the normal dropdown, so this never
// hands back a link that would just fail.
```


## `src/api/previews.js`

6 comments · userscript [L1162](./osu-local-favorites.user.js#L1162) - [L1220](./osu-local-favorites.user.js#L1220)

**[L1162](./osu-local-favorites.user.js#L1162)** · src L5

```js
// ═══ Full-length previews (Hinamizawa music mirror) ═══
// osu!'s own preview clip is a fixed ~10s cut. mirror.hinamizawa.ai runs a
// separate music-streaming API (distinct from its beatmap-download mirror)
// that serves the full track from its own disk when it has one cached, and
// otherwise transparently falls back to proxying the same ~30s official
// clip while it extracts the full song in the background - so pointing
// the preview player at it is a strict upgrade, never a worse experience
// than what we already show. No auth, open CORS, HTTP Range for seeking.
```

**[L1164](./osu-local-favorites.user.js#L1164)** · src L15

```js
// The mirror asks integrations to identify themselves so traffic can be
// attributed and supported. Keep this separate from navigator.userAgent:
// browser media requests control their own forbidden User-Agent header,
// while the metadata request below is made through GM_xmlhttpRequest.
```

**[L1166](./osu-local-favorites.user.js#L1166)** · src L21

```js
// beatmapset id -> Promise<Song|null>
```

**[L1168](./osu-local-favorites.user.js#L1168)** · src L23

```js
// Firefox for Android on some devices (including Redmi models) is much
// less forgiving of a cold cross-origin stream. Keep the mirror as the
// primary source when full-song previews are enabled, but do not make the
// first tap compete with a second GM_xmlhttpRequest cache download. If the
// mirror is unavailable, undecodable, or only has the short clip, the
// player falls back to osu!'s direct preview below.
```

**[L1181](./osu-local-favorites.user.js#L1181)** · src L42

```js
// Fetch only when a user starts a track, never once per visible card. The
// Song response's duration_sec lets us distinguish a genuinely short song
// from the mirror's transitional ~30s osu! preview without delaying the
// click that starts playback.
```

**[L1220](./osu-local-favorites.user.js#L1220)** · src L85

```js
// Preserve the useful metadata across panel re-renders and future plays.
// These fields intentionally match the Music API response names.
```


## `src/data/playback-settings.js`

2 comments · userscript [L1233](./osu-local-favorites.user.js#L1233) - [L1236](./osu-local-favorites.user.js#L1236)

**[L1233](./osu-local-favorites.user.js#L1233)** · src L3

```js
// ═══ Music Playback settings (loop / auto next / shuffle / volume) ═══
```

**[L1236](./osu-local-favorites.user.js#L1236)** · src L7

```js
// 0-100, applied as audio.volume/100
```


## `src/data/media-cache-db.js`

69 comments · userscript [L1252](./osu-local-favorites.user.js#L1252) - [L1961](./osu-local-favorites.user.js#L1961)

**[L1252](./osu-local-favorites.user.js#L1252)** · src L3

```js
// ═══ Media Cache (background covers + audio previews) ═══
// Without this, every reload re-requests every visible cover image, and
// every reopen of the panel re-streams the same preview clips - none of
// it changes between visits, so by default it's pure repeat network
// traffic. This stores both kinds of media as Blobs in IndexedDB, keyed
// by their source URL, and serves them back as local blob: URLs on
// future renders until the entry's chosen expiry passes.
//
// "never" skips the cache store entirely (identical to how this script
// behaved before this feature existed - always straight to the network).
// "always" caches with no expiry; entries only change if the URL itself
// does. Every other mode is a fixed, or user-typed custom, TTL. Applies
// the same way on every platform, including Firefox Android.
```

**[L1252](./osu-local-favorites.user.js#L1252)** · src L16

```js
// "custom"|"30min"|"1h"|"6h"|"12h"|"24h"|"1week"|"1month"|"always"|"never"
```

**[L1270](./osu-local-favorites.user.js#L1270)** · src L34

```js
// TTL in ms, or Infinity for "always" - "never" is handled by callers
// before this is ever reached (they skip the cache store outright).
```

**[L1284](./osu-local-favorites.user.js#L1284)** · src L50

```js
// Partial ("while streaming") downloads live in their own store until the
// whole track has arrived; see startStreamingCacheWrite() at the bottom.
// Bumping the version is what creates it for existing installs - the media
// store and everything already cached in it are left untouched.
```

**[L1286](./osu-local-favorites.user.js#L1286)** · src L56

```js
// Housekeeping limits. Without them the store only ever grew: entries past
// their TTL stayed on disk until the same URL happened to be fetched again,
// half-downloaded tracks that were never replayed stayed forever, and "always"
// had no ceiling at all. Full-length previews are several MB each, so this is
// what keeps a long-lived install from quietly filling the browser's quota.
// The size ceiling is a user setting (Settings -> Media Cache -> Cache size
// limit): oldest entries are dropped past it.
```

**[L1286](./osu-local-favorites.user.js#L1286)** · src L63

```js
// "custom"|"100mb"|"250mb"|"512mb"|"1gb"|"2gb"|"5gb"|"unlimited"
```

**[L1304](./osu-local-favorites.user.js#L1304)** · src L81

```js
// Ceiling in bytes, or Infinity for "unlimited".
```

**[L1310](./osu-local-favorites.user.js#L1310)** · src L88

```js
// ...down to this fraction, so it is not re-triggered every write
```

**[L1311](./osu-local-favorites.user.js#L1311)** · src L89

```js
// abandoned half-downloads
```

**[L1314](./osu-local-favorites.user.js#L1314)** · src L92

```js
// URLs whose stored copy was discarded as unusable (see forgetCachedMedia).
// A lookup that was already in flight when that happened must not put the
// rejected bytes straight back into the memory LRU, or the next play would
// pick the broken copy again.
```

**[L1331](./osu-local-favorites.user.js#L1331)** · src L113

```js
// One sweep shortly after the first open of a page load, out of the
// way of startup work.
```

**[L1333](./osu-local-favorites.user.js#L1333)** · src L117

```js
// Fail soft - callers treat a null db exactly like "cache
// unavailable" and fall back to plain network URLs, same as if
// caching were switched off.
```

**[L1355](./osu-local-favorites.user.js#L1355)** · src L142

```js
// One write, resolved when the transaction has actually committed. It used
// to resolve as soon as put() was queued, so a failed write (quota, storage
// pressure) was invisible to callers - who then deleted the partial chunks
// and remembered the blob as cached even though nothing had been stored.
```

**[L1368](./osu-local-favorites.user.js#L1368)** · src L159

```js
// Resolves true only when the entry is really stored. A failed first attempt
// is most often quota, so the oldest entries are dropped to make room and the
// write is retried once.
```

**[L1371](./osu-local-favorites.user.js#L1371)** · src L165

```js
// Fresh bytes are being written, so this URL is trustworthy again.
```

**[L1379](./osu-local-favorites.user.js#L1379)** · src L174

```js
// Revoke every blob URL handed out from the cache - otherwise clearing
// the IndexedDB store still leaves those object URLs (and the Blobs
// behind them) alive in memory until the tab closes, and any <img>/
// <audio> still pointing at one would keep "working" despite the
// underlying cache entry no longer existing.
```

**[L1386](./osu-local-favorites.user.js#L1386)** · src L186

```js
// Half-downloaded tracks go too - otherwise "Clear cache" would
// report nothing cached while still holding megabytes of partial
// audio that nothing can ever play.
```

**[L1421](./osu-local-favorites.user.js#L1421)** · src L224

```js
// Oldest-cached first, until `bytesToFree` is covered. An entry that still has
// a live blob: URL (the playing track, covers on screen) is in use and is
// skipped, so making room never pulls media out from under the UI.
```

**[L1434](./osu-local-favorites.user.js#L1434)** · src L240

```js
// Frees at least `bytes` by dropping the oldest entries. Resolves the number
// of bytes actually freed (0 = nothing could be dropped).
```

**[L1442](./osu-local-favorites.user.js#L1442)** · src L250

```js
// Housekeeping sweep: drops entries past their TTL, abandoned half-downloads
// and, if the store is over CACHE_MAX_BYTES, the oldest entries. Throttled, and
// safe to call as often as convenient (after each finished download, once
// after the first open).
```

**[L1444](./osu-local-favorites.user.js#L1444)** · src L256

```js
// `force` skips the throttle - used when the user changes the size limit and
// expects the store to shrink right away.
```

**[L1456](./osu-local-favorites.user.js#L1456)** · src L270

```js
// 1. Entries past their TTL can never be served again.
```

**[L1460](./osu-local-favorites.user.js#L1460)** · src L275

```js
// 2. Half-downloads: abandoned (nothing written for a day), or left
// behind for a track whose complete copy is already stored. Rows from
// before chunks were timestamped count as abandoned.
```

**[L1476](./osu-local-favorites.user.js#L1476)** · src L294

```js
// 3. Size cap over what is left.
```

**[L1497](./osu-local-favorites.user.js#L1497)** · src L316

```js
// Used by the Settings panel to show how much is currently stored.
```

**[L1502](./osu-local-favorites.user.js#L1502)** · src L322

```js
// Partial chunks count toward the reported size: they occupy the
// same quota, and hiding them would make "Clear cache" look like it
// freed less than it actually did.
```

**[L1520](./osu-local-favorites.user.js#L1520)** · src L343

```js
// Fetches a URL's raw bytes as a Blob for caching, via GM_xmlhttpRequest
// rather than a page-context fetch(). osu!'s own CDN (assets.ppy.sh /
// b.ppy.sh) doesn't send permissive Access-Control-Allow-Origin headers,
// so a plain fetch() from here is blocked by the browser as a cross-origin
// network error before any bytes ever arrive - the image/audio still
// displays fine via <img>/<audio> (those aren't subject to CORS), but the
// cache store silently never gets populated, which is exactly why caching
// "worked" for nothing. GM_xmlhttpRequest runs outside the page's CORS
// sandbox (same mechanism already used for the GitHub/osu! API calls
// above), so it isn't affected. Falls back to a normal fetch() if this
// userscript manager doesn't support GM_xmlhttpRequest at all.
```

**[L1549](./osu-local-favorites.user.js#L1549)** · src L383

```js
// Reuses one blob: URL per cached source URL for the whole tab's
// lifetime, instead of minting a fresh one every time resolveCachedMediaUrl
// resolves the same cover/preview again (which happens on essentially
// every re-render - sorting, filtering, search, scroll-chunking all
// rebuild cards from scratch). Blob URLs are never garbage-collected just
// because the <img>/<audio> referencing them got removed from the DOM -
// only URL.revokeObjectURL() or a full page unload frees the underlying
// Blob - so without this, a long session doing a lot of re-rendering was
// steadily accumulating orphaned blob URLs (and, for full-length preview
// audio, several-MB Blobs behind each one) that never got released.
// sourceUrl -> objectURL for fresh cached blobs currently in use by <img>/
// <audio> elements. Object URLs live until revoked, so an uncapped map grows
// for the tab's lifetime - a long session browsing thousands of covers kept
// thousands of URLs alive. Capped LRU-style: minting past the cap revokes the
// oldest entry (safe to revoke - entries here are only "expected reuse"
// hints; the next resolve() re-mints from the still-cached Blob).
```

**[L1549](./osu-local-favorites.user.js#L1549)** · src L399

```js
// sourceUrl -> objectURL
```

**[L1554](./osu-local-favorites.user.js#L1554)** · src L404

```js
// re-mint for changed bytes
```

**[L1565](./osu-local-favorites.user.js#L1565)** · src L415

```js
// One definition of "this cache entry is usable right now", shared by the
// playback source choice, the streaming writer's pre-request check and
// resolveCachedMediaUrl below. They each used to re-derive it, so a change
// to the TTL rules could silently make one of them disagree with the others.
```

**[L1571](./osu-local-favorites.user.js#L1571)** · src L425

```js
// A tiny in-memory LRU of fully cached songs. IndexedDB reads are async and
// playback has to choose its source synchronously, inside the click that
// started it - so without this, a song cached seconds ago still opened a
// network request that was then immediately swapped away. With it, a repeat
// play (replay, back/next, loop, an auto-next round trip) starts from the
// local copy with no request at all.
```

**[L1572](./osu-local-favorites.user.js#L1572)** · src L432

```js
// sourceUrl -> { blob, cachedAt }
```

**[L1576](./osu-local-favorites.user.js#L1576)** · src L436

```js
// Explicitly rejected bytes (a local copy that failed to decode) must not
// come back through a late lookup; only a new cachePut clears this.
```

**[L1580](./osu-local-favorites.user.js#L1580)** · src L442

```js
// oldest first
```

**[L1584](./osu-local-favorites.user.js#L1584)** · src L446

```js
// Synchronous: the Blob for url when this session has already seen a fresh
// cached copy, else null. Never touches IndexedDB, so it is safe to call in
// the middle of a click/pointer handler.
```

**[L1591](./osu-local-favorites.user.js#L1591)** · src L456

```js
// LRU touch
```

**[L1596](./osu-local-favorites.user.js#L1596)** · src L461

```js
// Async boolean form of the same question - "is a request for this URL
// pointless?" - for callers that only need to decide whether to fetch.
```

**[L1608](./osu-local-favorites.user.js#L1608)** · src L475

```js
// Background fill for covers (and anything else resolved through
// resolveCachedMediaUrl). Every re-render (sort, filter, search, scroll) asks
// for the same URLs again before the first download has finished, and a first
// load of a big library asks for hundreds at once - so requests for the same
// URL share one download, and only a few run at a time instead of flooding the
// userscript manager with a request per card.
```

**[L1609](./osu-local-favorites.user.js#L1609)** · src L482

```js
// url -> Promise<boolean stored>
```

**[L1636](./osu-local-favorites.user.js#L1636)** · src L509

```js
// Resolves to a URL safe to hand straight to <img src> / <audio src>: a
// local blob: URL when a fresh cached copy exists, otherwise the original
// network URL unchanged - so a cache miss never delays first-time
// playback/display waiting on a full download. A miss also kicks off a
// background fetch to populate the cache for next time; fire-and-forget,
// not awaited by the caller either way. This runs on Firefox Android too
// now - caching should behave the same across browsers/platforms.
```

**[L1652](./osu-local-favorites.user.js#L1652)** · src L532

```js
// The blob just changed (first fetch, or a re-fetch after the old
// entry expired) - drop any object URL for the previous bytes so the
// next resolve mints one for the new blob instead of quietly serving
// stale content forever.
```

**[L1662](./osu-local-favorites.user.js#L1662)** · src L546

```js
// Returns the cached Blob for url when a fresh copy exists (per the current
// TTL setting), or null. Pure read: unlike resolveCachedMediaUrl it never
// kicks off a background fetch and never mints a blob: URL - callers use it
// when they need the raw bytes (playback source swap) rather than something
// to assign to an <img>/<audio> src.
```

**[L1667](./osu-local-favorites.user.js#L1667)** · src L556

```js
// Remember it so the next play of this song can pick the local copy
// synchronously, without even this lookup.
```

**[L1672](./osu-local-favorites.user.js#L1672)** · src L563

```js
// ── Cache-first source selection ────────────────────────────────────
// Playback has to decide its <audio> source *before* it calls play(), and
// on a persistent-cache hit that source has to be the local blob: URL - no
// remote preview request may be issued at all. Two helpers make that
// possible:
//
//   prewarmCachedPreview(url) - kicked off on pointer-down/hover/focus of a
//     card, so the IndexedDB read for that track has normally finished well
//     before its Play button is clicked.
//   lookupCachedBlob(url)     - the click-time question. Answered
//     synchronously (a microtask) when the prewarm, or an earlier play of
//     the same song, already hydrated the entry; otherwise it is one
//     IndexedDB read, bounded so a wedged storage backend can never stall
//     playback. The bound is orders of magnitude longer than a healthy read
//     and stays inside the ~5s transient-activation window a click grants,
//     so the play() that follows is still a gesture-driven call.
```

**[L1673](./osu-local-favorites.user.js#L1673)** · src L580

```js
// url -> in-flight lookup promise
```

**[L1675](./osu-local-favorites.user.js#L1675)** · src L582

```js
// One shared read per URL: a prewarm that is still running when the user
// clicks is awaited rather than restarted, and concurrent callers cannot
// stack duplicate IndexedDB reads.
```

**[L1688](./osu-local-favorites.user.js#L1688)** · src L598

```js
// Fire-and-forget hydration. Safe to call as often as the UI likes: a URL
// already in the LRU or already being read is skipped outright, and the
// read only ever populates the bounded LRU (never the object-URL cache, so
// prewarming tracks the user has not played holds no Blob alive).
```

**[L1695](./osu-local-favorites.user.js#L1695)** · src L609

```js
// Cache-first decision for playback. Resolves to the cached Blob when this
// browser holds a fresh copy, else null - and callers treat null as "use
// the network source". Synchronous fast path when already hydrated.
```

**[L1710](./osu-local-favorites.user.js#L1710)** · src L627

```js
// A timed-out lookup still populates the LRU when it eventually
// resolves, so the next play of this song decides synchronously.
```

**[L1717](./osu-local-favorites.user.js#L1717)** · src L636

```js
// Drops a cached copy entirely - used when the stored bytes turned out to
// be unusable (a local play that will not decode). The next play re-fetches
// from the network and caches a fresh copy.
```

**[L1732](./osu-local-favorites.user.js#L1732)** · src L654

```js
// ── Progressive ("while streaming") cache writes ────────────────────
// Caching a track used to be all-or-nothing: one whole-file GET issued
// alongside the media element's own request, written to IndexedDB only
// once the last byte had arrived, and skipped outright on Firefox Android.
// So a song skipped halfway wasted its entire download, a track whose tab
// was closed cached nothing, and nothing was ever written *while* the
// audio was still playing.
//
// This reads the response body as a stream and persists it in chunks as it
// arrives instead:
//   * bytes land in IndexedDB during playback, not after it finishes,
//   * an interrupted or skipped track keeps its partial chunks and resumes
//     with a Range request on the next play (If-Range, so a track whose
//     bytes changed server-side restarts cleanly instead of splicing two
//     different files together),
//   * completion assembles the chunks into the single `media` record the
//     rest of the cache - including playback's cache-first source swap -
//     already reads from, and the partial chunks are then dropped.
//
// fetch() needs CORS permission, which osu!'s own CDN does not grant; when
// the request is rejected before any bytes land this returns null so the
// caller can fall back to the GM_xmlhttpRequest whole-file path below (that
// one runs outside the page's CORS sandbox).
```

**[L1732](./osu-local-favorites.user.js#L1732)** · src L677

```js
// batch partial writes instead of one per network packet
```

**[L1733](./osu-local-favorites.user.js#L1733)** · src L678

```js
// url -> { promise, cancel }
```

**[L1805](./osu-local-favorites.user.js#L1805)** · src L750

```js
// The GM_ path: one whole-file request, written in a single go. Used when
// fetch() is unavailable or the stream was CORS-blocked before any bytes
// landed. Any partial chunks are discarded once the full copy is in.
```

**[L1809](./osu-local-favorites.user.js#L1809)** · src L757

```js
// Only a committed write may retire the partial chunks or count as
// cached; on a failed write they are still the best copy there is.
```

**[L1822](./osu-local-favorites.user.js#L1822)** · src L772

```js
// Chunks with no validator cannot be trusted to belong to the bytes the
// server would send now, so start over rather than resume onto them.
```

**[L1838](./osu-local-favorites.user.js#L1838)** · src L790

```js
// A 200 while we asked for a range means If-Range failed (the file
// changed) or the server ignored it - the body is the whole file again,
// so the chunks on disk no longer line up with it.
```

**[L1848](./osu-local-favorites.user.js#L1848)** · src L803

```js
// One stored row per flush (~1 MB), not one per network packet: a
// multi-MB song used to become hundreds of tiny rows, each one read back
// and stitched together at the end.
```

**[L1869](./osu-local-favorites.user.js#L1869)** · src L827

```js
// A failed batch leaves a hole, and everything after a hole would be
// spliced onto the wrong offset when the file is assembled - so retry
// once after making room, and otherwise stop with a clean prefix.
```

**[L1880](./osu-local-favorites.user.js#L1880)** · src L841

```js
// keep what already arrived, for a resume later
```

**[L1894](./osu-local-favorites.user.js#L1894)** · src L855

```js
// A connection that dies mid-body can end the stream without an error,
// which used to be cached as if the whole song had arrived - and a
// truncated MP3 still decodes, so it then played short forever. When the
// server declared a length (and nothing re-encoded the body), the bytes
// received must match it; otherwise the chunks stay for a resume.
```

**[L1900](./osu-local-favorites.user.js#L1900)** · src L866

```js
// Chunks are only retired once the assembled copy is really stored.
```

**[L1907](./osu-local-favorites.user.js#L1907)** · src L874

```js
// Nothing usable arrived (CORS-blocked, offline, mirror error) and no
// bytes were persisted - let the caller try the GM_ whole-file path.
```

**[L1917](./osu-local-favorites.user.js#L1917)** · src L886

```js
// Already fully cached (this is the track that is playing from the cache):
// nothing to download, just make sure no half-file chunks are left behind.
```

**[L1921](./osu-local-favorites.user.js#L1921)** · src L892

```js
// A stale/expired entry cannot be resumed onto - drop it with its chunks.
```

**[L1933](./osu-local-favorites.user.js#L1933)** · src L905

```js
// Starts caching `url` while it is being streamed by the media element.
// Returns a Promise<boolean> (true = a complete copy is now cached). Only
// one write per URL can be in flight; a repeat call for the same track
// returns the existing one. `isStillWanted()` is polled as bytes arrive so
// a skipped track stops consuming bandwidth immediately - and the single
// `cancel()` on the returned handle stops it without waiting for the next
// packet.
```

**[L1955](./osu-local-favorites.user.js#L1955)** · src L934

```js
/* already settled */
```

**[L1961](./osu-local-favorites.user.js#L1961)** · src L941

```js
// Used only when the Song metadata could not be read. The mirror's
// transitional preview is about 30 seconds; duration_sec is the preferred
// check because a real song may itself be short.
```


## `src/data/session-state.js`

10 comments · userscript [L1964](./osu-local-favorites.user.js#L1964) - [L2023](./osu-local-favorites.user.js#L2023)

**[L1964](./osu-local-favorites.user.js#L1964)** · src L3

```js
// ═══ Session state: what survives an osu.ppy.sh navigation ═══
// The site is a classic multi-page app - every internal link is a full
// document load, which tears down the panel (scroll position, sort,
// filters, search, open view) and the audio element (track + position).
// GM storage is shared by every osu! page of the browser profile, so it
// carries exactly the pieces that made navigation feel like a reset:
//
//   * Panel view state - restored when the panel is (re-)opened on the
//     next page, so the list comes back with the same filters, sort,
//     search, collection, view and scroll offset it had.
//   * Playback state - the last track and its position, saved throttled
//     while playing and on pagehide. Restoring playback needs a user
//     gesture (autoplay policy), so the next page surfaces the Now
//     Playing bar in a paused "was playing at 1:23" state; one tap on
//     its play control resumes from there, from cache when possible.
//
// Both blobs are small and written at human interaction rate (one scroll
// save per second at most, one playback save per 5s), so unlike the
// favorites payload they cost nothing to persist through the shim.
```

**[L1967](./osu-local-favorites.user.js#L1967)** · src L26

```js
// Anything older than this is a different browsing session - reopening a
// tab hours later should not resurrect stale UI state.
```

**[L1970](./osu-local-favorites.user.js#L1970)** · src L31

```js
// ── Panel view state ────────────────────────────────────────────────
// Shape: {
//   v: 1, at: savedAt,
//   sort: "date", sortAsc: false, search: "",
//   filters: { [categoryId]: { [termKey]: "include" | "exclude" } },
//   collectionId: "", settingsOpen: false, scrollTop: 0,
//   panelOpen: true,
// }
// panelOpen is read once per hard page load by core/init.js to reopen the
// panel automatically; the panel itself maintains every other field.
```

**[L1984](./osu-local-favorites.user.js#L1984)** · src L56

```js
/* session restore is a nicety, never a requirement */
```

**[L1987](./osu-local-favorites.user.js#L1987)** · src L59

```js
// Whether the panel was open when the last osu! page went away. Kept in
// the same blob (same freshness window) rather than its own key, so a
// stale "open" from hours ago expires together with the rest of the view.
```

**[L1992](./osu-local-favorites.user.js#L1992)** · src L67

```js
// ── Playback state ──────────────────────────────────────────────────
// Shape: { v: 1, at: savedAt, id: "12345", position: 83.2, playing: true }
```

**[L2011](./osu-local-favorites.user.js#L2011)** · src L89

```js
/* same nicety rule as above */
```

**[L2017](./osu-local-favorites.user.js#L2017)** · src L95

```js
/* ignore */
```

**[L2020](./osu-local-favorites.user.js#L2020)** · src L98

```js
// ── pagehide flush ──────────────────────────────────────────────────
// One registration point for "the realm is about to die": both blobs are
// saved continuously, but a save scheduled by the scroll/playback
// throttles could still be pending when navigation starts, so this final
// synchronous pass guarantees the freshest value is on disk.
```

**[L2023](./osu-local-favorites.user.js#L2023)** · src L106

```js
/* never block unload */
```


## `src/ui/media-session.js`

13 comments · userscript [L2028](./osu-local-favorites.user.js#L2028) - [L2179](./osu-local-favorites.user.js#L2179)

**[L2028](./osu-local-favorites.user.js#L2028)** · src L4

```js
// ═══ Media Session ═══
// Everything that talks to navigator.mediaSession - the OS-level media
// widget (Android notification / lock screen, macOS Now Playing, Windows
// SMTC). Split out of ui/audio-player.js, which is now only responsible
// for the <audio> element and the in-page mini-player.
//
// Every entry point is defensive on purpose. Media Session is unevenly
// implemented: Firefox Android has it but not setPositionState on older
// builds, some Chromium builds throw on a setActionHandler for an action
// they don't support, and Safari implements a subset. A throw from any of
// these would otherwise propagate into an <audio> event handler and break
// playback control that has nothing to do with the OS widget.
```

**[L2033](./osu-local-favorites.user.js#L2033)** · src L22

```js
// osu!'s canonical cover renditions and their real pixel dimensions.
// Supplying `sizes` lets the OS pick the right rendition instead of
// downloading whichever one happens to be listed first - Android's
// notification wants something small, the lock screen wants the large one.
// Only applied to URLs that match osu!'s own cover path, so a custom or
// cached URL is still offered, just without a size hint.
```

**[L2052](./osu-local-favorites.user.js#L2052)** · src L47

```js
// Returns several renditions rather than one. The previous single-entry
// version handed Android a 900x250 banner for a 64px notification icon,
// which some devices simply refused to decode and rendered as a blank tile.
```

**[L2066](./osu-local-favorites.user.js#L2066)** · src L64

```js
// Host pinning: covers can arrive from an untrusted import (shared
// Gists); only osu!/ppy.sh artwork is handed to MediaSession.
```

**[L2074](./osu-local-favorites.user.js#L2074)** · src L74

```js
// Set metadata only when the track actually changed. The old code rebuilt
// a MediaMetadata on every "play" event, including a resume from pause -
// on Android that re-posts the notification, which visibly flickers the
// artwork and, on some builds, resets the OS widget's seek bar.
```

**[L2092](./osu-local-favorites.user.js#L2092)** · src L96

```js
// A rejected MediaMetadata (bad artwork URL, unsupported field) must
// not leave a stale signature behind, or the next attempt is skipped.
```

**[L2104](./osu-local-favorites.user.js#L2104)** · src L110

```js
// Firefox for Android can expose a live/cross-origin stream to the media
// notification before it has derived a finite HTMLMediaElement duration.
// The Hinamizawa Song response already carries that duration, so it stands
// in rather than publishing the 00:00-00:00 range shown by some devices.
```

**[L2116](./osu-local-favorites.user.js#L2116)** · src L126

```js
// playbackRate must be > 0: the spec rejects 0, which is exactly what a
// media element reports in some paused/stalled states, and the resulting
// throw used to be swallowed - leaving the OS widget frozen on the
// previous track's position for the rest of the session.
```

**[L2121](./osu-local-favorites.user.js#L2121)** · src L135

```js
// Some builds reject position updates while media is transitioning
// between sources; playback itself is unaffected.
```

**[L2128](./osu-local-favorites.user.js#L2128)** · src L144

```js
// Called with no argument, this resets the state. The old code never
// did this, so after playback stopped the OS widget kept showing the
// last track's elapsed time against its full duration.
```

**[L2137](./osu-local-favorites.user.js#L2137)** · src L156

```js
// Unsupported action - the browser tells us by throwing.
```

**[L2141](./osu-local-favorites.user.js#L2141)** · src L161

```js
// Previous/next are registered separately from the transport controls
// because they must reflect whether a queue exists. Registering them
// unconditionally (as before) makes Android draw enabled skip buttons that
// silently do nothing whenever playback was started outside the panel.
```

**[L2179](./osu-local-favorites.user.js#L2179)** · src L203

```js
// fastSeek is what the spec asks us to honour for scrub gestures; it
// is not implemented everywhere, so fall back to a normal seek.
```


## `src/ui/audio-player.js`

47 comments · userscript [L2207](./osu-local-favorites.user.js#L2207) - [L2748](./osu-local-favorites.user.js#L2748)

**[L2207](./osu-local-favorites.user.js#L2207)** · src L16

```js
// ── Cross-page playback session state ──────────────────────────────
// The audio element dies with the page on every osu! navigation, so the
// current track and position are persisted (throttled - timeupdate fires
// ~4x/sec) and the next page's panel offers a one-tap resume from that
// position. See data/session-state.js for the storage layer. Module-scope
// on purpose: one throttle window per page, not per audio element.
```

**[L2222](./osu-local-favorites.user.js#L2222)** · src L37

```js
// Singleton <audio> element, shared across every card's preview button
// and the Now Playing bar. Created once per page load and reused for the
// lifetime of the tab, so its listeners key off dynamic `_np*`/`_queue*`
// properties (reassigned by whichever panel is currently open) rather
// than closing over any one panel's local variables, which would go
// stale the moment that panel is closed and reopened.
```

**[L2225](./osu-local-favorites.user.js#L2225)** · src L46

```js
// Keep a real media element alive for the lifetime of the page. Using a
// normal network URL for playback (rather than swapping in blob: URLs
// after an async cache lookup) keeps Firefox Android's media session tied
// to a conventional media resource and, importantly, preserves the
// original click's user activation for audio.play().
// Firefox Android on Redmi devices starts media more reliably when the
// element is not asked to fetch metadata before the tap. Calling play()
// below still starts the request immediately from the user gesture.
```

**[L2233](./osu-local-favorites.user.js#L2233)** · src L62

```js
// Navigation is the one moment this state actually matters: the next
// osu! page rebuilds its player from whatever this flush saved.
```

**[L2255](./osu-local-favorites.user.js#L2255)** · src L86

```js
// Source URL this track's bytes are cached under (the network URL, not
// the blob: URL the element may end up playing), plus whether the current
// source is that local copy. Owned by ui/main-panel.js
// startPlayback(); initialized here so the page-lifetime element always
// has the properties before any track is chosen.
```

**[L2257](./osu-local-favorites.user.js#L2257)** · src L93

```js
// Cache-first source selection bookkeeping, owned by
// ui/main-panel.js startPlayback(): a monotonic id for the current
// play request (so a source decided after the user moved on is dropped)
// and the track whose source decision is still in flight (so its card's
// button does not act on the previous track's still-assigned src).
```

**[L2269](./osu-local-favorites.user.js#L2269)** · src L110

```js
// Kept as a property so the panel (which owns the Now Playing bar) can
// force a position refresh right after it swaps the source, without
// importing the media-session module itself.
```

**[L2275](./osu-local-favorites.user.js#L2275)** · src L119

```js
// Queue availability can change between tracks (a preview started from
// a card has no queue; one started from the panel list does), so the
// skip handlers are re-evaluated on each play rather than once at
// element creation.
```

**[L2283](./osu-local-favorites.user.js#L2283)** · src L131

```js
// Freeze the OS widget at the exact paused position rather than
// whatever it last extrapolated to.
```

**[L2286](./osu-local-favorites.user.js#L2286)** · src L136

```js
// Deliberately NOT bound to "timeupdate": that event fires every ~250ms
// while foregrounded but gets throttled to roughly once/sec by the
// browser when the tab is backgrounded - which is exactly when someone
// is actually looking at this position (lock screen / OS media widget,
// not our own in-page mini-player). Each throttled call reports a
// position that's already ~1s stale by the time it reaches the native
// widget, so the widget snaps back to it before resuming forward - a
// visible "rewinds 1s every second" stutter. setPositionState() exists
// precisely so the OS can extrapolate the position itself between
// updates; we only need to call it on real discontinuities.
```

**[L2306](./osu-local-favorites.user.js#L2306)** · src L166

```js
// The source has moved off the mirror URL; stop treating a local copy of
// those bytes as the current source, and let object-URL cleanup follow
// the fallback URL from here on.
```

**[L2309](./osu-local-favorites.user.js#L2309)** · src L172

```js
// Cache-first for the official preview too: when a fresh local copy
// exists the element is handed that blob: URL and the remote preview URL
// is never assigned, so no request is made for it. This runs from an
// asynchronous media error, so it reads the synchronous in-memory copy
// rather than awaiting a lookup; a cold/missing entry prewarms for next
// time and uses the network URL exactly as before. A cached copy that
// itself fails is caught by the error handler below, which drops it and
// retries from the network once.
```

**[L2326](./osu-local-favorites.user.js#L2326)** · src L197

```js
// Source replacement can make Firefox briefly report the failed mirror
// as paused before the new preview begins. Keep the panel's mini-player
// attached through that hand-off; the guards ensure an error or a newly
// selected track can still remove it normally.
```

**[L2345](./osu-local-favorites.user.js#L2345)** · src L220

```js
// The fallback can be selected from an asynchronous media error,
// outside the original tap's user-activation task. A rejected play()
// here does not mean the official preview failed; keep Now Playing
// visible so the user can resume it with the play control. A genuine
// media error on this fallback still reaches the error handler below.
// This used to read a variable that belongs to showFavoritesPanel()
// in ui/main-panel.js and was never in scope in this function,
// so the line threw a ReferenceError inside a promise catch. It
// surfaced only as an unhandled rejection, and the mini-player it was
// meant to keep on screen stayed hidden. The helper below already
// makes the same decision, from state that is actually reachable.
```

**[L2356](./osu-local-favorites.user.js#L2356)** · src L242

```js
// Container/MP3 duration rounding is normally sub-second. Permit a
// small margin, but a 30s fallback for a multi-minute song is never
// mistaken for a full track.
```

**[L2362](./osu-local-favorites.user.js#L2362)** · src L251

```js
// Returns true when it has swapped the source, so callers know the
// metadata they are looking at belongs to a clip being discarded.
```

**[L2369](./osu-local-favorites.user.js#L2369)** · src L260

```js
// One handler for everything that has to happen when metadata arrives.
// There used to be three separate "loadedmetadata" listeners whose
// relative order was load-order-dependent; the fallback decision in
// particular has to run before the position is published, or the OS
// widget briefly advertises the duration of a clip we are about to
// throw away.
```

**[L2370](./osu-local-favorites.user.js#L2370)** · src L267

```js
// The mirror endpoint uses a short osu! clip when it has no full
// track. duration_sec, when available, avoids treating a genuinely
// short full song as that fallback.
```

**[L2375](./osu-local-favorites.user.js#L2375)** · src L275

```js
// A mirror can be cold, unavailable, or return a response Firefox cannot
// decode. Retry the official osu! clip once, but only for the source that
// is currently active so a late error from an old track cannot interrupt a
// newly selected one.
```

**[L2378](./osu-local-favorites.user.js#L2378)** · src L282

```js
// A local copy that will not decode (an interrupted write, storage
// corruption, a codec the browser cannot pull out of a Blob) is dropped
// from the cache and retried from the network once instead of looking
// like a dead track. The retry uses whichever URL those bytes were
// cached from, so an unreachable mirror still falls through to the
// official preview by the branch below.
```

**[L2389](./osu-local-favorites.user.js#L2389)** · src L299

```js
// Not seekable until metadata for the retry is in - fine, it starts
// from the top.
```

**[L2402](./osu-local-favorites.user.js#L2402)** · src L314

```js
// The fallback is normally the raw official URL, but it is a blob: URL
// when that preview was served from the cache - compare against
// whichever source it actually selected.
```

**[L2409](./osu-local-favorites.user.js#L2409)** · src L324

```js
// This singleton can dispatch an ended event that was queued by the
// previous network resource after load() has already installed the
// cached Blob. The event target is still this element, so verify its
// current resource really ended before advancing the queue.
```

**[L2411](./osu-local-favorites.user.js#L2411)** · src L330

```js
// Do NOT clearMediaSession() before a loop/auto-next: nulling the
// metadata (even for one synchronous tick before startPlayback()
// re-populates it) can make Android treat the session as ended and
// tear down the notification's foreground service. On a locked
// screen there is nothing left keeping the page alive after that, so
// playback dies a few seconds into the *next* track even though the
// handoff itself looked instantaneous in the console. Only clear the
// session on the branch below where playback is actually stopping.
```

**[L2413](./osu-local-favorites.user.js#L2413)** · src L340

```js
// A rejected play() here (autoplay policy after a long lock-screen
// idle) previously surfaced as an unhandled rejection, and left the
// OS widget advertising "playing" for audio that had stopped.
```

**[L2432](./osu-local-favorites.user.js#L2432)** · src L362

```js
// Single teardown for "playback has stopped for good" - end of queue, or
// both the mirror source and its one official fallback failing.
//
// This was previously two near-identical copies (the "ended" handler and
// resetPlaybackAfterError) which had already drifted apart: only one of
// them reset the card button's _playing flag, so a preview that failed
// outright left its button stuck showing pause until the panel was
// reopened. One copy also dereferenced _activeBar.parentElement with no
// guard, which throws if the row was re-rendered while the clip loaded.
```

**[L2455](./osu-local-favorites.user.js#L2455)** · src L394

```js
// Drop the now-dead skip handlers too, so the OS widget stops offering
// next/previous for a queue that no longer exists.
```

**[L2457](./osu-local-favorites.user.js#L2457)** · src L398

```js
// Playback ended for good (queue exhausted, or every source failed):
// there is no position worth resuming, so the next page must not offer
// a stale "resume" bar either.
```

**[L2460](./osu-local-favorites.user.js#L2460)** · src L404

```js
// Called by the panel when a source fails before any card binding exists.
```

**[L2464](./osu-local-favorites.user.js#L2464)** · src L409

```js
// ── Cache-overtake source swap (gapless) ─────────────────────────────
// Called by the panel when the streaming cache writer finishes a FULL local
// copy while this track is still playing from its network source. The
// element's own connection is then redundant - the whole rest of the song
// is on disk - so the source is swapped to the cached blob, which also
// closes the element's request.
//
// Swapping naively (src = blob; load(); seek; play) produces an audible
// gap: load() flushes the pipeline, then metadata, decode and seek have to
// finish before audio resumes - easily 100ms+. The gap is bridged instead:
//   1. a hidden shadow Audio preloads the blob and starts playing from the
//      live element's position - it covers the handoff audibly;
//   2. the main element warms its pipeline for the same blob meanwhile;
//   3. once the main element can play (canplaythrough on a fully-local blob
//      is near-instant), it is seeked to wherever the shadow got to and
//      started, and the shadow is paused - in the same tick, so the two
//      never sound together and no step of audio is repeated.
// While paused, the swap is silent and needs no bridge at all.
//
// The main element's identity never changes, so every listener, the media
// session and all _np* UI bindings stay attached. The shadow is a
// throwaway with no bindings of its own.
```

**[L2468](./osu-local-favorites.user.js#L2468)** · src L435

```js
// Bind the handoff to this exact playback request. A late cache completion
// must never replace a track selected after the writer started.
```

**[L2487](./osu-local-favorites.user.js#L2487)** · src L456

```js
// Paused (or ended mid-swap): no sound to bridge. The paused position
// survives via the seek below; a paused element reloads silently.
```

**[L2491](./osu-local-favorites.user.js#L2491)** · src L462

```js
// Attach before load so the metadata event cannot race the listener.
```

**[L2500](./osu-local-favorites.user.js#L2500)** · src L472

```js
/* unseekable blob - restart from the top */
```

**[L2508](./osu-local-favorites.user.js#L2508)** · src L480

```js
// Playing: bridge with a shadow element so the re-src gap is inaudible.
// Every failure BEFORE the main element is re-srced aborts with NO-OP
// (network source keeps playing untouched) instead of killing playback.
// After the main element is re-srced, failures leave it paused at the
// correct position with the blob source, so one tap resumes.
```

**[L2514](./osu-local-favorites.user.js#L2514)** · src L491

```js
// The track may change while the swap is in flight. Before the handoff
// the main element must still be on the source we started from; after
// it, still on the blob we staged. Anything else means a newer track
// owns the element and this swap must not touch it (a stale onMeta
// would otherwise seek the new song to the old song's position).
```

**[L2545](./osu-local-favorites.user.js#L2545)** · src L527

```js
// load() can suppress the network element's ended event during handoff.
```

**[L2567](./osu-local-favorites.user.js#L2567)** · src L550

```js
// Watch the bridge explicitly: load() can cancel the network source's
// natural ended event while the main element is being replaced.
```

**[L2568](./osu-local-favorites.user.js#L2568)** · src L553

```js
// A shadow error only aborts BEFORE the handoff; afterwards the main
// element owns playback and the shadow is just a bridge.
```

**[L2581](./osu-local-favorites.user.js#L2581)** · src L568

```js
// The requested seek is not complete until "seeked". Starting
// early can make the bridge play from 0 and roll the main track
// backwards by the time elapsed since playback began.
```

**[L2621](./osu-local-favorites.user.js#L2621)** · src L611

```js
// Shadow is now audible and covering at the live position.
// Remember where we are: after load() the main element reports 0,
// so if the shadow is gone by then, this is the fallback position
// (reading audio.currentTime there restarted the song).
```

**[L2631](./osu-local-favorites.user.js#L2631)** · src L625

```js
// Ignore metadata from the old network resource, and never treat the
// watchdog as proof that the new Blob has metadata ready.
```

**[L2659](./osu-local-favorites.user.js#L2659)** · src L655

```js
// Do not sync to shadow.currentTime here: it can already be
// behind the main player's clock and cause a second rollback.
```

**[L2668](./osu-local-favorites.user.js#L2668)** · src L666

```js
// Keep the bridge alive if the replacement play() is denied;
// its ended handler still performs the normal loop/auto-next.
```

**[L2688](./osu-local-favorites.user.js#L2688)** · src L688

```js
// Never seek backwards to follow a lagging shadow clock.
```

**[L2727](./osu-local-favorites.user.js#L2727)** · src L728

```js
// Leave the shadow running if the main decoder fails to confirm
// its seek, rather than cutting off the track.
```

**[L2748](./osu-local-favorites.user.js#L2748)** · src L752

```js
// Builds the ordered list of download options for a beatmapset. Official
// download offers both a with-video and no-video (confirmed real
// ?noVideo=1 param) variant - previously this was hardcoded to
// video-only. Guests always see mirrors first, since Official won't work
// for them no matter what; logged-in users get their configured order.
```


## `src/ui/popup-menu.js`

3 comments · userscript [L2751](./osu-local-favorites.user.js#L2751) - [L2785](./osu-local-favorites.user.js#L2785)

**[L2751](./osu-local-favorites.user.js#L2751)** · src L1

```js
// Shared shell for the small floating popovers (download, collections,
// filter). Owns everything that used to be copy-pasted into each of them:
// one instance per id (a second tap on the same anchor closes it),
// dismissal on outside click / Escape / page scroll, and placement under the
// anchor, flipping above when it would overflow the viewport.
//
// Returns null when this call merely closed an already-open menu for the same
// anchor. Otherwise { menu, cleanup, show }: fill `menu`, then call show().
```

**[L2766](./osu-local-favorites.user.js#L2766)** · src L24

```js
// A scroll *inside* the menu (long genre/tag or collections list) must not
// close it; only page/panel scrolls that move the anchor away do.
```

**[L2785](./osu-local-favorites.user.js#L2785)** · src L45

```js
// Deferred so the click that opened the menu doesn't immediately close it.
```


## `src/ui/download-menu.js`

2 comments · userscript [L2821](./osu-local-favorites.user.js#L2821) - [L2854](./osu-local-favorites.user.js#L2854)

**[L2821](./osu-local-favorites.user.js#L2821)** · src L34

```js
// Shows a small popover of download options (official + enabled mirrors)
// anchored to the triggering element. Appended to <body> - not the
// scrollable panel list - so it's never clipped by overflow:auto. Closes
// on outside click, Escape, or if any ancestor (e.g. the panel list)
// scrolls out from under it.
```

**[L2854](./osu-local-favorites.user.js#L2854)** · src L73

```js
// ── Genre + Tags term collection ──
// Builds two frequency-counted term lists from the current favorites:
// one from the `genre` field (osu!'s own taxonomy - a handful of values),
// one from the freeform `tags` field (can be large). Each favorite counts
// once per unique term even if it shows up twice (e.g. a tag repeated).
// Any tag string that collides with a genre value is dropped from the tag
// list so the same term never appears twice across both sections.
//
// Tag text gets light cleanup before it's used as a dedup key: NFKC
// normalization folds full-width Latin letters and other compatibility
// variants down to their plain form (so e.g. a full-width "Ｋａｓａｉ" and
// an ordinary "Kasai" collapse into one entry instead of two near-
// duplicate rows), and stray leading/trailing punctuation is trimmed.
// Display text keeps the normalized form's original casing/script -
// this only removes accidental duplicates, it doesn't translate or
// otherwise rewrite non-Latin tags.
```


## `src/ui/genre-filter.js`

4 comments · userscript [L2857](./osu-local-favorites.user.js#L2857) - [L2889](./osu-local-favorites.user.js#L2889)

**[L2857](./osu-local-favorites.user.js#L2857)** · src L1

```js
// ── Genre + tag term extraction ──
// The popover that renders these lives in ui/filter-menu.js and the
// category wiring in ui/filters.js; this module owns only the question of
// what counts as a genre, what counts as a tag, and how a tag is spelled.
```

**[L2864](./osu-local-favorites.user.js#L2864)** · src L12

```js
// lowercase key -> { display, count }
```

**[L2885](./osu-local-favorites.user.js#L2885)** · src L33

```js
// A term that's ever used as an actual genre value is a genre, not a tag.
```

**[L2889](./osu-local-favorites.user.js#L2889)** · src L38

```js
// Whether a favorite matches a given genre/tag filter key (both compared
// lowercase, tags run through the same NFKC-normalize + trim as the
// popover list) - true if it's that favorite's genre, or one of its tags.
```


## `src/ui/filter-menu.js`

6 comments · userscript [L2899](./osu-local-favorites.user.js#L2899) - [L3083](./osu-local-favorites.user.js#L3083)

**[L2899](./osu-local-favorites.user.js#L2899)** · src L4

```js
// ── Generic filter popover ──
// One popover implementation shared by every toolbar filter (Date, Title,
// Artist, Status, Genre). It was previously written once, inline, for the
// genre filter; every other toolbar button was sort-only. Generalising it
// here is what lets all five categories behave identically:
//
//   3-tap cycle per row: neutral -> include (green) -> exclude (red) -> neutral
//
// Within one category, "include" terms are OR'd together and any "exclude"
// term always drops the entry, even if it would otherwise match an include.
// (Across categories the results are AND'd - see data model in ui/filters.js.)
//
// `state` is { [termKey]: "include" | "exclude" }; onApply is called after
// every tap with a fresh copy, so the caller re-renders live without the
// menu closing.
//
// `config`:
//   collect()      -> [{ label, terms: [{ key, display, count }], cap? }]
//   hint           -> the small explainer line at the top
//   searchable     -> show the live filter box (for long lists)
//   placeholder    -> filter box placeholder
//   emptyText      -> shown when collect() returns nothing at all
//   sortOptions    -> [{ asc, label }] pinned above everything else - the
//                     category's own two-way sort (Newest/Oldest, A-Z/Z-A).
//                     Omitted entirely for a category with no natural order
//                     (Status). Selecting one re-sorts the whole list; it is
//                     a single live choice, not an include/exclude term, so
//                     it has no neutral state and clicking the active option
//                     again is a no-op.
//   isSortActive   -> whether THIS category currently drives the list order
//   sortAsc        -> current direction, meaningful only if isSortActive
//   onSortSelect(asc) -> called on a sort pick; omitted if sortOptions is
```

**[L2901](./osu-local-favorites.user.js#L2901)** · src L39

```js
// Long lists (tags, artists) used to build a DOM row per term on open,
// which is where the multi-second "click handler" jank came from. Rows are
// capped; the live filter box (with its own larger cap) reaches the rest.
```

**[L2917](./osu-local-favorites.user.js#L2917)** · src L58

```js
// ── Sort row ──
// Sits above the term list because it answers a different question
// ("what order is the whole list in") from everything below it ("which
// rows are in the list at all"). A single live choice - no neutral state,
// so the two options just swap which one is highlighted.
```

**[L2944](./osu-local-favorites.user.js#L2944)** · src L90

```js
// already active
```

**[L3014](./osu-local-favorites.user.js#L3014)** · src L160

```js
// Build off-DOM, then attach once - avoids a forced layout per row.
```

**[L3083](./osu-local-favorites.user.js#L3083)** · src L230

```js
// Closes whichever filter popover is open, if any. Used when the panel is
// torn down or the view switches to Settings, so a popover is never left
// floating over unrelated content.
```


## `src/ui/filters.js`

7 comments · userscript [L3089](./osu-local-favorites.user.js#L3089) - [L3358](./osu-local-favorites.user.js#L3358)

**[L3089](./osu-local-favorites.user.js#L3089)** · src L4

```js
// ── Toolbar filter categories ──
// Date / Title / Artist / Status used to be sort-only buttons while Genre
// was the single real filter. Each category now carries filter terms of its
// own, and all of them go through the same popover (ui/filter-menu.js) and
// the same include/exclude semantics:
//
//   within a category : includes are OR'd, any exclude always drops the entry
//   across categories : results are AND'd
//
// A descriptor is { id, label, searchable, collect(favs), matches(f, key) }.
// `collect` returns popover sections; `matches` answers whether one favorite
// satisfies one term key. Sorting stays a separate control - see the sort
// row in ui/main-panel.js.
```

**[L3091](./osu-local-favorites.user.js#L3091)** · src L20

```js
// Date terms are deliberately cumulative ranges rather than disjoint
// buckets: "Last 30 days" should include what "Last 7 days" matched, which
// is how anyone reads a date filter. Counts follow the same rule.
```

**[L3132](./osu-local-favorites.user.js#L3132)** · src L64

```js
// Title has no natural taxonomy, so it filters by first character - the
// same grouping an alphabetical list would show. Non-Latin titles (common
// on osu!) collapse into one "Other" row rather than being dropped.
```

**[L3195](./osu-local-favorites.user.js#L3195)** · src L130

```js
// osu!'s own ranking states, in the order the website presents them rather
// than by count - a status list that reorders itself as the library grows
// is harder to use than a fixed one.
```

**[L3250](./osu-local-favorites.user.js#L3250)** · src L188

```js
// A category with `sortField` set also drives the main list's ordering, and
// carries `sortOptions` for the two-way choice pinned at the top of its own
// popover (see filter-menu.js) - there is no separate sort row in the
// toolbar; each button now does both jobs. `sortField` is the key
// renderList()'s comparator switches on (ui/main-panel.js), and each
// option's `asc` is the sortAsc value that choice sets. Status has neither:
// ranking status has no natural order worth sorting the whole list by, so it
// stays filter-only.
```

**[L3334](./osu-local-favorites.user.js#L3334)** · src L280

```js
// Flattening the state once per render, rather than per favorite, keeps a
// 500-row rebuild from re-deriving the same include/exclude lists 500 times.
```

**[L3358](./osu-local-favorites.user.js#L3358)** · src L306

```js
// Convenience wrapper for the popover: hands each category the current
// favorites store without every call site importing storage.
```


## `src/ui/collections-menu.js`

1 comments · userscript [L3475](./osu-local-favorites.user.js#L3475) - [L3475](./osu-local-favorites.user.js#L3475)

**[L3475](./osu-local-favorites.user.js#L3475)** · src L117

```js
// ── Per-card "add to collection" popover ──
// Toggle-style checklist (a map can belong to several collections at once),
// plus the same inline "new collection" creator as the toolbar selector.
```


## `src/api/gist-backup.js`

11 comments · userscript [L3559](./osu-local-favorites.user.js#L3559) - [L3692](./osu-local-favorites.user.js#L3692)

**[L3559](./osu-local-favorites.user.js#L3559)** · src L4

```js
// ═══ GitHub Gist Backup ═══
```

**[L3561](./osu-local-favorites.user.js#L3561)** · src L7

```js
// ── osu! API v2 (OAuth2 authorization-code) storage keys ──
```

**[L3563](./osu-local-favorites.user.js#L3563)** · src L10

```js
// {access,refresh,expires_at}
```

**[L3566](./osu-local-favorites.user.js#L3566)** · src L13

```js
// The redirect URI users must register on their osu! OAuth application.
// Must match EXACTLY, including the trailing slash.
```

**[L3571](./osu-local-favorites.user.js#L3571)** · src L20

```js
// "private" | "public"
```

**[L3614](./osu-local-favorites.user.js#L3614)** · src L63

```js
// Looks for a gist already containing our backup filename - lets a
// reconnect (new browser/device) pick up an existing backup instead of
// silently creating a duplicate.
```

**[L3621](./osu-local-favorites.user.js#L3621)** · src L73

```js
// GitHub reports each gist's real visibility as a boolean `public` on the
// gist object (list, get, create and update responses all carry it). This is
// the source of truth - the stored GH_PRIVACY_KEY is only ever a mirror of it
// for a linked gist, and only decides visibility for a gist not yet created.
```

**[L3626](./osu-local-favorites.user.js#L3626)** · src L82

```js
// Links a gist as the backup target and adopts its real visibility, so the
// Settings toggle shows what the gist actually is instead of a default.
```

**[L3635](./osu-local-favorites.user.js#L3635)** · src L93

```js
// Asks GitHub what a linked gist really is, and syncs the stored setting to
// it. Resolves "public" | "private", or null when it could not be read
// (offline, token revoked) - callers must treat null as "unknown" and leave
// the setting alone rather than guess.
```

**[L3657](./osu-local-favorites.user.js#L3657)** · src L119

```js
// Fetches and parses the backup file from a gist. Falls back to raw_url
// when GitHub truncates large file content in the API response.
```

**[L3692](./osu-local-favorites.user.js#L3692)** · src L156

```js
// Pulls a gist id out of either a raw id or a pasted gist URL
// (https://gist.github.com/user/<id> or the api.github.com form).
```


## `src/api/rate-pool.js`

28 comments · userscript [L3701](./osu-local-favorites.user.js#L3701) - [L3852](./osu-local-favorites.user.js#L3852)

**[L3701](./osu-local-favorites.user.js#L3701)** · src L3

```js
// ═══ Cross-page request gate (leader-elected) ═══
// Stage 3 of the cross-page API work. Stages 1-2 moved the response cache
// and the 429 backoff into GM storage, but the pacing queue itself stayed
// per-page (a promise chain cannot outlive its document): N open tabs still
// dispatched N independent ~1 req/s streams against the one OAuth token the
// whole browser shares. This module collapses those queues into ONE:
//
//   * navigator.locks (Web Locks API) elects exactly one leader page for the
//     whole origin. The lock is held for the realm's lifetime and is
//     released by the browser itself on navigation/close - no heartbeats,
//     no split-brain election timers.
//   * Followers send their requests to the leader over a dedicated
//     BroadcastChannel; the leader executes them through its own
//     _osuApiGate (1.05s spacing, Retry-After, exponential backoff) and
//     posts the response back.
//   * Every failure mode degrades to today's behavior: no Web Locks (older
//     Safari/Firefox), no BroadcastChannel, leader death mid-request, or an
//     RPC timeout all fall through to dispatching locally. Worst case is a
//     brief double dispatch - never a lost or stuck request.
//
// Deliberately NOT covered here: token refresh. The leader's gate serializes
// whatever it executes, and the cross-tab token races that concurrent
// refresh could cause are unchanged by queueing; the refresh grant is
// deduplicated per-page already (osu-api.js _osuApiRefreshInFlight).
```

**[L3703](./osu-local-favorites.user.js#L3703)** · src L30

```js
// A leader that navigated away mid-request never replies; the follower
// re-dispatches locally after this. Generous on purpose: the leader's gate
// may legitimately be waiting out a Retry-After of many seconds.
```

**[L3705](./osu-local-favorites.user.js#L3705)** · src L35

```js
// Short fuse for a follower that has not yet heard any leader. It must
// exceed one full gate slot (the pacing gap plus fetch latency, ~1.5-2s),
// or a live-but-busy leader - exactly the case under load - would be
// wrongly declared dead and the follower would re-dispatch locally,
// duplicating the request the leader is already pacing.
```

**[L3709](./osu-local-favorites.user.js#L3709)** · src L44

```js
// request id -> { resolve, reject, timer } for follower-side calls in flight.
```

**[L3710](./osu-local-favorites.user.js#L3710)** · src L46

```js
// Only one leader-side executor is needed; see registerLeaderExecutor().
```

**[L3718](./osu-local-favorites.user.js#L3718)** · src L55

```js
// Node: don't hold the process open
```

**[L3729](./osu-local-favorites.user.js#L3729)** · src L66

```js
// Follower request: only the leader answers. A stale page that lost the
// lock but hasn't noticed simply forwards to the leader-side executor,
// which is only registered while actually holding the lock.
```

**[L3738](./osu-local-favorites.user.js#L3738)** · src L78

```js
/* channel died - follower times out and retries locally */
```

**[L3754](./osu-local-favorites.user.js#L3754)** · src L94

```js
// not ours
```

**[L3766](./osu-local-favorites.user.js#L3766)** · src L106

```js
// A leader announced itself. Followers stop dispatching locally and
// start routing through it. This is a routing hint only - correctness
// comes from the Web Lock - so a forged or stale hello costs at most
// one RPC timeout before this page falls back to local dispatch.
```

**[L3770](./osu-local-favorites.user.js#L3770)** · src L114

```js
// Stable per-page id so replies are routed to exactly the page that asked
// and hello announcements can be attributed.
```

**[L3773](./osu-local-favorites.user.js#L3773)** · src L119

```js
// ── Election ────────────────────────────────────────────────────────
// Web Locks queues blocked requests: when the current leader navigates
// away, the browser hands the lock to the next waiter, which becomes the
// new leader. If the lock request is granted with ifAvailable and it is
// already held, this page stays a follower and never retries the election
// until it itself hears the channel is leaderless again - but simpler and
// just as correct: try once per page load, and again whenever an RPC
// timeout suggests the leader vanished.
```

**[L3780](./osu-local-favorites.user.js#L3780)** · src L134

```js
// requestViaPool() must not attach a second copy
```

**[L3786](./osu-local-favorites.user.js#L3786)** · src L140

```js
// someone else leads; stay a follower
```

**[L3790](./osu-local-favorites.user.js#L3790)** · src L144

```js
// The callback's returned promise is what actually holds the lock;
// never resolving keeps it until the realm dies (navigation, tab
// close), at which point the browser auto-releases it.
```

**[L3792](./osu-local-favorites.user.js#L3792)** · src L149

```js
/* lock manager hiccup: stay a follower, local dispatch still works */
```

**[L3793](./osu-local-favorites.user.js#L3793)** · src L150

```js
/* same */
```

**[L3796](./osu-local-favorites.user.js#L3796)** · src L153

```js
// A follower that gave up on the leader may retry the election: the old
// leader's lock might have been released by now (its page navigated away).
```

**[L3800](./osu-local-favorites.user.js#L3800)** · src L159

```js
// Re-arm the once-per-page election guard.
```

**[L3801](./osu-local-favorites.user.js#L3801)** · src L161

```js
// If some other page already took over, its reply wins; ours is harmless
// because ifAvailable makes us a no-op follower when the lock is held.
```

**[L3806](./osu-local-favorites.user.js#L3806)** · src L168

```js
// ── Follower-side call ─────────────────────────────────────────────
// Resolves with the response data when another page handled the request,
// or null when the caller must dispatch locally. Never rejects: every
// failure is "do it yourself" so osuApiGet() can fall through without
// nested catch games. A rateLimited RPC error is re-thrown to the caller
// as { rateLimited: true } so the existing retry path can wait it out
// instead of double-dispatching into a window the server just rejected.
```

**[L3807](./osu-local-favorites.user.js#L3807)** · src L176

```js
// leaders serve themselves
```

**[L3814](./osu-local-favorites.user.js#L3814)** · src L183

```js
// A page that just loaded has not heard the leader's last
// announceLeadership() yet. Rather than dispatch locally until whenever
// the leader next completes a request (idle leaders announce nothing),
// probe: post the request anyway with a short fuse. A live leader
// answers within a few ms; if nothing comes back, this page pays the
// sub-second probe cost once and dispatches locally - and learns the
// leader from the first announce that does arrive.
```

**[L3823](./osu-local-favorites.user.js#L3823)** · src L199

```js
// Leader died or hung: let this page dispatch locally, and try to
// take the now-vacant leadership.
```

**[L3842](./osu-local-favorites.user.js#L3842)** · src L220

```js
// Called by osu-api.js on every gate completion: tells followers who the
// leader is. (Web Locks has no "who holds it" API, so the leader announces
// itself; the announcement is not trusted for correctness - only the lock
// is - it just decides whether a follower tries RPC or dispatches locally.)
```

**[L3847](./osu-local-favorites.user.js#L3847)** · src L229

```js
/* followers will dispatch locally until the next hello */
```

**[L3850](./osu-local-favorites.user.js#L3850)** · src L232

```js
// ── osu-api.js integration seam ─────────────────────────────────────
// execute(path) must run the gated, cached, token-managed request in THIS
// page and return its data / throw its errors. registerPool(execute)
// wires the whole election; it is safe to call on every osu! page load.
```

**[L3852](./osu-local-favorites.user.js#L3852)** · src L238

```js
// Followers learn the current leader from its next announceLeadership()
// (there is deliberately no discovery handshake). Until then they
// dispatch locally - correct, just uncoordinated for a few seconds.
```


## `src/api/osu-api.js`

61 comments · userscript [L3855](./osu-local-favorites.user.js#L3855) - [L4292](./osu-local-favorites.user.js#L4292)

**[L3855](./osu-local-favorites.user.js#L3855)** · src L9

```js
// ═══ osu! API v2 - OAuth2 authorization-code flow ═══
// Same mechanism standard osu! extensions use: the user creates an OAuth
// application on their osu! account settings (new OAuth app), enters its
// Client ID + Client Secret in LOF's settings, and registers exactly
// https://osu.ppy.sh/ as the callback URL. The script
// then drives the full flow itself:
//   1. osuApiStartAuth()      → navigates to /oauth/authorize with a random state
//   2. osu! redirects back to /?code=…&state=…
//   3. osuApiHandleOAuthCallback() (runs at document-start) exchanges the
//      code at /oauth/token, stores access+refresh tokens and removes the
//      OAuth parameters before osu!'s page scripts run.
//   4. osuApiGetToken() transparently refreshes via refresh_token grant.
//
// All token traffic is same-origin (https://osu.ppy.sh → itself), so plain
// fetch() works - no GM_xmlhttpRequest / CORS involved.
```

**[L3869](./osu-local-favorites.user.js#L3869)** · src L39

```js
// Use cryptographic randomness for the OAuth CSRF token.
```

**[L3884](./osu-local-favorites.user.js#L3884)** · src L55

```js
// osu! answers /oauth/authorize with 401 (rendered as a plain browser
// error, no osu! page) when the Application Callback URL registered for
// this Client ID does not exactly match our redirect_uri. Probe the exact
// authorize URL first and route the user back with an explanation instead
// of leaving them on an opaque error page.
```

**[L3902](./osu-local-favorites.user.js#L3902)** · src L78

```js
// Pre-flight itself failed (offline etc.) - still attempt the redirect,
// the browser will surface its own error.
```

**[L3907](./osu-local-favorites.user.js#L3907)** · src L85

```js
// osu! documents this endpoint as application/x-www-form-urlencoded. A
// JSON body can make the authorization-code exchange fail even after the
// user successfully approves the app.
```

**[L3933](./osu-local-favorites.user.js#L3933)** · src L114

```js
// Verify the new bearer token against an uncached identity endpoint. A
// successful token response alone does not prove that the API accepts it.
```

**[L3955](./osu-local-favorites.user.js#L3955)** · src L138

```js
// refresh 1 min early
```

**[L3959](./osu-local-favorites.user.js#L3959)** · src L142

```js
// Returns a Promise<string> with a valid access token. Refreshes (and
// retries once after a refresh) automatically. Rejects when not configured
// or when both access and refresh tokens are dead.
```

**[L3966](./osu-local-favorites.user.js#L3966)** · src L152

```js
// Deduplicate concurrent refreshes
```

**[L3967](./osu-local-favorites.user.js#L3967)** · src L154

```js
// Per osu! docs: the refresh grant is also form-urlencoded and re-states
// the original scope; omitting scope would also be accepted (existing
// scopes are reused), but being explicit avoids any manager-side
// normalization surprises.
```

**[L3977](./osu-local-favorites.user.js#L3977)** · src L168

```js
// Discard credentials only when osu! rejects them. Network/server
// failures are transient; keep the refresh token for the next try.
```

**[L3985](./osu-local-favorites.user.js#L3985)** · src L178

```js
// ── Rate limiting / queuing (per https://osu.ppy.sh/docs/index.html) ──
// osu! asks clients to stay under ~60 requests/minute (≈1/sec), honor
// Retry-After on HTTP 429, use exponential backoff, and cache responses.
// All of that is enforced centrally here so every osuApiGet() caller is
// compliant regardless of where the call originates.
//
// Cross-page state (Stage 1 of the cross-page API work): the response
// cache and the 429 backoff now live in GM storage, which every osu.ppy.sh
// page shares, so tab B hits tab A's cached responses and tab A's 429s
// immediately throttle tab B. The queue itself (_osuApiQueueTail) stays
// per-realm - a JS promise chain cannot outlive its document - until the
// leader-election stage; multi-tab pacing is therefore additive, but the
// shared cache removes the duplicate *requests* the duplicate queues used
// to issue. The localStorage GM fallback is deliberately excluded from
// shared-cache writes: it re-serializes the whole store per write, the
// favorites payload already dominates that budget, and those environments
// are rare.
```

**[L3985](./osu-local-favorites.user.js#L3985)** · src L195

```js
// ≥1s between requests
```

**[L3986](./osu-local-favorites.user.js#L3986)** · src L196

```js
// serializes request pacing (per page)
```

**[L3987](./osu-local-favorites.user.js#L3987)** · src L197

```js
// absolute ts while server says wait (this page)
```

**[L3988](./osu-local-favorites.user.js#L3988)** · src L198

```js
// grows exponentially on repeat 429s (this page)
```

**[L3989](./osu-local-favorites.user.js#L3989)** · src L199

```js
// { v:1, entries:{ path:{d,c} } }
```

**[L3990](./osu-local-favorites.user.js#L3990)** · src L200

```js
// { until, backoff }
```

**[L3991](./osu-local-favorites.user.js#L3991)** · src L201

```js
// entries persisted in GM storage
```

**[L3992](./osu-local-favorites.user.js#L3992)** · src L202

```js
// manager storage safety valve
```

**[L3994](./osu-local-favorites.user.js#L3994)** · src L204

```js
// In-memory mirror of the shared cache (read-through; no per-request GM read).
// One entry per path: { d: data, c: cachedAt }. Capacity bound stays in
// memory only; the store carries the newest shared entries up to its cap.
```

**[L3994](./osu-local-favorites.user.js#L3994)** · src L207

```js
// path → { d, c }
```

**[L3996](./osu-local-favorites.user.js#L3996)** · src L209

```js
// Pre-encoded copies of the entries destined for GM storage (path →
// { j: "<json string>", c: ts }). Written once per response, not once per
// flush, so the throttled flush never re-serializes payloads.
```

**[L3997](./osu-local-favorites.user.js#L3997)** · src L213

```js
// Throttle for persisting the shared cache: entries land in GM storage at
// most once per second (flush coalesces everything since the last write).
```

**[L3999](./osu-local-favorites.user.js#L3999)** · src L217

```js
// ── Shared 429 backoff state (read/write helpers) ──
```

**[L4009](./osu-local-favorites.user.js#L4009)** · src L228

```js
// Writes are timestamp-compared so a late write from a tab that saw an
// OLDER rate-limit state cannot roll a newer one back (GM storage has no
// CAS). A clear (until=0) always passes: callers only issue clears after
// observing that the shared window has already expired, and a clear that
// races a fresh 429 from another page costs at most one extra 429 there.
```

**[L4012](./osu-local-favorites.user.js#L4012)** · src L236

```js
// stale writer - keep the newer state
```

**[L4014](./osu-local-favorites.user.js#L4014)** · src L238

```js
/* pacing degrades to local-only, which is fine */
```

**[L4017](./osu-local-favorites.user.js#L4017)** · src L241

```js
// Flush anything still pending when the page goes away - the 1s throttle
// would otherwise lose the last second's worth of responses on navigation
// or tab close, which is exactly the moment before the next page starts
// asking for them. Function/const declarations above are hoisted enough
// for this handler: it only runs after the module has fully evaluated.
```

**[L4027](./osu-local-favorites.user.js#L4027)** · src L256

```js
// Serializes every API call through one queue with ≥OSU_API_MIN_GAP_MS
// spacing, plus any server-mandated or backoff wait before dispatching.
// The wait is computed from BOTH this page's own backoff vars and the
// shared GM state, so another page's 429 throttles this one immediately
// (see the Stage 1 note above).
```

**[L4043](./osu-local-favorites.user.js#L4043)** · src L277

```js
// Exported for the cross-page smoke test; production callers go through
// osuApiFetchBeatmapset and the enrichment paths.
```

**[L4045](./osu-local-favorites.user.js#L4045)** · src L281

```js
// Docs good-practice #4: cache retrieved data and reuse it. Memory first,
// then the shared GM store (see _osuApiCacheGet) - so a response another
// page already fetched is served locally with no request at all.
```

**[L4054](./osu-local-favorites.user.js#L4054)** · src L293

```js
// Honor the server's Retry-After, then apply exponential backoff
// for any further 429s (docs good-practice #3). Persisted to GM
// storage so every other osu.ppy.sh page throttles too.
```

**[L4061](./osu-local-favorites.user.js#L4061)** · src L303

```js
// successful window - reset backoff
```

**[L4062](./osu-local-favorites.user.js#L4062)** · src L304

```js
// A success after the shared backoff window has expired also clears
// it for every other page. The until>0 guard means we only clear a
// window that has already lapsed - an ACTIVE Retry-After from
// another page is never erased by this page's success.
```

**[L4067](./osu-local-favorites.user.js#L4067)** · src L313

```js
// Access token died early: expire it while preserving the refresh
// token, then let osuApiGetToken() exchange that refresh token.
```

**[L4083](./osu-local-favorites.user.js#L4083)** · src L331

```js
// The full gated pipeline (shared-cache write, 429 backoff, retry) in
// this page. The rate pool both executes requests for follower pages
// (leader side) and hands this page's own requests to a leader when one
// exists (follower side) - collapsing every open page's pacing queue
// into one. See api/rate-pool.js for the election and failure rules.
```

**[L4084](./osu-local-favorites.user.js#L4084)** · src L337

```js
// One transparent retry after a rate-limit wait has elapsed.
```

**[L4093](./osu-local-favorites.user.js#L4093)** · src L347

```js
// followers learn who leads from every completion
```

**[L4096](./osu-local-favorites.user.js#L4096)** · src L350

```js
// Last-resort: a network failure after a cache miss may still find a
// STALE copy in the shared store - a previous page fetched this path in
// an earlier session and the entry outlived its in-memory caches. For
// read-only lookups (beatmapset metadata, user profiles) stale data
// beats a hard error; the next successful pass overwrites it.
```

**[L4104](./osu-local-favorites.user.js#L4104)** · src L363

```js
// Follower first: when another page leads, route through it. Resolves
// null (no leader / no channel / timeout) to dispatch here, or with a
// rateLimited error object to be retried after the shared wait - never
// with a silent duplicate dispatch.
```

**[L4106](./osu-local-favorites.user.js#L4106)** · src L369

```js
// The leader's window is in the shared store; the same retry-after
// wait applies locally.
```

**[L4116](./osu-local-favorites.user.js#L4116)** · src L381

```js
// One pool registration per page: this page offers itself as the leader
// (the Web Lock decides), and executes follower requests through the same
// gated pipeline above. Registered lazily on module load; safe in every
// environment because every primitive degrades to local dispatch.
```

**[L4118](./osu-local-favorites.user.js#L4118)** · src L387

```js
// A past-TTL copy straight from the shared store, bypassing freshness
// entirely. Used only by the osuApiGet failure path: stale-but-plausible
// data beats an error for read-only lookups.
```

**[L4133](./osu-local-favorites.user.js#L4133)** · src L405

```js
// Evict oldest inserted entry
```

**[L4137](./osu-local-favorites.user.js#L4137)** · src L410

```js
// Shared-cache side: encode once (the stringified payload is what GM
// storage actually persists), then flush on a 1s throttle so a bulk run
// costs one write per second instead of one per response. Encoded strings
// are stored as strings, so flushes never re-serialize the whole store.
```

**[L4141](./osu-local-favorites.user.js#L4141)** · src L418

```js
// Drop the oldest-encoded entry; it remains in the in-memory cache.
```

**[L4146](./osu-local-favorites.user.js#L4146)** · src L424

```js
/* unencodable response - memory-only caching for it */
```

**[L4149](./osu-local-favorites.user.js#L4149)** · src L427

```js
// ── Shared response cache storage ──
// Store shape: { v:1, entries:{ path:{ j:"<json string>", c:ts } } }. Values
// are pre-encoded JSON strings on purpose: writes stay cheap (no whole-store
// re-serialization) and reads parse only the entry actually requested.
// Cross-tab coherence is intentionally best-effort: each page flushes its
// own view (last writer wins), so a concurrent page's brand-new entries can
// be dropped from the store until its next flush re-adds them. Losing cache
// entries is always benign - the worst case is one duplicate request.
```

**[L4149](./osu-local-favorites.user.js#L4149)** · src L435

```js
// { raw, at } - parsed store, short TTL
```

**[L4172](./osu-local-favorites.user.js#L4172)** · src L458

```js
// Merge with what this page last knew from the store so entries written
// by another page (and not superseded locally) survive the rewrite.
```

**[L4182](./osu-local-favorites.user.js#L4182)** · src L470

```js
/* a failed shared write only costs cross-tab hits */
```

**[L4185](./osu-local-favorites.user.js#L4185)** · src L473

```js
// Synchronous read path for osuApiGet: memory first, then one hydrate from
// the shared store (bounded by the snapshot TTL above, so a run of cache
// misses costs at most one GM read per 2s, not one per miss).
```

**[L4199](./osu-local-favorites.user.js#L4199)** · src L490

```js
// corrupt entry - treat as a miss, network refetches
```

**[L4209](./osu-local-favorites.user.js#L4209)** · src L500

```js
// Runs at document-start on the registered homepage callback. Exchange the
// code before osu!'s application scripts can inspect or rewrite the query.
```

**[L4252](./osu-local-favorites.user.js#L4252)** · src L545

```js
// @run-at document-start is intentional here: capture the authorization code
// before osu!'s page scripts can route or rewrite the callback URL. The
// callback URI is the real osu! homepage so this never depends on a 404 page.
```

**[L4254](./osu-local-favorites.user.js#L4254)** · src L550

```js
// Fetches a beatmapset through the API v2 and normalizes it into LOF's
// stored-favorite shape (identical fields to getBeatmapDataFromJSON - the
// website's embedded JSON is basically the same object as the API payload).
```

**[L4257](./osu-local-favorites.user.js#L4257)** · src L556

```js
// The API does not always include the featured-artist marker. `null`
// means "not supplied" so enrichment can preserve a known value from
// the existing favorite instead of turning it off during re-enrichment.
```

**[L4261](./osu-local-favorites.user.js#L4261)** · src L563

```js
// Creates the backup gist on first run, otherwise updates the linked one.
// Note: GitHub does not allow flipping a gist's public/private flag after
// creation, so a genuine privacy change (confirmed against the linked gist's
// real visibility in Settings) clears GH_GIST_ID_KEY and this naturally
// creates a fresh gist with the new visibility on the next call. Every
// create/update response is also used to keep the stored visibility setting
// equal to what the linked gist actually is.
```

**[L4279](./osu-local-favorites.user.js#L4279)** · src L588

```js
// A user can delete the linked gist directly on GitHub. Treat its 404
// as a stale local link, create a replacement, and relink it so both
// manual and automatic backups recover on the same attempt.
```

**[L4292](./osu-local-favorites.user.js#L4292)** · src L604

```js
// Debounced auto-backup - call this after every favorites mutation.
// No-ops unless the user has connected GitHub and switched auto-update on.
// Debouncing avoids hammering the API when several maps are favorited in
// a row (e.g. the "Favorite all" bulk button).
```


## `src/data/beatmap-extraction.js`

16 comments · userscript [L4311](./osu-local-favorites.user.js#L4311) - [L4574](./osu-local-favorites.user.js#L4574)

**[L4311](./osu-local-favorites.user.js#L4311)** · src L3

```js
// ═══ Beatmap data extraction ═══
// Turns a beatmapset object (the page's embedded JSON or an API v2 response)
// into the stored-favorite shape. `featuredFallback` is what
// is_artist_featured becomes when the source doesn't say: the page path
// passes false, the API path passes null so enrichment can keep a known value.
```

**[L4342](./osu-local-favorites.user.js#L4342)** · src L39

```js
// Merge a fresh osu! payload into an existing favorite without losing fields
// omitted by API v2 or older page payloads. Keep this beside normalization so
// every enrichment path follows the same persisted-record schema.
```

**[L4385](./osu-local-favorites.user.js#L4385)** · src L85

```js
// Skip cards inside pinned scores section
```

**[L4398](./osu-local-favorites.user.js#L4398)** · src L99

```js
// ── Title ────────────────────────────────────────────────────
// .beatmap-playcount__title (Most Played rows) is handled alongside
// the regular panel selectors - its text also carries a trailing
// "[Difficulty]" and an inline "by Artist" span, both stripped below,
// since we're favouriting the *set*, not one specific diff.
```

**[L4416](./osu-local-favorites.user.js#L4416)** · src L122

```js
// ── Artist ───────────────────────────────────────────────────
// Use dedicated semantic elements first; fall back to filtered info-row text.
// Never read raw info-row text without stripping stat nodes - doing so causes
// play counts / fav counts / dates to bleed into the artist field.
```

**[L4422](./osu-local-favorites.user.js#L4422)** · src L132

```js
// Most Played rows - text is "by Artist", stripped below
```

**[L4452](./osu-local-favorites.user.js#L4452)** · src L162

```js
// ── Creator (mapper) ─────────────────────────────────────────
```

**[L4458](./osu-local-favorites.user.js#L4458)** · src L169

```js
// Most Played rows - username only, no "mapped by " text to strip
```

**[L4491](./osu-local-favorites.user.js#L4491)** · src L202

```js
// source is not present in listing card DOM - leave blank rather than
// accidentally capturing stats / date text from info-row nodes
```

**[L4493](./osu-local-favorites.user.js#L4493)** · src L206

```js
// Extract cover URL - try multiple methods
```

**[L4495](./osu-local-favorites.user.js#L4495)** · src L209

```js
// Method 1: computed style --bg custom property on cover element
```

**[L4504](./osu-local-favorites.user.js#L4504)** · src L219

```js
// Method 2: img inside cover
```

**[L4512](./osu-local-favorites.user.js#L4512)** · src L228

```js
// Method 3: any img in card that looks like a cover
```

**[L4522](./osu-local-favorites.user.js#L4522)** · src L239

```js
// First image that's not an icon
```

**[L4531](./osu-local-favorites.user.js#L4531)** · src L249

```js
// Normalize URL
```

**[L4574](./osu-local-favorites.user.js#L4574)** · src L293

```js
// Walk up from the button and find the smallest ancestor that contains
// links to exactly one distinct beatmapset id. This works no matter how
// deeply the beatmapset link is nested inside the card's markup (some
// layouts - e.g. the Featured Artist track grid - wrap it several levels
// deep rather than as a direct child), and no matter which wrapper class
// a given card layout uses, since we no longer depend on ".beatmapset-panel"
// or a direct-child relationship at all. As soon as an ancestor's links
// span more than one distinct beatmapset, we've walked past the card
// boundary into a container shared by multiple cards, so we stop there
// rather than risk grabbing a neighboring card's id.
```


## `src/data/favorite-detection.js`

7 comments · userscript [L4597](./osu-local-favorites.user.js#L4597) - [L4663](./osu-local-favorites.user.js#L4663)

**[L4597](./osu-local-favorites.user.js#L4597)** · src L3

```js
// ═══ Favorite button detection ═══
// Accepts BUTTON, A, and SPAN elements (the guest-disabled span on listing pages).
```

**[L4612](./osu-local-favorites.user.js#L4612)** · src L20

```js
// Reject download buttons immediately - never treat them as fav buttons
```

**[L4619](./osu-local-favorites.user.js#L4619)** · src L28

```js
// ── Fast path: the guest-disabled span osu! renders when not signed in ──
// <span class="beatmapset-panel__menu-item beatmapset-panel__menu-item--disabled"
//       data-orig-title="sign in to favourite this beatmap">
//   <span class="far fa-heart"></span>
// </span>
```

**[L4626](./osu-local-favorites.user.js#L4626)** · src L40

```js
// For SPANs that aren't the specific menu-item, require them to look like a fav button
```

**[L4628](./osu-local-favorites.user.js#L4628)** · src L43

```js
// Only match spans that contain a heart icon and are inside a beatmap panel
```

**[L4636](./osu-local-favorites.user.js#L4636)** · src L52

```js
// BUTTON / A checks below
// Guard: only treat a heart-icon button as a fav button when it actually
// sits in a beatmap context (a beatmapset detail page, or inside a listing
// card). Hearts also appear on profiles, forums, modding posts, etc., and
// previously those matched here, then failed id resolution and produced
// spurious "couldn't resolve a beatmap id" errors.
```

**[L4663](./osu-local-favorites.user.js#L4663)** · src L85

```js
// title and text are already declared at top of function - reuse them
```


## `src/ui/heart-visual.js`

4 comments · userscript [L4697](./osu-local-favorites.user.js#L4697) - [L4713](./osu-local-favorites.user.js#L4713)

**[L4697](./osu-local-favorites.user.js#L4697)** · src L1

```js
// ═══ Visual helpers ═══
```

**[L4698](./osu-local-favorites.user.js#L4698)** · src L3

```js
// Update FontAwesome heart solid/outline.
```

**[L4704](./osu-local-favorites.user.js#L4704)** · src L10

```js
// osu! uses SVG heart icons in some layouts. Those buttons are detected by
// favorite-detection.js, but the old visual update only handled FontAwesome
// markup, so the click was persisted while the page heart stayed unchanged.
```

**[L4713](./osu-local-favorites.user.js#L4713)** · src L22

```js
// Also update the container span's disabled/active look
```


## `src/data/enrichment.js`

13 comments · userscript [L4730](./osu-local-favorites.user.js#L4730) - [L4851](./osu-local-favorites.user.js#L4851)

**[L4730](./osu-local-favorites.user.js#L4730)** · src L7

```js
// ═══ Background enrichment ═══
// Shared pacing for any sequence of osu! beatmapset detail-page requests -
// keeps us comfortably under ~60 requests/min regardless of which feature
// (bulk "Favorite all" import or a full-library re-enrichment) is driving it.
```

**[L4732](./osu-local-favorites.user.js#L4732)** · src L13

```js
// Persistent queue of beatmapset IDs still missing full metadata (genre/
// language/tags/source/etc.) - anything favorited from a listing card
// instead of the beatmapset detail page starts here (see toggleFavorite/
// "Favorite all" below) and is only removed once enrichBeatmapData()
// actually succeeds for it.
//
// This exists because the previous approach - fire off enrichBeatmapData()
// once right after favoriting and otherwise forget about it - quietly
// lost genre/language for a lot of favorites in practice: at the required
// ~1 req/sec throttle, favoriting even a couple hundred maps in one
// "Favorite all" run takes minutes to fully enrich, and closing the tab
// (or just navigating away) partway through abandons whatever hadn't been
// reached yet, with no record that it was ever incomplete. The queue below
// survives navigation/reloads and a background drainer (see
// ensureEnrichDrainerRunning) resumes it automatically wherever the user
// happens to be browsing, at the same gentle pace, until it's empty.
```

**[L4750](./osu-local-favorites.user.js#L4750)** · src L47

```js
// Batch queue migration/import writes. Calling addToEnrichQueue once per
// favorite makes native Tampermonkey serialize and persist the entire
// queue once per item, which can make the first page load painfully slow
// for a large existing library.
```

**[L4773](./osu-local-favorites.user.js#L4773)** · src L74

```js
// Fetches the beatmapset detail page and merges full JSON data into storage.
// Fire-and-forget - card data is stored instantly, this fills in the gaps.
// Also used standalone by the global re-enrichment feature to refresh
// fields (tags/source/genre/language/etc.) that may be stale or were saved
// in an older, differently-normalized format.
```

**[L4779](./osu-local-favorites.user.js#L4779)** · src L85

```js
// Prefer API v2 when connected; otherwise parse osu!'s embedded JSON.
```

**[L4801](./osu-local-favorites.user.js#L4801)** · src L108

```js
// Removed before enrichment finished - nothing to fill in, but it's
// also not "still needing enrichment" anymore, so stop retrying it.
```

**[L4812](./osu-local-favorites.user.js#L4812)** · src L121

```js
// left in the queue - a later drain pass retries it
```

**[L4820](./osu-local-favorites.user.js#L4820)** · src L129

```js
// Sequentially enriches a list of IDs with a delay between requests
```

**[L4829](./osu-local-favorites.user.js#L4829)** · src L139

```js
// Quietly works through the persistent enrichment queue (see
// ENRICH_QUEUE_KEY above) in the background, one map per
// ENRICH_RATE_LIMIT_MS - same throttle as every other enrichment path,
// just spread across however many page loads it takes instead of
// requiring one tab to stay open until it's done. Safe to call any time;
// it's a no-op while a manual "Re-enrich all maps" run is already going
// (avoids doubling up the request rate), and naturally stops calling
// itself once the queue is empty or every favorite it names is gone.
```

**[L4836](./osu-local-favorites.user.js#L4836)** · src L154

```js
// Manual re-enrichment took over - back off and let it finish;
// it removes IDs from this same queue as it goes.
```

**[L4842](./osu-local-favorites.user.js#L4842)** · src L162

```js
// drop removed or already-enriched IDs
```

**[L4845](./osu-local-favorites.user.js#L4845)** · src L165

```js
// queue empty - stop until something re-queues it
```

**[L4851](./osu-local-favorites.user.js#L4851)** · src L171

```js
// Left in the queue by enrichBeatmapData on failure, but rotate it
// to the back rather than leaving it at the front - otherwise a
// single persistently-failing map (deleted beatmapset, transient
// error, whatever) gets retried forever every cycle and every
// *other* queued map behind it never gets a turn, which looked
// exactly like enrichment being broken again even though it was
// just stuck on one bad entry.
```


## `src/data/reenrichment.js`

3 comments · userscript [L4866](./osu-local-favorites.user.js#L4866) - [L4875](./osu-local-favorites.user.js#L4875)

**[L4866](./osu-local-favorites.user.js#L4866)** · src L7

```js
// ═══ Global re-enrichment (Settings → Library Maintenance) ═══
// Re-fetches every favorited map's full data, one request at a time and
// rate-limited via ENRICH_RATE_LIMIT_MS. Exposed through a couple of
// module-level state vars + ID-lookups (rather than closures) so progress
// keeps rendering correctly even if the settings view is torn down and
// rebuilt (e.g. re.render on unrelated state changes) while a run is live.
```

**[L4871](./osu-local-favorites.user.js#L4871)** · src L18

```js
// Read-only accessor for other modules (data/enrichment.js,
// ui/settings.js) that need to know whether a global re-enrichment
// pass is currently in flight, without holding a live, writable binding
// into this module's private state.
```

**[L4875](./osu-local-favorites.user.js#L4875)** · src L26

```js
// Pushes current progress into the Settings panel's progress bar, if it's
// currently mounted. Safe to call even when the panel/settings view isn't
// open - the elements simply won't be found and this becomes a no-op.
```


## `src/data/toggle-favorite.js`

4 comments · userscript [L4940](./osu-local-favorites.user.js#L4940) - [L4968](./osu-local-favorites.user.js#L4968)

**[L4940](./osu-local-favorites.user.js#L4940)** · src L7

```js
// ═══ Toggle favorite ═══
```

**[L4948](./osu-local-favorites.user.js#L4948)** · src L16

```js
// no longer favorited - stop trying to enrich it
```

**[L4964](./osu-local-favorites.user.js#L4964)** · src L32

```js
// setFavorites() announces the membership change; the subscriber wired up
// in core/init.js repaints every heart on the page and re-renders the
// panel list in place.
//
// This used to remove the panel and call showFavoritesPanel() to rebuild
// it from scratch, which reset the search box, sort order, genre filter,
// active collection and scroll position, and tore down the Now Playing
// bar mid-preview - every time any heart was clicked.
```

**[L4968](./osu-local-favorites.user.js#L4968)** · src L44

```js
// Persisted first so this survives even if the immediate attempt
// below doesn't finish before the tab closes/navigates away - the
// background drainer picks it back up later regardless.
```


## `src/ui/copy-all-button.js`

13 comments · userscript [L4976](./osu-local-favorites.user.js#L4976) - [L5121](./osu-local-favorites.user.js#L5121)

**[L4976](./osu-local-favorites.user.js#L4976)** · src L7

```js
// ═══ Copy-all button ("Favourite Beatmaps" + "Most Played Beatmaps") ═══
// Both live on a profile's Beatmaps tab and share the same "click show
// more until it's gone" pagination pattern, but render completely
// differently under the hood:
//   • Favourite (data-page-id="beatmaps") - one .beatmapset-panel card
//     per beatmapset, "show more" carries both the "profile-page" and
//     "profile-page-beatmapsets" modifier classes.
//   • Most Played (data-page-id="historical") - one .beatmap-playcount
//     row per DIFFICULTY the user has played, so the same beatmapset can
//     show up dozens of times; its "show more" only carries the plain
//     "profile-page" modifier. getBeatmapDataFromCard() already knows how
//     to read both row types, and the dedup below (favs[id] already set,
//     whether from a prior favourite or an earlier row in *this* run)
//     means a 20-diff mapset only ever gets added once.
```

**[L4977](./osu-local-favorites.user.js#L4977)** · src L22

```js
// The .js-sortable--page sections these buttons attach to only exist on
// profile pages. Everything below is four querySelector calls per call -
// and this runs on every debounced mutation pass and the 1.5s interval -
// so bail before any DOM work on pages that can't possibly match.
```

**[L4987](./osu-local-favorites.user.js#L4987)** · src L36

```js
// rows sit directly in the page container, no dedicated grid wrapper
```

**[L4999](./osu-local-favorites.user.js#L4999)** · src L48

```js
// Guard: don't add the button twice
```

**[L5026](./osu-local-favorites.user.js#L5026)** · src L76

```js
// Wait for any in-flight page request, click once, and wait until the
// rows and button state both reflect the completed response.
```

**[L5066](./osu-local-favorites.user.js#L5066)** · src L118

```js
// Recursively click "show more" until everything is loaded
```

**[L5079](./osu-local-favorites.user.js#L5079)** · src L132

```js
// Use a decreasing base timestamp so top-to-bottom DOM order is preserved
// (panel sorts by favourited_at descending)
```

**[L5087](./osu-local-favorites.user.js#L5087)** · src L142

```js
// Already favourited before, OR another diff of a set we
// already added earlier in *this* run - either way, skip it.
```

**[L5089](./osu-local-favorites.user.js#L5089)** · src L146

```js
// Subtract i seconds so first row (top) gets newest timestamp
```

**[L5099](./osu-local-favorites.user.js#L5099)** · src L157

```js
// setFavorites() notifies the shared panel refresh subscriber.
// Show matching/skipped count when some were already favorited
```

**[L5103](./osu-local-favorites.user.js#L5103)** · src L163

```js
// Persist the queue first - for a big batch, this run alone can
// take minutes at the required throttle, and closing the tab
// partway through used to lose genre/language/tags permanently
// for whatever hadn't been reached yet. Now the background
// drainer just resumes where this left off on a later page load.
```

**[L5104](./osu-local-favorites.user.js#L5104)** · src L169

```js
// Enrich each new beatmapset sequentially - respects ENRICH_RATE_LIMIT_MS
// (1 request/sec), the same throttle every other bulk/re-enrich path uses.
```

**[L5121](./osu-local-favorites.user.js#L5121)** · src L188

```js
// Append button inside the heading element
```


## `src/ui/floating-heart.js`

26 comments · userscript [L5125](./osu-local-favorites.user.js#L5125) - [L5363](./osu-local-favorites.user.js#L5363)

**[L5125](./osu-local-favorites.user.js#L5125)** · src L11

```js
// ═══ Floating heart - always visible on all osu! pages ═══
// Visual language matches the rest of LOF's UI (flat dark surface, 1px
// hairline border, small radius, accent used sparingly) instead of the old
// generic glowing-circle look.
```

**[L5125](./osu-local-favorites.user.js#L5125)** · src L15

```js
// {right,bottom} px from bottom-right
```

**[L5128](./osu-local-favorites.user.js#L5128)** · src L18

```js
// updateFloatingHeart() runs on every debounced DOM-mutation pass and
// every cross-tab sync; rebuilding the SVG innerHTML each time churned
// the DOM (parse + node replacement + style invalidation) several times
// per second even when the heart's state hadn't changed. Skip when the
// visual state is identical - the very first call still renders.
```

**[L5134](./osu-local-favorites.user.js#L5134)** · src L29

```js
// No glow in either state. The accent-coloured border is already the
// favorited signal; the pink drop shadow on top of it was the one piece
// of the old "glowing circle" look left over, and it read as a halo
// around the button on beatmap pages. Explicitly set to "none" rather
// than removed, so a favorited -> unfavorited transition still clears
// any shadow left on the element.
```

**[L5162](./osu-local-favorites.user.js#L5162)** · src L63

```js
// Restore last saved position (drag is persisted across pages/sessions)
```

**[L5165](./osu-local-favorites.user.js#L5165)** · src L67

```js
// Clamp into the viewport in case the window shrank since saving
```

**[L5176](./osu-local-favorites.user.js#L5176)** · src L79

```js
// Clicking heart always opens favorites panel
```

**[L5179](./osu-local-favorites.user.js#L5179)** · src L83

```js
// ── Click vs hold-to-drag ──
// A short press without movement = click (open panel). Holding for
// HOLD_MS or moving > MOVE_THRESHOLD px starts a drag; the new position
// is anchored to bottom/right so it survives resizes, and persisted.
```

**[L5207](./osu-local-favorites.user.js#L5207)** · src L115

```js
// Cancel pending drag if the finger/mouse moved before hold elapsed
```

**[L5260](./osu-local-favorites.user.js#L5260)** · src L169

```js
// Inline style wins over osu!'s own stylesheet rules, so our button
// reads as clearly "ours" rather than an indistinguishable copy of
// osu!'s native heart.
```

**[L5277](./osu-local-favorites.user.js#L5277)** · src L189

```js
// ═══ Click interception ═══
```

**[L5280](./osu-local-favorites.user.js#L5280)** · src L193

```js
// Never treat clicks inside our own UI (the favorites panel or the
// download-mirror popover) as a native-page favourite-button click.
// isFavButton()'s matching is heuristic (title/class/icon-based) and
// meant for osu!'s own page elements - it previously misfired on our
// own "Download ▾" menu, e.g. the "Official Download (requires
// sign-in)" row, which doesn't carry a "download" title/class, only
// the word in its visible text. The panel and menu already handle
// all of their own actions directly (toggleFavorite, removeBtn,
// showDownloadMenu's row links), so excluding them here entirely is
// both the fix and the more robust long-term guard.
```

**[L5282](./osu-local-favorites.user.js#L5282)** · src L205

```js
// Also intercept clicks on the guest-disabled <span> (not just button/a)
```

**[L5285](./osu-local-favorites.user.js#L5285)** · src L209

```js
// As soon as we've identified this as a favorite button, we commit to
// handling the click ourselves - block osu!'s own click handler
// unconditionally, even if something below fails. Previously this only
// happened after beatmap-id resolution succeeded, so a resolution
// failure would silently fall through to osu!'s real click handler -
// which our XHR/fetch interceptor only handles as a last-resort safety
// net. Blocking here avoids letting an unresolved click reach osu!'s
// authenticated endpoint at all.
```

**[L5292](./osu-local-favorites.user.js#L5292)** · src L224

```js
// Not an error: isFavButton()'s matching is heuristic, so an
// occasional false positive can slip past it. Just ignore the click
// quietly instead of spamming the console and toasting the user.
```

**[L5314](./osu-local-favorites.user.js#L5314)** · src L249

```js
// ═══ Refresh visible buttons ═══
```

**[L5315](./osu-local-favorites.user.js#L5315)** · src L251

```js
// Cheap short-circuit: isFavButton() only ever returns true for an
// element on an actual beatmapset detail page or one sitting inside a
// ".beatmapset-panel" (listing/profile cards) - every other branch in it
// requires one of those two. On any other page (dashboard, forum, wiki,
// chat, settings, etc.) that's guaranteed false for literally every
// element, so skip straight past the expensive "every <button> on the
// whole page" scan below rather than running it - and the several
// querySelector/closest calls inside isFavButton() for each one - on
// totally unrelated pages, every 1.5s and on every DOM mutation, for as
// long as the tab stays open. This is a pure short-circuit: it changes
// nothing about which buttons get matched, only skips the work when the
// page couldn't possibly contain any.
```

**[L5319](./osu-local-favorites.user.js#L5319)** · src L267

```js
// Also scan disabled <span> elements used when the user is not signed in
```

**[L5323](./osu-local-favorites.user.js#L5323)** · src L272

```js
// Cheapest checks first. The dataset flag must gate BEFORE isFavButton()
// - the old order ran the full heuristic (several querySelector calls
// per candidate) on every already-processed button on every pass. And
// everything inside our own UI is skipped outright: an open favorites
// panel alone can hold thousands of <button>s (rows × Open/Download/
// Remove/preview), each of which would otherwise run isFavButton() -
// and always fail - on every debounced mutation pass and 1.5s interval
// tick for as long as the panel stays open.
```

**[L5327](./osu-local-favorites.user.js#L5327)** · src L284

```js
// Context couldn't be resolved yet - this is common when a card is
// still mid-render (fast scroll / infinite-load on search & profile
// pages). Do NOT mark it checked here, or it'll be skipped forever and
// silently show the wrong (unfavorited) heart state even though it's
// actually in local favorites - clicking it would then remove it
// instead of doing nothing. Leave it unmarked so the next pass (mutation
// observer or periodic fallback) retries once the card has settled.
```

**[L5329](./osu-local-favorites.user.js#L5329)** · src L293

```js
// Record the resolved id on the element. resolveBeatmapContext() is the
// expensive part of this scan (several closest()/querySelector calls),
// and resyncFavoriteButtons() below needs to re-derive the favorited
// state for exactly these buttons on every change - reading it back
// from the dataset turns that into a plain attribute lookup.
```

**[L5331](./osu-local-favorites.user.js#L5331)** · src L300

```js
// Make the disabled span look clickable
```

**[L5339](./osu-local-favorites.user.js#L5339)** · src L309

```js
// The audio element is deliberately page-lifetime. Closing the favorites panel
// must only detach the panel UI - never pause/reset the actual preview. This lets
// previews keep playing while the user closes the panel, switches tabs, or opens
// another app on mobile. A newly opened panel re-binds its Now Playing controls.
```

**[L5350](./osu-local-favorites.user.js#L5350)** · src L324

```js
// The queue callback closes over this panel's DOM/list, so do not keep it after
// the panel is gone. Playback itself remains untouched.
```

**[L5353](./osu-local-favorites.user.js#L5353)** · src L329

```js
// Re-derives the favorited state of every heart already drawn on the page,
// plus the floating indicator and the guest button.
//
// This is the single subscriber to storage's change notification, so any
// mutation from anywhere - the panel, a card click, Copy All, a Gist
// restore, another tab - lands on every visible surface at once. It is
// deliberately cheap: no DOM scan for new buttons (refreshButtons() owns
// that) and no context re-resolution, just an attribute read per button
// that was already processed.
```

**[L5363](./osu-local-favorites.user.js#L5363)** · src L348

```js
// Clears the "already processed" markers so the next refreshButtons() pass
// re-examines every candidate from scratch. Needed after a navigation that
// swapped the page content without going through hardResync() - the markers
// survive on a restored Turbolinks snapshot and would otherwise make every
// heart on it permanently unreachable.
```


## `src/ui/settings.js`

53 comments · userscript [L5371](./osu-local-favorites.user.js#L5371) - [L6918](./osu-local-favorites.user.js#L6918)

**[L5371](./osu-local-favorites.user.js#L5371)** · src L20

```js
// Gist ids whose real visibility was already checked against GitHub this page
// load (see the Gist visibility row) - keeps the autodetect to one request.
```

**[L5374](./osu-local-favorites.user.js#L5374)** · src L25

```js
// ═══ Settings view (⚙ in the panel header) ═══
// Everything the ⚙ pane is made of: the scroll container, the control
// builders each section is assembled from, and renderSettingsView() itself.
// Split out of what used to be a single 3,000-line ui/favorites-panel.js so
// that file is only about the favorites list; createSettingsView() at the
// bottom of this one is the whole interface between the two.
```

**[L5374](./osu-local-favorites.user.js#L5374)** · src L32

```js
// Settings' own toast: a little wider than the page-level default, because
// these messages tend to be full sentences ("Disconnected from osu! API").
```

**[L5378](./osu-local-favorites.user.js#L5378)** · src L38

```js
// ── Settings view helpers ────────────────────────────────
```

**[L5409](./osu-local-favorites.user.js#L5409)** · src L70

```js
// Usually plain text, but a row can also pass a Node/DocumentFragment
// (e.g. to embed a real hyperlink inside the subtitle)
```

**[L5417](./osu-local-favorites.user.js#L5417)** · src L80

```js
// Pink pill switch - matches the accent color used throughout the panel
```

**[L5438](./osu-local-favorites.user.js#L5438)** · src L102

```js
// Two/three-way segmented control - mirrors the sort-button pill style
```

**[L5467](./osu-local-favorites.user.js#L5467)** · src L132

```js
// Tall palette swatches for the Appearance style picker. Each preview
// shows the actual colors from its preset rather than another generic pill.
```

**[L5503](./osu-local-favorites.user.js#L5503)** · src L170

```js
// A tiny page mockup, using the same background, header, navigation,
// surfaces, stats, and text colors that applyTheme() puts on the panel.
```

**[L5576](./osu-local-favorites.user.js#L5576)** · src L245

```js
// Native <select> for settings with many choices - segmented pills work
// well for 2-3 options, but a real dropdown scales better once there
// are this many (every mirror × video variant, plus both Official
// variants, plus "not set").
```

**[L5592](./osu-local-favorites.user.js#L5592)** · src L265

```js
// 0–100 percentage slider with a live-updating label - used by Appearance
```

**[L5664](./osu-local-favorites.user.js#L5664)** · src L338

```js
// ── Custom color picker ──
// We used to hand off to a real <input type="color">, but the
// saturation/value "plane" it opens is drawn by the browser's own
// chrome (not page content), so a userscript has zero access to it -
// on some Firefox/PC setups it drags very sluggishly and there is no
// code-side fix. Built our own instead: a plain-CSS gradient square
// for saturation/value, a gradient strip for hue, and a hex field.
// Dragging just repositions an absolutely-positioned cursor div - no
// canvas, no redraw loop, nothing outside our own DOM to be slow.
```

**[L5668](./osu-local-favorites.user.js#L5668)** · src L352

```js
// falls back to the v6 default accent #ff91bb
```

**[L5702](./osu-local-favorites.user.js#L5702)** · src L386

```js
// rAF-throttled pointer drag: reads the latest pointer position but
// only applies it once per frame, so fast mouse/finger movement can't
// queue up more work than the display can actually show.
```

**[L5725](./osu-local-favorites.user.js#L5725)** · src L412

```js
// Tracks whichever custom color panel is currently open (across both
// the accent and heart-color swatches) so opening one closes the other
// instead of leaving two floating at once.
```

**[L5725](./osu-local-favorites.user.js#L5725)** · src L415

```js
// `root` is the settings scroll container this swatch lives in: an open
```

**[L5726](./osu-local-favorites.user.js#L5726)** · src L416

```js
// picker closes itself when that container is torn down and rebuilt, so it
// never lingers detached from its swatch.
```

**[L5826](./osu-local-favorites.user.js#L5826)** · src L518

```js
// Same off-screen clamping the native-input version used: prefer
// opening to the left (the panel this lives in is docked to the
// right edge of the viewport), fall back to the right, clamp both.
```

**[L5861](./osu-local-favorites.user.js#L5861)** · src L556

```js
// clicking again toggles it closed
```

**[L5865](./osu-local-favorites.user.js#L5865)** · src L560

```js
// Clean up an open panel if the row is ever torn down (e.g. Settings
// re-rendered) so it doesn't linger detached from its swatch.
```

**[L5874](./osu-local-favorites.user.js#L5874)** · src L571

```js
// ── Settings view ─────────────────────────────────
// Builds the whole pane: the container element, the section helpers below
// it, and the render pass. It lives here rather than in ui/main-panel.js
// because the panel only ever asks for two things - the element to slot into
// its content area, and a re-render to call when the gear button is hit.
//
// `deps` carries the panel instance surface this view has to call back into.
// Imported helpers and storage/API functions are visible directly (imports
// at the top of this file); these six only exist inside showFavoritesPanel(),
// so they are handed over once when the panel is built.
```

**[L5877](./osu-local-favorites.user.js#L5877)** · src L584

```js
// The scroll container. flex:1 inside the panel's content area; hidden
// until the gear button flips it on (see setView in ui/main-panel.js).
```

**[L5881](./osu-local-favorites.user.js#L5881)** · src L590

```js
// ── Render settings view ─────────────────────────────────
```

**[L5882](./osu-local-favorites.user.js#L5882)** · src L592

```js
// Clean up any real <input type="color"> elements a previous render
// parked on <body> (see makeColorInput) before we rebuild everything.
```

**[L5886](./osu-local-favorites.user.js#L5886)** · src L598

```js
// Attach immediately (while still empty) rather than at the end of this
// function - some sub-sections (e.g. Library Maintenance) sync their
// initial state via document.getElementById, which only finds nodes
// that are actually part of the live document tree.
```

**[L5889](./osu-local-favorites.user.js#L5889)** · src L605

```js
// ── Backup & Restore (Export / Import) ──
```

**[L5940](./osu-local-favorites.user.js#L5940)** · src L657

```js
// Collections have their own portable backup: map memberships are small
// and useful to move independently of the (potentially much larger)
// favorite library. The exported object deliberately matches the
// COLLECTIONS_KEY storage format so it remains simple and future-proof.
```

**[L5959](./osu-local-favorites.user.js#L5959)** · src L680

```js
// Keep the suggested filename valid on Windows, Android, and macOS.
```

**[L6014](./osu-local-favorites.user.js#L6014)** · src L736

```js
// Collections store only beatmapset IDs. Materialize any missing IDs in
// the local favorites library as lightweight placeholders, then queue
// them for the existing background enrichment system. This keeps the
// collection immediately usable while resolving title/artist/covers/
// tags/genre/language/etc. in the background without a request burst.
```

**[L6053](./osu-local-favorites.user.js#L6053)** · src L780

```js
// ── About / version / update check ──
// The project links sit at the top of the update controls, so the version
// they refer to introduces this block instead of trailing the panel. The
// old "Running v..." line directly above is gone with it - the version is
// already the first thing this hint says.
```

**[L6084](./osu-local-favorites.user.js#L6084)** · src L816

```js
// Offer a one-click jump to the install URL
```

**[L6103](./osu-local-favorites.user.js#L6103)** · src L836

```js
// ── osu! API v2 (OAuth) ──
```

**[L6117](./osu-local-favorites.user.js#L6117)** · src L851

```js
// Same status row as the Gist section below: coloured dot, ellipsised
// text, action button on the right - so a connected account reads
// identically wherever it appears in Settings. The dot carries the
// "connected" signal the old ✔ prefix used to, and Disconnect moved
// into the row (it used to be a separate full-width button below).
```

**[L6165](./osu-local-favorites.user.js#L6165)** · src L904

```js
// Redirects to osu!'s authorize page; we resume on /?code=…
```

**[L6173](./osu-local-favorites.user.js#L6173)** · src L913

```js
// ── GitHub Gist Backup ──
```

**[L6226](./osu-local-favorites.user.js#L6226)** · src L967

```js
// Public gists can be read without authentication. Keep this import
// path available before connection: it deliberately does not set the
// backup target, so connecting/backing up later remains independent.
```

**[L6324](./osu-local-favorites.user.js#L6324)** · src L1068

```js
// GitHub cannot change a gist's visibility after creation, so a
// new gist is only needed when the linked one is genuinely the
// other kind. Ask GitHub instead of trusting the stored value,
// which can be stale (a gist linked before visibility was
// tracked, or one changed from another device).
```

**[L6326](./osu-local-favorites.user.js#L6326)** · src L1075

```js
// The detection call overwrites the stored setting with the
// gist's real visibility; put the user's choice back before
// deciding what it means.
```

**[L6337](./osu-local-favorites.user.js#L6337)** · src L1089

```js
// Could not verify (offline, token problem). Fall back to the
// previous behaviour of assuming the change is real, so the
// choice is never silently ignored.
```

**[L6348](./osu-local-favorites.user.js#L6348)** · src L1103

```js
// Autodetect: once per linked gist per page load, ask GitHub what the
// gist really is and show that. Re-renders only when the stored value
// was wrong, so a correct setting never flickers.
```

**[L6355](./osu-local-favorites.user.js#L6355)** · src L1113

```js
// Unknown: leave the setting alone and allow a retry next time.
```

**[L6494](./osu-local-favorites.user.js#L6494)** · src L1253

```js
// ── Download Mirrors ──
```

**[L6548](./osu-local-favorites.user.js#L6548)** · src L1308

```js
// ── Music Playback ──
```

**[L6593](./osu-local-favorites.user.js#L6593)** · src L1354

```js
// Applied immediately to whatever's already playing, not just future
// playback - the audio element is a tab-lifetime singleton, so
// without this the change wouldn't take effect until the next track.
```

**[L6601](./osu-local-favorites.user.js#L6601)** · src L1365

```js
// ── Media Cache ──
```

**[L6629](./osu-local-favorites.user.js#L6629)** · src L1394

```js
// reveal/hide the custom-minutes row below
```

**[L6672](./osu-local-favorites.user.js#L6672)** · src L1437

```js
// reveal/hide the custom-size row below
```

**[L6729](./osu-local-favorites.user.js#L6729)** · src L1494

```js
// ── Appearance ──
```

**[L6823](./osu-local-favorites.user.js#L6823)** · src L1589

```js
// ── Library Maintenance ──
```

**[L6871](./osu-local-favorites.user.js#L6871)** · src L1638

```js
// Sync button label/progress bar to the real state in case a run is
// already in flight (e.g. started, then user switched view and back)
```

**[L6875](./osu-local-favorites.user.js#L6875)** · src L1644

```js
// ── Danger Zone ──
```

**[L6907](./osu-local-favorites.user.js#L6907)** · src L1677

```js
// Keep the osu! API controls at the top of Settings regardless of the
// order in which the remaining settings sections are assembled above.
```

**[L6918](./osu-local-favorites.user.js#L6918)** · src L1690

```js
// Handed back to the panel: the container to mount, and the render entry
// point its setView() calls (and the pane itself calls after any change
// that alters what should be on screen).
```


## `src/ui/main-panel.js`

133 comments · userscript [L6922](./osu-local-favorites.user.js#L6922) - [L8521](./osu-local-favorites.user.js#L8521)

**[L6922](./osu-local-favorites.user.js#L6922)** · src L24

```js
// ═══ Favorites panel ═══
```

**[L6925](./osu-local-favorites.user.js#L6925)** · src L28

```js
// The audio element is page-lifetime, while the player UI belongs to the
// panel. Detach only the old UI binding; never stop the preview when closing.
```

**[L6935](./osu-local-favorites.user.js#L6935)** · src L40

```js
// { [categoryId]: { [termKey]: "include" | "exclude" } } - one entry per
// category in ui/filters.js (date, title, artist, status, genre).
```

**[L6936](./osu-local-favorites.user.js#L6936)** · src L43

```js
// "" = no collection filter (show all)
```

**[L6938](./osu-local-favorites.user.js#L6938)** · src L45

```js
// ── Cross-page session restore (see data/session-state.js) ────────
// Navigation on osu! is a full document load, which used to throw away
// the list view: reopening the panel on the next page restarted at the
// default sort with no filters and scroll at the top. Everything that
// defines the view is plain serializable state, so it is saved on every
// change (plus a throttled scroll save) and re-applied here on build.
```

**[L6944](./osu-local-favorites.user.js#L6944)** · src L57

```js
// Only copy categories the current filter model knows about, so a
// future layout change can't inject unknown keys into the state.
```

**[L6957](./osu-local-favorites.user.js#L6957)** · src L72

```js
// Kept out of the filter/sort restore above because it must be applied
// AFTER the first renderList() has laid out content (renderList itself
// restores within-view scroll once the view key matches).
```

**[L6968](./osu-local-favorites.user.js#L6968)** · src L86

```js
// True for as long as THIS panel instance is mounted; the close
// handler flips it back so the next page load does not reopen a
// panel the user deliberately closed (see clearPanelOpenFlag).
```

**[L6972](./osu-local-favorites.user.js#L6972)** · src L93

```js
// Scroll fires continuously while the list is being dragged; one save
// per second of idle captures the final position without turning every
// pixel into a GM write. pagehide (registered at build time, below)
// catches whatever was still pending.
```

**[L6981](./osu-local-favorites.user.js#L6981)** · src L106

```js
// Inject shared styles once - covers scrollbar, slide-down banner, and slide-up prompt
```

**[L7027](./osu-local-favorites.user.js#L7027)** · src L153

```js
// Shows an overlay popup centered inside the panel
```

**[L7032](./osu-local-favorites.user.js#L7032)** · src L159

```js
// Backdrop - covers the panel content but not the header
```

**[L7045](./osu-local-favorites.user.js#L7045)** · src L173

```js
// ── Header ─────────────────────────────────────────────
```

**[L7094](./osu-local-favorites.user.js#L7094)** · src L223

```js
// A deliberate close must not be reopened by the next page load.
```

**[L7112](./osu-local-favorites.user.js#L7112)** · src L242

```js
// Debounced search: renderList() re-filters, re-sorts, and rebuilds the
// whole visible list from scratch (chunked over rAF, but still). On a
// 500+ map library every keystroke used to pay that full price - typing
// a 10-character query ran it 10 times in quick succession. A 150ms
// debounce keeps the live-filter feel while collapsing a typing burst
// into one render.
```

**[L7126](./osu-local-favorites.user.js#L7126)** · src L262

```js
// ── GitHub star notice (shown once, ever, on first panel open) ──
```

**[L7159](./osu-local-favorites.user.js#L7159)** · src L296

```js
// ── Toolbar ────────────────────────────────────────────
// One grid of six chips - Date | Title | Artist / Status | Genre |
// Collections - each doing both jobs a separate sort row used to split
// across two rows: opening a chip's popover offers that category's own
// sort choice (Newest/Oldest for Date, A-Z/Z-A for Title/Artist/Genre) at
// the top, above its filter terms. Status has no natural order, so its
// popover is filter-only. Grid columns are sized from the track, not the
// content, so a chip growing from "Genre" to "Genre (1)" can never reflow
// its neighbours; labels ellipsis inside their own cell instead.
```

**[L7174](./osu-local-favorites.user.js#L7174)** · src L320

```js
// Every category is driven by the same descriptor list, so adding one is
// an entry in ui/filters.js rather than another hand-built button here.
```

**[L7224](./osu-local-favorites.user.js#L7224)** · src L372

```js
// Actively filtered wins the solid fill - it is the stronger claim on
// the list's contents. A category that's merely the current sort
// order, with no terms applied, gets the quieter outline instead so
// the two states stay visually distinct at a glance.
```

**[L7284](./osu-local-favorites.user.js#L7284)** · src L436

```js
// "Clear all" appears only while something is filtered, and occupies the
// full width below the grid so its arrival cannot shift the rows above it.
```

**[L7313](./osu-local-favorites.user.js#L7313)** · src L467

```js
// ── Content area (favorites list + settings view share this space) ──
```

**[L7317](./osu-local-favorites.user.js#L7317)** · src L472

```js
// ── List ───────────────────────────────────────────────
```

**[L7327](./osu-local-favorites.user.js#L7327)** · src L483

```js
// ── Settings view (hidden until the gear button is clicked) ──
// The pane itself is built by ui/settings.js; this file only decides where
// it sits (inside the scrolling content area, as a sibling of the list) and
// when it is visible. The deps object is that view's whole interface back
// into the panel instance: each name is a function declaration in this
// scope, so they are already defined by the time anything calls them.
```

**[L7339](./osu-local-favorites.user.js#L7339)** · src L501

```js
// ── Footer - sync status bar, doubles as a shortcut into Settings ──
```

**[L7364](./osu-local-favorites.user.js#L7364)** · src L527

```js
// ── Now Playing bar - persistent mini-player ─────────────────
// This intentionally lives as a direct child of the fixed panel rather
// than inside the scrolling content area. It therefore never moves with
// the favorites/settings scroll position.
```

**[L7372](./osu-local-favorites.user.js#L7372)** · src L539

```js
// Album-art backdrop - subtle and blurred, so the bar visually inherits
// the same artwork as the track without making the controls unreadable.
```

**[L7382](./osu-local-favorites.user.js#L7382)** · src L551

```js
// Track thumbnail - this is deliberately a normal img rather than a
// background-only image, so the current cover remains identifiable.
```

**[L7461](./osu-local-favorites.user.js#L7461)** · src L632

```js
// Cross-page session restore: the bar shows a saved track that this
// page's element has no source for yet. The tap IS the user gesture,
// so use it to start the track from the saved position.
```

**[L7469](./osu-local-favorites.user.js#L7469)** · src L643

```js
// The current track's source is still being decided (cache lookup in
// flight), so audio.src is whatever played before: play/pause here would
// act on that instead. The pending request starts playback by itself.
```

**[L7477](./osu-local-favorites.user.js#L7477)** · src L654

```js
// Resets whatever card is currently linked to the audio element back to
// its idle look - shared by the "switch to a different track" path and
// the natural end-of-track path.
```

**[L7496](./osu-local-favorites.user.js#L7496)** · src L676

```js
// Starts a track by id/record, linking up whichever card is currently
// on screen for it (if any - long lists build cards lazily) and the
// Now Playing bar. `navigated` marks a track reached via Back/Next/
// auto-next/shuffle rather than a direct click on its own preview
// button, which is what gates the "skip if not on Hina" check in
// ensureAudio(). The full-song mirror remains the primary source whenever
// enabled; the official short preview is selected only by the fallback
// path if the mirror fails or reports a short clip.
```

**[L7507](./osu-local-favorites.user.js#L7507)** · src L695

```js
// Per-track: true once this track started playing from the local cache
// copy (see the cache-first swap below). Reset here so a cached track
// never suppresses the streaming cache write for a *different* one.
```

**[L7518](./osu-local-favorites.user.js#L7518)** · src L709

```js
// Don't drop playbackState to "none" here: this runs on every track
// handoff (including auto-next while backgrounded), and the load()
// below takes a moment before the "play" listener sets it back to
// "playing". Reporting "none" during that gap is a second way Android
// can read the session as ended and kill the notification's
// foreground service on a locked screen. Leave the previous state
// (normally still "playing") in place; the "play" event corrects it
// moments later regardless.
```

**[L7552](./osu-local-favorites.user.js#L7552)** · src L751

```js
// Now Playing artwork: same cache-first rule as list covers. Swap in
// the cached blob asynchronously; the network URL set above renders
// immediately and stays if the cache has nothing fresh.
```

**[L7570](./osu-local-favorites.user.js#L7570)** · src L772

```js
// Release the previous track's cached object URL before switching away.
// Keyed by the source URL its bytes were cached under - which is
// `_activePreviewUrl` only until a track has been swapped onto its local
// copy, after which that property holds the blob: URL itself and the
// lookup below would miss (leaking the object URL for the whole tab).
```

**[L7579](./osu-local-favorites.user.js#L7579)** · src L786

```js
// ── Cache-first source selection ─────────────────────────────────
// The persistent cache is consulted *before* a source is chosen, so a
// track that is already cached never has the remote preview URL
// assigned to the element at all - not even for one tick - and therefore
// never opens a request for it. Three tiers, cheapest first:
//   1. getKnownCachedBlob() - synchronous; this session's in-memory
//      copy, normally hydrated ahead of the click by the card's
//      pointer/hover/focus prewarm (see buildCard) or by an earlier play
//      of the same song,
//   2. one IndexedDB read via lookupCachedBlob(), bounded (see
//      media-cache-db.js) so a wedged storage backend can never stall
//      playback,
//   3. the network source, whose bytes are then cached as they stream.
// Only tier 3 issues a request.
//
// Tier 2's await is safe for autoplay policy: it is a local read of a
// few milliseconds, far inside the transient-activation window a click
// grants, so the play() below is still a gesture-driven call. Tier 1
// resolves in a microtask and never leaves the click's own task at all -
// which is exactly why the prewarm exists.
```

**[L7580](./osu-local-favorites.user.js#L7580)** · src L807

```js
// Stamped on every request so a decision that lands after the user has
// already moved on cannot write its source, or its UI state, over the
// newer request's.
```

**[L7582](./osu-local-favorites.user.js#L7582)** · src L812

```js
// Tells the card's own button that a source decision is still in flight,
// so a second click is not mistaken for pause/resume of the *previous*
// track - audio.src still points at it until beginWithSource() runs.
```

**[L7585](./osu-local-favorites.user.js#L7585)** · src L818

```js
// Superseded while the lookup was in flight (another card, Back/Next,
// auto-next, a shuffle jump): that request owns the element now.
```

**[L7597](./osu-local-favorites.user.js#L7597)** · src L832

```js
// Cache hit: the element only ever sees the local blob: URL. Miss: the
// network source, which the streaming writer below fills in so the
// next play of this song is a hit.
```

**[L7602](./osu-local-favorites.user.js#L7602)** · src L840

```js
// Session resume (see the restore block near the NP wiring): this
// track was started by the cross-page resume tap, which stamps the
// saved position here. Seeking needs metadata, so it happens on
// loadedmetadata; one-shot - the flag is cleared immediately so
// later reloads of the same source start at the top like any other
// play.
```

**[L7608](./osu-local-favorites.user.js#L7608)** · src L852

```js
/* seeking unsupported for this blob - start from top */
```

**[L7616](./osu-local-favorites.user.js#L7616)** · src L860

```js
// A response may arrive after the user chose another card. Only
// apply it to the media element while this exact track/source is
// still active.
```

**[L7618](./osu-local-favorites.user.js#L7618)** · src L865

```js
// This often arrives after playback has already created Android's
// media notification, so submit a second position state now.
```

**[L7623](./osu-local-favorites.user.js#L7623)** · src L872

```js
// Keep this request's source so a late rejection from a failed mirror
// cannot tear down the UI after fallbackToOfficialPreview() has already
// replaced it with osu!'s working preview (e.g. Nightrunning (7_7
// Bootleg)). Read back from the property that was just set, so it
// matches a cached local copy and a network URL alike - a blob: URL
// never string-matches the request URL.
```

**[L7628](./osu-local-favorites.user.js#L7628)** · src L883

```js
// This play() belonged to a source that has since been replaced by
// the official fallback, or to a track the user has moved away
// from. Its rejection is stale and must not hide the active
// mini-player.
```

**[L7630](./osu-local-favorites.user.js#L7630)** · src L889

```js
// Firefox can reject the original mirror play() asynchronously even
// after its error event has selected the official fallback. That
// promise belongs to the mirror forever; only the media error path
// may decide whether the replacement preview has genuinely failed.
```

**[L7631](./osu-local-favorites.user.js#L7631)** · src L894

```js
// A direct official preview has no alternative source to recover to.
```

**[L7637](./osu-local-favorites.user.js#L7637)** · src L901

```js
// Cache the track while it streams. The write is progressive (bytes are
// persisted in chunks as they arrive rather than only after the whole
// file lands), resumes from where it left off if a previous attempt was
// interrupted, and stops as soon as this track is no longer the active
// source - so skipping a song no longer downloads it in full for
// nothing.
//
// It starts once playback has actually begun rather than up front. The
// media element's own request must reach the mirror first (this is the
// reason caching used to be disabled on Firefox Android entirely, where
// the tap-to-first-byte timing is the fragile part); a parallel reader
// that only begins after "playing" fires cannot delay that, and unlike
// the old whole-file approach it also cannot waste more than the few
// hundred KB that arrived before the user moved on.
//
// A track being served from the cache is excluded outright: the lookup
// above already answered for it, so there is nothing left to fetch.
```

**[L7644](./osu-local-favorites.user.js#L7644)** · src L925

```js
// Explicit pre-request check: if this browser already holds a
// written cache entry for the song, do not issue any request at
// all. Only a genuine miss downloads; an interrupted download is
// not a miss either - it resumes from its stored chunks with a
// Range request for the remainder (see startStreamingCacheWrite).
```

**[L7646](./osu-local-favorites.user.js#L7646)** · src L932

```js
// Cache-overtake swap: the writer runs at full network speed
// while the element's own request is paced by playback, so on
// anything but the slowest connections the local copy completes
// while the song is still playing. Once it has, swap the
// element over to the cached blob and drop the network
// connection - gaplessly, via a shadow element that bridges
// the handoff (see swapAudioSourceToCached in audio-player).
```

**[L7649](./osu-local-favorites.user.js#L7649)** · src L942

```js
// The user may have skipped away, or the source may have
// already fallen back, in the time the download took.
```

**[L7654](./osu-local-favorites.user.js#L7654)** · src L949

```js
/* a failed swap just keeps the network source */
```

**[L7662](./osu-local-favorites.user.js#L7662)** · src L957

```js
// The decision itself. A synchronous in-memory hit skips the lookup
// entirely; otherwise this is the one bounded IndexedDB read that has to
// happen before play().
```

**[L7667](./osu-local-favorites.user.js#L7667)** · src L965

```js
// Nothing on this path is expected to throw (the lookup swallows its
// own failures and resolves null instead), but a source that could not
// be assigned at all must not leave the row stuck showing pause.
```

**[L7675](./osu-local-favorites.user.js#L7675)** · src L976

```js
// Moves to the next (direction 1) or previous (direction -1) track in
// the currently visible, sorted/filtered list. Shuffle picks a random
// track instead of stepping in order.
```

**[L7699](./osu-local-favorites.user.js#L7699)** · src L1003

```js
// Wire this panel's Now Playing bar + queue functions into the
// (page-lifetime, singleton) audio element. The bar itself is mounted
// directly in this panel's content area, so it never scrolls away with
// the list/settings view.
```

**[L7709](./osu-local-favorites.user.js#L7709)** · src L1017

```js
// ── Cross-page playback restore ─────────────────────────────────
// The audio element is per-page, so after a navigation this page's
// element is blank even though the user was mid-song. If the session
// has a recent track, surface it in the Now Playing bar in a paused
// "resume from here" state: autoplay policy forbids starting playback
// without a gesture, so one tap on the play control restarts the track
// (from the local cache copy whenever one exists) at the saved position.
// The favorite may have been removed since - a missing record just
// leaves the bar hidden.
```

**[L7724](./osu-local-favorites.user.js#L7724)** · src L1041

```js
// Reconcile the freshly-rendered favorite cards with the singleton audio.
// renderList() can replace the DOM node for the current song while playback
// is still alive; never let the detached node remain the active UI owner.
```

**[L7735](./osu-local-favorites.user.js#L7735)** · src L1055

```js
// Clear the old card refs first; then link them to this newly-mounted node.
```

**[L7782](./osu-local-favorites.user.js#L7782)** · src L1103

```js
// ── View switching ───────────────────────────────────────
```

**[L7791](./osu-local-favorites.user.js#L7791)** · src L1113

```js
// The search field belongs only to the favorites list. Collapse the
// header to its title row while Settings is open so it does not leave
// an empty search-sized gap above the controls.
```

**[L7803](./osu-local-favorites.user.js#L7803)** · src L1128

```js
// Returning to the list from Settings rebuilds rows so controls pick
// up changed settings, then reconnects the current audio track to the
// newly-created card instead of leaving stale detached DOM refs.
```

**[L7809](./osu-local-favorites.user.js#L7809)** · src L1137

```js
// ── Helpers ────────────────────────────────────────────
```

**[L7834](./osu-local-favorites.user.js#L7834)** · src L1164

```js
// Search + category filters + collection filter + sort. One definition
// shared by the full render and the metadata-only fast path inside
// renderList, so the two can never disagree about what is visible or in
// what order.
```

**[L7873](./osu-local-favorites.user.js#L7873)** · src L1207

```js
// Loads a cover URL into an <img> through the media cache and assigns the
// resolved URL directly. Each call bumps a per-image sequence number so a
// slower, older lookup can never overwrite a newer cover.
```

**[L7887](./osu-local-favorites.user.js#L7887)** · src L1224

```js
// In-place metadata patch for the renderList fast path. Patches exactly
// the fields enrichment fills in (title/artist/creator/status/bpm/nsfw/
// featured/cover) on the ALREADY-MOUNTED rows; no card is created or
// removed, so there is no teardown flash and the scroll offset is not
// touched. Rows whose card DOM cannot be found (shouldn't happen - the
// visible id set was identical - are skipped, not rebuilt.
```

**[L7893](./osu-local-favorites.user.js#L7893)** · src L1236

```js
// Title (with optional EXPLICIT badge, rebuilt the same way
// buildCard builds it - the badge is a child span, not part of the
// text node).
```

**[L7905](./osu-local-favorites.user.js#L7905)** · src L1251

```js
// Artist row: text span + optional FEATURED ARTIST badge.
```

**[L7911](./osu-local-favorites.user.js#L7911)** · src L1258

```js
// Rebuild deterministically. Match by class: browsers rewrite
// inline colors to rgb(...), so a style*='#66ccff' selector never
// matched and every patch stacked another badge on the row.
```

**[L7922](./osu-local-favorites.user.js#L7922)** · src L1272

```js
// Meta row: creator / status / bpm chips. Rebuild the row's
// children - they are plain spans, nothing stateful inside.
```

**[L7947](./osu-local-favorites.user.js#L7947)** · src L1299

```js
// Cover: only swap when the URL genuinely changed (placeholder rows
// get their first real cover here). dataset.src is still lazy-loaded
// by the observer when the row is on screen.
```

**[L7951](./osu-local-favorites.user.js#L7951)** · src L1306

```js
// Compare against the logical cover URL, not img.src (which holds a
// resolved blob URL once loaded and would never equal nextCover).
```

**[L7955](./osu-local-favorites.user.js#L7955)** · src L1312

```js
// Not loaded yet: the observer will pick up the new URL.
```

**[L7957](./osu-local-favorites.user.js#L7957)** · src L1315

```js
// Already loaded (observer unobserved it): reload directly,
// keeping the old image visible until the new one resolves.
```

**[L7961](./osu-local-favorites.user.js#L7961)** · src L1321

```js
// Placeholder row ("?") gets its first real cover.
```

**[L7977](./osu-local-favorites.user.js#L7977)** · src L1338

```js
// "+ Playlist" count badge reflects live collection membership.
```

**[L7986](./osu-local-favorites.user.js#L7986)** · src L1348

```js
// ── Render list ────────────────────────────────────────
```

**[L7991](./osu-local-favorites.user.js#L7991)** · src L1354

```js
// The position is only worth keeping while the *same* view is on
// screen; changing sort/search/filters/collection should land at
// the top, which is what comparing a view key gives us for free.
```

**[L8001](./osu-local-favorites.user.js#L8001)** · src L1367

```js
// Scroll preservation, across BOTH the same-view rebuild and the
// rapid-rebuild burst. `listEl.scrollTop` reads 0 once a previous
// render's teardown has already emptied the node - so a second render
// launched before the first finished restoring (favorite a song:
// membership rebuild, then its enrichment completes seconds later:
// metadata rebuild) used to inherit 0 and fling the list to the top.
// The last-known-good offset survives teardowns and is consulted
// whenever the live one reads zero; only a live, settled position
// promotes a new value into it.
// Outside a rebuild the live value is authoritative, INCLUDING zero
// (scroll down, return to the top, remove a favorite must not restore
// the old offset). Only while a rebuild is in flight can a zero be a
// teardown artifact, so only then is the last-known value consulted.
```

**[L8009](./osu-local-favorites.user.js#L8009)** · src L1388

```js
// ── Fast path: metadata-only refresh ───────────────────────────
// Enrichment fills in fields for maps that are ALREADY listed. The
// visible rows don't change identity or order; only their text,
// badges and cover differ. Rebuilding the whole list for that
// remounts hundreds of cards (a visible flash on phone AND desktop,
// and it can zero the scroll offset mid-restore) - so patch the
// affected rows in place instead. Only a change in the visible id
// set, order, or the view itself falls through to a real rebuild.
```

**[L8025](./osu-local-favorites.user.js#L8025)** · src L1412

```js
// applyViewFilters does search, category filters, collection filter and
// sort - the identical pipeline the full render uses, so the fast path
// and the rebuild can never disagree about what is visible.
```

**[L8027](./osu-local-favorites.user.js#L8027)** · src L1417

```js
// The badge reflects the visible result set after search, genre/tag,
// and collection filters, rather than always showing the library total.
```

**[L8029](./osu-local-favorites.user.js#L8029)** · src L1421

```js
// Snapshot for the Now Playing bar's Back/Next/shuffle - always the
// currently visible, filtered/sorted order.
```

**[L8033](./osu-local-favorites.user.js#L8033)** · src L1427

```js
// Emptying the node zeroes scrollTop in a browser, but say so explicitly:
// the early-return paths below never reach the restore logic, and a view
// change must land at the top whether or not the engine obliges.
```

**[L8037](./osu-local-favorites.user.js#L8037)** · src L1434

```js
// Invalidate any chunk-append from a previous render (also covers the
// early-return paths below).
```

**[L8039](./osu-local-favorites.user.js#L8039)** · src L1438

```js
// Disconnect any previous lazy-load observer so orphaned refs don't linger
```

**[L8043](./osu-local-favorites.user.js#L8043)** · src L1443

```js
// IntersectionObserver rooted on the scroll container, 100px look-ahead on each side
```

**[L8050](./osu-local-favorites.user.js#L8050)** · src L1451

```js
// IndexedDB lookup is local and fast, so it's fine to wait for
// it before assigning src - avoids a network fetch now and a
// second, cached-copy swap-in moments later (which would
// otherwise cause a visible flicker on every card).
```

**[L8058](./osu-local-favorites.user.js#L8058)** · src L1463

```js
// Empty states: nothing to restore, so the scroll state is explicitly
// zero and the rebuild is over (no chunk will ever clear the flag).
```

**[L8078](./osu-local-favorites.user.js#L8078)** · src L1486

```js
// Card BUILDER - rows are constructed lazily, one chunk per animation
// frame (see renderChunk below), so opening the panel with 500+ favorites
// doesn't build ~15k DOM nodes inside the click handler.
```

**[L8085](./osu-local-favorites.user.js#L8085)** · src L1496

```js
// Cover
```

**[L8091](./osu-local-favorites.user.js#L8091)** · src L1503

```js
// Don't set src yet - the IntersectionObserver will do it when the row
// scrolls within 100px of the list viewport
```

**[L8098](./osu-local-favorites.user.js#L8098)** · src L1512

```js
// insertBefore instead of textContent= so dimOverlay & previewBtn
// (appended after this block) are not destroyed
```

**[L8107](./osu-local-favorites.user.js#L8107)** · src L1523

```js
// Dim overlay - sits at --osu-fav-idle-dim normally (0 by default,
// i.e. invisible) and brightens to --osu-fav-hover-dim on hover/while playing
```

**[L8113](./osu-local-favorites.user.js#L8113)** · src L1531

```js
// Info
```

**[L8175](./osu-local-favorites.user.js#L8175)** · src L1594

```js
// Add-to-collection dropdown - sits right next to the date-added text.
// Shows a checkmark + count once the map is in at least one collection.
// Counts come from the per-render index (_collCounts, built once in
// renderList) - the direct scan here was O(collections x ids) per
// card, i.e. quadratic across a large library, and ran 2x per card.
```

**[L8190](./osu-local-favorites.user.js#L8190)** · src L1614

```js
// Style refresh already read the count; reuse it instead of a second scan.
```

**[L8195](./osu-local-favorites.user.js#L8195)** · src L1620

```js
// Membership may have just changed for THIS map - refresh from
// the live store rather than the render-time index.
```

**[L8202](./osu-local-favorites.user.js#L8202)** · src L1629

```js
// Membership changed - if a collection filter is active, this
// card may need to appear/disappear from the visible list.
```

**[L8208](./osu-local-favorites.user.js#L8208)** · src L1637

```js
// Progress bar (shown during playback)
```

**[L8218](./osu-local-favorites.user.js#L8218)** · src L1648

```js
// Actions
```

**[L8223](./osu-local-favorites.user.js#L8223)** · src L1654

```js
// Canonical URL from the numeric id - never the stored f.url, which
// untrusted imports could otherwise control (javascript:/lookalike).
```

**[L8230](./osu-local-favorites.user.js#L8230)** · src L1663

```js
// If a default mirror is configured (Settings → Download Mirrors)
// and it's actually usable right now (mirror still enabled, or
// Official while actually signed in), skip the dropdown entirely
// and go straight to a real download link. Otherwise fall back to
// the normal "Download ▾" trigger - resolveDefaultMirror() already
// returns null for anything that wouldn't work, so this never
// hands out a dead link.
//
// Separately: even with no default set, buildDownloadOptions() can
// still only have exactly one entry (e.g. a signed-out guest with
// every mirror disabled - Official is the only option, "requires
// sign-in" and all). A "▾" dropdown that opens to one single row is
// just a pointless extra click, so that case also collapses to a
// plain link, same as the default-mirror path.
```

**[L8268](./osu-local-favorites.user.js#L8268)** · src L1715

```js
// Remove is the one destructive control - red hover, not accent.
```

**[L8282](./osu-local-favorites.user.js#L8282)** · src L1730

```js
// Preview button - singleton audio (module-level ensureAudio()), only one plays at a time
```

**[L8286](./osu-local-favorites.user.js#L8286)** · src L1735

```js
// Hydrate this track's cache entry as soon as the user shows intent
// (hover or pointer-down on the row, or keyboard focus). Then the
// click's cache lookup is a synchronous memory hit and the local copy
// is chosen without ever awaiting IndexedDB - see the cache-first
// source selection in startPlayback(). Prewarming only ever populates
// the small LRU, so sweeping a few rows costs no retained memory.
```

**[L8291](./osu-local-favorites.user.js#L8291)** · src L1746

```js
// Play button - lives inside the cover, centred, shown on hover or while playing
```

**[L8301](./osu-local-favorites.user.js#L8301)** · src L1757

```js
// Show/hide button on cover hover; restore the resting look on leave.
// Deliberately asymmetric: enter applies even while a track plays from
// this row (the pause icon keeps its active styling), but leave only
// restores when idle.
```

**[L8321](./osu-local-favorites.user.js#L8321)** · src L1781

```js
// Compare by id, not by src string - a cached play sets audio.src
// to a local blob: URL, which never string-matches previewUrl.
```

**[L8322](./osu-local-favorites.user.js#L8322)** · src L1784

```js
// A source decision for this same track is still in flight, so
// audio.src does not point at it yet - a play/pause here would act on
// whatever played before. The pending play() starts on its own.
```

**[L8333](./osu-local-favorites.user.js#L8333)** · src L1798

```js
// Re-link the bar/dim to this card every time we (re)start
// playback, not just on a genuinely new src - if the previous
// play ran to completion, the "ended" handler already cleared
// audio._activeBar/_activeDim and hid the progress wrap, so a
// plain audio.play() here would resume sound with nothing
// wired up to draw progress for it.
```

**[L8347](./osu-local-favorites.user.js#L8347)** · src L1818

```js
// Different track - hand off to the shared player so the Now
// Playing bar and Back/Next queue stay in sync too.
```

**[L8352](./osu-local-favorites.user.js#L8352)** · src L1825

```js
// Reconcile a track that is already loaded in the singleton audio
// element with this freshly built card. renderList() runs on panel
// open, close/reopen, and every external refresh while playback
// keeps going; buildCard always rendered the button in its idle
// state, and syncCurrentCardUI() fires before the chunked append has
// created this row - so the playing/paused state and progress bar
// were forgotten on every rebuild. Link the live card here, per
// chunk, exactly when the node comes into existence.
```

**[L8376](./osu-local-favorites.user.js#L8376)** · src L1857

```js
// Chunked build+append - mounting 500+ rows in one synchronous pass
// blocked the click handler for seconds and forced full-layout reflows.
// Smaller chunks keep each frame comfortably under the ~50ms budget
// Chrome flags as janky, at the cost of slightly more frames to finish
// mounting a very long list - imperceptible either way while scrolled
// near the top, and it's non-blocking regardless.
```

**[L8377](./osu-local-favorites.user.js#L8377)** · src L1864

```js
// set at top of this function
```

**[L8379](./osu-local-favorites.user.js#L8379)** · src L1866

```js
// Rows arrive a chunk at a time, so the saved offset usually does not
// exist yet on the first frame. Restore as soon as the list has grown
// tall enough to hold it (or once every row is mounted, if the list is
// now shorter than it was), then stop checking.
```

**[L8386](./osu-local-favorites.user.js#L8386)** · src L1877

```js
// Keep the mobile search bar's own scroll tracking in step, so the
// restore is not read as the user scrolling and does not collapse or
// expand the header behind their back.
```

**[L8389](./osu-local-favorites.user.js#L8389)** · src L1883

```js
// superseded by newer render
```

**[L8397](./osu-local-favorites.user.js#L8397)** · src L1891

```js
// The rebuild is done and the offset restored: a live scrollTop is
// the user's position again (and may update the last-known-good
// value), while the teardown's own jump to 0 no longer applies.
```

**[L8405](./osu-local-favorites.user.js#L8405)** · src L1902

```js
// ── Mobile search bar behavior ─────────────────────────────
// On narrow screens the search field collapses while the favorites list is
// scrolled down, giving the cards more vertical room. The mini-player is
// deliberately outside the scrolling list, so it remains pinned while the
// search bar hides/reappears.
```

**[L8441](./osu-local-favorites.user.js#L8441)** · src L1943

```js
// Collapse the header itself with the search field. The input alone can
// disappear while osu!'s global CSS still leaves a large header box.
```

**[L8451](./osu-local-favorites.user.js#L8451)** · src L1955

```js
// ── Assemble & wire events ─────────────────────────────
// Bottom UI is a panel-level sibling of the scrolling content, exactly like
// the top header: it is absolutely pinned to the panel bottom and never
// participates in the scrollable list/settings viewport.
```

**[L8460](./osu-local-favorites.user.js#L8460)** · src L1968

```js
// Expose the in-place re-render so changes made anywhere else (a heart
// clicked on the page behind, Copy All, a Gist restore, another tab) can
// update this panel without tearing it down. renderList() re-reads the
// store and rebuilds the rows while keeping the closure state - search
// text, sort, genre filter, active collection - and the mini-player's
// binding intact, which destroying and reopening the panel does not.
```

**[L8462](./osu-local-favorites.user.js#L8462)** · src L1976

```js
// Apply the cross-page session state that depends on rendered content:
// the saved view (list vs settings), the search box text, and the scroll
// offset. renderList() already ran with the restored sort/filters from
// the session block at the top, so the list height exists to scroll into.
```

**[L8466](./osu-local-favorites.user.js#L8466)** · src L1984

```js
// The list renders in chunks over rAF; scroll only sticks once the
// content is tall enough, so retry on each chunk pass until it fits
// (same trick renderList uses for its own within-view restore).
```

**[L8476](./osu-local-favorites.user.js#L8476)** · src L1997

```js
// Save the view on every user-driven change, throttled where events fire
// continuously (scroll), and once more on pagehide - a save scheduled
// by the throttles could still be pending when navigation starts.
```

**[L8482](./osu-local-favorites.user.js#L8482)** · src L2006

```js
// Automatic checks can be disabled in Settings. Manual checks remain
// available from Settings and the userscript menu either way.
```

**[L8492](./osu-local-favorites.user.js#L8492)** · src L2018

```js
// Re-renders the favorites panel's list if it is currently open.
// A no-op when the panel is closed, so callers never have to check first.
//
// Deferred rather than immediate, for two reasons:
//
//  1. Re-entrancy. The favorites-changed notification fires synchronously
//     from inside setFavorites(), which is itself usually called from a
//     click handler on a row in this very list. Rebuilding the list right
//     there would detach the node whose handler is still executing, and
//     the rest of that handler would then operate on orphaned elements.
//  2. Double work. Panel-internal handlers already call renderList()
//     themselves after mutating. The render counter below lets a queued
//     refresh notice that the panel has already caught up and skip - so
//     an in-panel action still costs exactly one render, not two.
```

**[L8495](./osu-local-favorites.user.js#L8495)** · src L2035

```js
// `force` is used for storage changes received from another tab. A local
// panel action may already have queued a render when that notification
// arrives; coalescing the notification away would leave page A showing its
// old list until the next local interaction.
```

**[L8508](./osu-local-favorites.user.js#L8508)** · src L2052

```js
// Re-read: the panel may have been closed, or replaced by a newly
// opened one, between queueing and now.
```

**[L8514](./osu-local-favorites.user.js#L8514)** · src L2060

```js
// the panel already re-rendered itself; nothing stale left
```

**[L8521](./osu-local-favorites.user.js#L8521)** · src L2067

```js
// If an external notification arrived while this render was queued,
// perform one authoritative follow-up instead of dropping it.
```


## `src/ui/menu-commands.js`

1 comments · userscript [L8531](./osu-local-favorites.user.js#L8531) - [L8531](./osu-local-favorites.user.js#L8531)

**[L8531](./osu-local-favorites.user.js#L8531)** · src L5

```js
// ═══ Menu commands ═══
// These run at top-level, before init() - an unguarded throw here (rather
// than the graceful no-op-stub behavior GM_getValue/GM_setValue fall back
// to in some environments) would silently prevent everything below,
// including init() itself, from ever running.
```


## `src/ui/guest-fallback.js`

10 comments · userscript [L8566](./osu-local-favorites.user.js#L8566) - [L8634](./osu-local-favorites.user.js#L8634)

**[L8566](./osu-local-favorites.user.js#L8566)** · src L5

```js
// ═══ Guest-mode fallback button ═══
// On beatmapset detail pages (/beatmapsets/12345), no heart button exists when
// not signed in. We inject a standalone button into the page header area.
```

**[L8568](./osu-local-favorites.user.js#L8568)** · src L10

```js
// Only on beatmapset detail pages (not the listing /beatmapsets)
```

**[L8569](./osu-local-favorites.user.js#L8569)** · src L12

```js
// Don't inject if already present
```

**[L8574](./osu-local-favorites.user.js#L8574)** · src L18

```js
// If the native osu! favourite button already exists on the page (user is logged in),
// we don't need to inject our guest fallback - our click interceptor handles the native
// button. Osu!'s own class/title FLIPS once a beatmapset is already favourited
// (…-square-favourite/"favourite this beatmap" → …-square-unfavourite/"unfavourite
// this beatmap"), so both states must be checked or an already-favourited map's native
// button goes undetected and we'd inject a visually-identical duplicate heart next to it.
```

**[L8583](./osu-local-favorites.user.js#L8583)** · src L33

```js
// Try multiple anchor points in order of preference.
// Prefer the header buttons row (.beatmapset-header__buttons) so our button sits alongside
// the native download buttons. Fall back progressively for older/different page layouts.
```

**[L8596](./osu-local-favorites.user.js#L8596)** · src L49

```js
// Build the button using the exact same class and inner-HTML structure as osu!'s
// native favourite button - so it sits flush with the download buttons and uses
// the page's own CSS for sizing, colours, and hover effects.
```

**[L8606](./osu-local-favorites.user.js#L8606)** · src L62

```js
// Inner HTML mirrors the native button exactly:
// <span.btn-osu-big__content> > <span.btn-osu-big__icon> > <span.fa.fa-fw> > <span.{far|fas}.fa-heart>
```

**[L8619](./osu-local-favorites.user.js#L8619)** · src L77

```js
// Mirror the native button's animation
```

**[L8622](./osu-local-favorites.user.js#L8622)** · src L81

```js
// Toggle the heart icon class
```

**[L8634](./osu-local-favorites.user.js#L8634)** · src L94

```js
// Prepend so it appears before the download buttons, matching logged-in position
```


## `src/ui/guest-downloads.js`

16 comments · userscript [L8638](./osu-local-favorites.user.js#L8638) - [L8782](./osu-local-favorites.user.js#L8782)

**[L8638](./osu-local-favorites.user.js#L8638)** · src L4

```js
// ═══ Enable download buttons for guest/logged-out users ═══
// Based on exact DOM structure observed via Kimi WebBridge in logged-in Helium session:
//
// Logged-in listing/user panel download item:
//   <a class="beatmapset-panel__menu-item" href="…/download"
//      data-orig-title="download with video"><span class="fas fa-file-download"></span></a>
//   (user pages use title= instead of data-orig-title=, but same shape)
//
// Logged-in detail page:
//   <a class="btn-osu-big btn-osu-big--beatmapset-header" href="…/download">…Download with Video…</a>
//   <a class="btn-osu-big btn-osu-big--beatmapset-header" href="…/download?noVideo=1">…without Video…</a>
```

**[L8639](./osu-local-favorites.user.js#L8639)** · src L16

```js
// ── 1. Beatmap panel cards (listing + user pages) ────────────────────────
// Replace disabled <span class="beatmapset-panel__menu-item"> download spans
// with real <a> links that match the logged-in element exactly.
```

**[L8640](./osu-local-favorites.user.js#L8640)** · src L20

```js
// Already converted - skip
```

**[L8658](./osu-local-favorites.user.js#L8658)** · src L39

```js
// Context not resolvable yet (card still mid-render) - leave unmarked
// so the next pass retries instead of skipping this element forever.
```

**[L8664](./osu-local-favorites.user.js#L8664)** · src L47

```js
// Match logged-in: listing pages use data-orig-title, user pages use title
```

**[L8667](./osu-local-favorites.user.js#L8667)** · src L51

```js
// Preserve qtip attributes so tooltips work
```

**[L8672](./osu-local-favorites.user.js#L8672)** · src L57

```js
// Inner content: keep the original icon span (fas fa-file-download)
```

**[L8676](./osu-local-favorites.user.js#L8676)** · src L62

```js
// ── 2. Beatmapset detail pages (/beatmapsets/ID) ─────────────────────────
// When logged out, osu! renders a "Sign In to access more features" button
// instead of the download links. Replace it with the exact logged-in pair.
```

**[L8679](./osu-local-favorites.user.js#L8679)** · src L68

```js
// Guard: if real download links already exist (script ran before, or user logged in),
// or if we already injected them, don't duplicate.
```

**[L8691](./osu-local-favorites.user.js#L8691)** · src L82

```js
// Build "Download with Video" - matches logged-in <a class="btn-osu-big btn-osu-big--beatmapset-header">
```

**[L8707](./osu-local-favorites.user.js#L8707)** · src L99

```js
// Build "Download without Video"
```

**[L8726](./osu-local-favorites.user.js#L8726)** · src L119

```js
// Detects osu!plus (limjeck/osuplus) already having injected its own mirror
// buttons on this page - it tags them with this exact class in its
// makeMirror() function. If present, we skip adding our own to avoid a
// cluttered duplicate row of near-identical buttons.
```

**[L8730](./osu-local-favorites.user.js#L8730)** · src L127

```js
// Builds a button matching osu!'s own native download-button markup
// exactly (same classes osu!'s big buttons and osu!plus's mirror buttons
// use) - so ours inherit the page's real CSS instead of looking like a
// custom pill glued on top of it.
```

**[L8748](./osu-local-favorites.user.js#L8748)** · src L149

```js
// Injects native-styled mirror-download buttons onto the beatmapset detail
// page, right after the official download buttons. These work regardless
// of login state or a beatmapset's download_disabled flag - a solid
// fallback for anything the official button can't do. Cheap to call
// repeatedly; only rebuilds when the current beatmapset id actually
// changes, and stands down entirely if osu!plus already covers this.
```

**[L8764](./osu-local-favorites.user.js#L8764)** · src L171

```js
// already current
```

**[L8782](./osu-local-favorites.user.js#L8782)** · src L189

```js
// Match osu!plus's own insertion point exactly: before "…more" if it
// exists, otherwise appended into the main buttons row.
```


## `src/core/toast.js`

1 comments · userscript [L8790](./osu-local-favorites.user.js#L8790) - [L8790](./osu-local-favorites.user.js#L8790)

**[L8790](./osu-local-favorites.user.js#L8790)** · src L1

```js
// ═══ Toast helper ═══
```


## `src/data/version-check.js`

7 comments · userscript [L8822](./osu-local-favorites.user.js#L8822) - [L8876](./osu-local-favorites.user.js#L8876)

**[L8822](./osu-local-favorites.user.js#L8822)** · src L3

```js
// ═══ Version check & update helper ═══
```

**[L8828](./osu-local-favorites.user.js#L8828)** · src L10

```js
// getCurrentVersion() reads directly from Tampermonkey's GM_info API, which always
// mirrors the @version header - no separate constant to keep in sync.
```

**[L8829](./osu-local-favorites.user.js#L8829)** · src L13

```js
// Primary: Tampermonkey/Violentmonkey expose GM_info.script.version from the @version tag
```

**[L8832](./osu-local-favorites.user.js#L8832)** · src L17

```js
// Fallback: scan script tags in the document for a @version comment (development use)
```

**[L8858](./osu-local-favorites.user.js#L8858)** · src L44

```js
// 12 hours
```

**[L8871](./osu-local-favorites.user.js#L8871)** · src L57

```js
// Always fetch the live main branch so version checks pick up real releases
```

**[L8876](./osu-local-favorites.user.js#L8876)** · src L63

```js
// Only scan the UserScript header block (first 2 KB) for speed
```


## `src/ui/update-prompt.js`

3 comments · userscript [L8900](./osu-local-favorites.user.js#L8900) - [L8919](./osu-local-favorites.user.js#L8919)

**[L8900](./osu-local-favorites.user.js#L8900)** · src L4

```js
// ═══ Update prompt UI ═══
// Shown on page load when a new version is detected and the panel isn't open.
// Reuses the same palette as the panel so it looks consistent.
```

**[L8905](./osu-local-favorites.user.js#L8905)** · src L12

```js
// Inject slide-in keyframe if not already present
```

**[L8919](./osu-local-favorites.user.js#L8919)** · src L27

```js
// Matches panel: dark background, border and shadow.
```


## `src/core/init.js`

36 comments · userscript [L8945](./osu-local-favorites.user.js#L8945) - [L9295](./osu-local-favorites.user.js#L9295)

**[L8945](./osu-local-favorites.user.js#L8945)** · src L32

```js
// ═══ Init ═══
```

**[L8948](./osu-local-favorites.user.js#L8948)** · src L36

```js
// osu!'s own qtip tooltips/popups (difficulty hover cards, user cards,
// achievement popups, etc.) sit at z-index ~512 on the live site - far
// below the favorites panel's z-index (100000+). Whenever a tooltip
// would land underneath the panel's screen area (fixed to the right
// edge, full viewport height), it rendered completely invisible instead
// of on top like it should. This is injected unconditionally at init,
// not folded into the panel's own lazily-created stylesheet, so it's in
// effect from the very first hover - not just after the panel has been
// opened once.
```

**[L8955](./osu-local-favorites.user.js#L8955)** · src L52

```js
// Single place where a change to the favorites store becomes visible.
// Everything that mutates favorites - the panel, a heart on a card, the
// floating heart, Copy All, a Gist restore, another tab - routes through
// here, so no mutation site has to remember to refresh the UI itself
// (which is how the page's hearts and the open panel used to end up
// needing a reload to catch up).
//
// Registered before anything can mutate the store.
```

**[L8958](./osu-local-favorites.user.js#L8958)** · src L63

```js
// Enrichment filled in metadata for maps that are already favorited.
// Hearts are unaffected. Coalesce these - a bulk pass fires roughly
// once a second and rebuilding the list each time would make the
// panel unusable while it runs.
```

**[L8970](./osu-local-favorites.user.js#L8970)** · src L79

```js
// One-time-per-favorite migration: back-fill the enrichment queue with
// any favorite that has not completed metadata enrichment. Defer this potentially large
// scan and persist it with one batched GM write after the page gets a
// chance to render. The old per-favorite loop serialized and persisted
// the entire queue once per item, making first load scale badly in
// Tampermonkey, especially on Firefox Android.
```

**[L8976](./osu-local-favorites.user.js#L8976)** · src L91

```js
/* never break page load over this */
```

**[L8984](./osu-local-favorites.user.js#L8984)** · src L99

```js
// ═══ Cross-tab sync ═══
// When another tab writes to the favorites key, refresh all UI in this tab.
// GM_addValueChangeListener isn't implemented at all in some userscript
// managers (a hard ReferenceError rather than a graceful no-op stub like
// GM_getValue/GM_setValue get) - left unguarded, that throw would abort
// every line below it in this function, including the MutationObserver
// setup further down that keeps the page's hearts working after the
// first render. Cross-tab sync is a nice-to-have; losing it silently is
// far better than losing everything after it.
```

**[L8987](./osu-local-favorites.user.js#L8987)** · src L111

```js
// ignore writes from this same tab
```

**[L8989](./osu-local-favorites.user.js#L8989)** · src L113

```js
// Use the value delivered with the notification instead of asking
// GM_getValue() immediately. Some managers notify sibling tabs before
// their storage read API has caught up; rebuilding from that read
// would leave page A showing page B's old list until another event.
```

**[L8992](./osu-local-favorites.user.js#L8992)** · src L120

```js
// Re-render floating heart (filled/outline SVG) for the current beatmap
```

**[L8994](./osu-local-favorites.user.js#L8994)** · src L123

```js
// Re-render the existing panel in place. Reopening it here would
// create a new closure and can race with a chunked render already in
// progress, leaving page A with the old list or a partial list.
```

**[L8996](./osu-local-favorites.user.js#L8996)** · src L128

```js
// Re-check all visible card hearts (clear the "already scanned" flag first)
```

**[L9010](./osu-local-favorites.user.js#L9010)** · src L143

```js
// Some userscript managers expose working GM_getValue/GM_setValue but
// do not implement a reliable GM_addValueChangeListener. gm-shim now
// broadcasts a tiny cross-tab signal through BroadcastChannel, with a
// localStorage storage-event fallback. The receiver waits briefly before
// reading native GM storage because some managers propagate the notification
// slightly before the updated value is visible to another tab. A second
// settle pass covers slower extension-storage implementations.
```

**[L9015](./osu-local-favorites.user.js#L9015)** · src L155

```js
// The signal only carries the key; wait for the manager's storage
// read to settle before invalidating and rebuilding the panel.
```

**[L9053](./osu-local-favorites.user.js#L9053)** · src L195

```js
// BroadcastChannel is more reliable than storage events in extension
// sandboxes and reaches sibling tabs/windows on the same origin directly.
```

**[L9063](./osu-local-favorites.user.js#L9063)** · src L207

```js
// storage-event fallback above remains active.
```

**[L9065](./osu-local-favorites.user.js#L9065)** · src L210

```js
// A tab can be backgrounded while another tab changes the store. On return,
// do one cheap authoritative re-read so a throttled background context
// cannot leave the open panel visually stale.
//
// The re-read is unconditional; the *rebuild* is not. This used to call
// invalidateFavoritesCache() + refreshFavoritesPanel(true) every time the
// tab regained focus, and both of those force a full teardown of the list.
// Alt-tabbing away and back - or just switching browser tabs - therefore
// rebuilt the panel and dropped the user back at the top of the list, with
// nothing at all having changed. Compare a fingerprint of the store across
// the hidden period instead, and only repaint when it genuinely moved.
```

**[L9102](./osu-local-favorites.user.js#L9102)** · src L258

```js
// Collections (playlists) live under their own GM key, entirely separate
// from the favorites key above - creating/renaming/deleting a collection,
// or adding/removing a map from one, never touches STORAGE_KEY, so the
// listener above never fires for it. Without this, a tab with the panel
// already open would keep showing the collections list, the per-row
// "+ Playlist" badges and the active-collection filter exactly as they
// were at panel-open time until the tab was reloaded, no matter what was
// edited in another tab. refreshFavoritesPanel() re-reads
// getCollections() from scratch on every call, so invalidating the cache
// and refreshing is enough - no full panel teardown/rebuild needed.
```

**[L9114](./osu-local-favorites.user.js#L9114)** · src L280

```js
// Same story for the Appearance settings (accent, heart color, cover-art
// opacity/dim sliders): each lives under its own GM key and is applied by
// calling applyTheme(), which every mutation site already calls in its
// own tab. Nothing replayed that call in *other* open tabs, so changing
// the accent color in one tab left every other open tab showing the old
// colors until reload. applyTheme() just re-reads all six keys and
// rewrites the CSS custom properties on <html>, so it's cheap and
// idempotent to call from any of them changing remotely.
```

**[L9139](./osu-local-favorites.user.js#L9139)** · src L313

```js
// Auto-check version updates only when the user has left the setting on.
```

**[L9148](./osu-local-favorites.user.js#L9148)** · src L323

```js
// Debounced observer - runs at most once per 600ms to avoid freezing the page
```

**[L9153](./osu-local-favorites.user.js#L9153)** · src L329

```js
// Skip while the tab is in the background - a MutationObserver on
// the whole document body fires on osu!'s own live-updating content
// too (dashboard activity feed, notification counts, relative
// timestamps, etc.), not just our own changes, so on a busy page
// this can otherwise re-run every ~600ms indefinitely even while
// nobody's looking at the tab. The visibilitychange listener below
// catches up in one pass as soon as it's foregrounded again, so
// nothing actually goes stale - this just stops paying for it while
// backgrounded.
```

**[L9174](./osu-local-favorites.user.js#L9174)** · src L359

```js
// ═══ Turbolinks / back-forward resiliency ═══
// osu!'s site navigates via Turbolinks - going back restores a *cached
// snapshot* of the page rather than loading it fresh. That snapshot is a
// clone of whatever was on the page when it got cached, and cloning does
// not carry over addEventListener-based handlers. Our own injected
// elements (floating heart, panel, guest button, mirror row) come back
// looking identical but dead - same ids/classes, so our own "already
// there, skip" guards leave the lifeless clone in place instead of
// rebuilding a working one, and everything reads as "unresponsive" until
// a manual page reload. The MutationObserver above silently stops
// working here too, since it's watching whatever <body> existed at
// attach time and Turbolinks replaces <body> wholesale on every
// navigation. Wiping the known injected ids/classes and reattaching the
// observer on every Turbolinks navigation (cache-restore or fresh) fixes
// both issues at once.
```

**[L9180](./osu-local-favorites.user.js#L9180)** · src L380

```js
// Listen for the browser's native SPA navigation signal as well. The
// history API itself does not emit popstate for pushState/replaceState,
// which is why the URL poll remains as a final fallback.
```

**[L9189](./osu-local-favorites.user.js#L9189)** · src L392

```js
// Keep a live panel node when osu! swaps content in place. If a
// Turbolinks/Turbo snapshot cloned it, the clone has no render closure,
// so discard that inert copy and recreate it below when it was open.
```

**[L9201](./osu-local-favorites.user.js#L9201)** · src L407

```js
// Beatmap context (isLoggedIn's cached user blob, mirror row state)
// is per-page - a Turbolinks navigation may land on a different page
// as a different (or no) user, so stale caches must not survive it.
```

**[L9216](./osu-local-favorites.user.js#L9216)** · src L425

```js
// Remember whether the panel should be restored if navigation replaces the
// document with a cached snapshot. The panel itself is intentionally not
// removed during an in-place navigation, so its search/sort/filter state
// survives page changes.
```

**[L9219](./osu-local-favorites.user.js#L9219)** · src L432

```js
// Turbolinks (classic) fires "turbolinks:load"; Hotwire Turbo renamed it
// to "turbo:load" - listen for both since we can't be sure which is live.
```

**[L9221](./osu-local-favorites.user.js#L9221)** · src L436

```js
// Fallback for a genuine browser back/forward-cache restore, in case any
// navigation path bypasses Turbolinks entirely.
```

**[L9225](./osu-local-favorites.user.js#L9225)** · src L442

```js
// Polling for SPA navigation (low overhead). Some osu! routes do not emit
// either navigation event, and replacing <body> removes the panel before
// the next observer can run. Remember its open state between URL checks so
// the panel is recreated on the new page instead of silently disappearing.
```

**[L9233](./osu-local-favorites.user.js#L9233)** · src L454

```js
// The page content changed without a Turbolinks event. Markers left
// on nodes that survived the swap would make refreshButtons() skip
// them forever, so drop them and let the refresh below redraw from
// scratch.
```

**[L9247](./osu-local-favorites.user.js#L9247)** · src L472

```js
// Periodic fallback scan - the MutationObserver above catches almost
// everything, but some osu! content (e.g. the lazy-loaded "Beatmaps" tab
// on profile pages, which only fetches its data once scrolled into view)
// renders on its own schedule and can occasionally land between observer
// callbacks. This is a cheap, unconditional re-scan that guarantees
// hearts, the "Favorite all" button, and download links all settle into
// the correct state within ~1.5s no matter what triggered the render.
// Skipped while backgrounded for the same reason as debouncedRefresh
// above - a background tab has no reason to keep re-scanning the page
// every 1.5s forever; the visibilitychange listener below runs one pass
// immediately on returning to the tab instead.
//
// Change-gated: the five scan functions together iterate every <button>
// and download menu-item on the page. A DOM-signature check (single
// querySelectorAll pass, same set refreshButtons() walks) skips passes
// where nothing new appeared and the URL didn't change - the observer
// remains the primary driver for real DOM changes, and every 8th tick
// (~12s) still runs a full pass as a safety net for same-count DOM swaps.
```

**[L9266](./osu-local-favorites.user.js#L9266)** · src L509

```js
// Firefox Android may hand a media session to Android right as its tab is
// backgrounded. Re-publish an active preview at that boundary: this keeps
// the OS-owned session authoritative while osu!'s page is hidden and its
// regular page timers are throttled. Do not call play() here - playback
// was already user-initiated, and calling it again from this lifecycle
// event would violate Android's autoplay policy.
```

**[L9276](./osu-local-favorites.user.js#L9276)** · src L525

```js
// Catch up in one pass after returning to the tab, so pausing the scans
// above while hidden never leaves the page UI stale.
```

**[L9286](./osu-local-favorites.user.js#L9286)** · src L537

```js
// Initial refresh after page settles
```

**[L9295](./osu-local-favorites.user.js#L9295)** · src L547

```js
// ── Cross-page panel reopen (hard loads) ──────────────────────────
// Soft navigations are handled above (panelWasOpenAtLastUrl +
// restorePanelAfterNavigation), but a full page load destroys the panel
// node outright. The session state records whether the panel was open
// when the previous page went away (main-panel's persistPanelState and
// its close-button flip); reopen here so browsing keeps the panel up.
// The panel itself rebuilds the rest of the view state (sort, filters,
// scroll) from the same blob - this is only the "should it exist" bit.
```

