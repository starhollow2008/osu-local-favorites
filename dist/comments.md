# Stripped comments

79 comments were removed from [`osu-local-favorites.user.js`](./osu-local-favorites.user.js) by `npm run build` - the built script ships without them.

Each entry links to the **line of the built userscript** the comment was attached to: the
line it documented, or the first code line after it when the comment sat on its own. The
`src L…` number on the right is the comment's line in the module it came from.

Not listed here, because they stay in the built file:

- the `==UserScript==` metadata block (`meta/userscript-header.txt`)
- the generated context table at the top of the file
- the per-module section banners (`// ━━━━━━━━━━ src/… ━━━━━━━━━━`)

## Contents

1. [`src/core/gm-shim.js`](#core-gm-shim-js) - 3 comments, [first](./osu-local-favorites.user.js#L91)
2. [`src/core/interceptor.js`](#core-interceptor-js) - 1 comments, [first](./osu-local-favorites.user.js#L207)
3. [`src/core/errors.js`](#core-errors-js) - 1 comments, [first](./osu-local-favorites.user.js#L351)
4. [`src/data/favorite-schema.js`](#data-favorite-schema-js) - 1 comments, [first](./osu-local-favorites.user.js#L386)
5. [`src/data/storage.js`](#data-storage-js) - 2 comments, [first](./osu-local-favorites.user.js#L468)
6. [`src/data/collections.js`](#data-collections-js) - 1 comments, [first](./osu-local-favorites.user.js#L605)
7. [`src/ui/dom.js`](#ui-dom-js) - 1 comments, [first](./osu-local-favorites.user.js#L720)
8. [`src/ui/theme.js`](#ui-theme-js) - 2 comments, [first](./osu-local-favorites.user.js#L884)
9. [`src/data/mirrors.js`](#data-mirrors-js) - 1 comments, [first](./osu-local-favorites.user.js#L1080)
10. [`src/api/previews.js`](#api-previews-js) - 1 comments, [first](./osu-local-favorites.user.js#L1160)
11. [`src/data/playback-settings.js`](#data-playback-settings-js) - 1 comments, [first](./osu-local-favorites.user.js#L1221)
12. [`src/data/shuffle-navigation.js`](#data-shuffle-navigation-js) - 1 comments, [first](./osu-local-favorites.user.js#L1255)
13. [`src/data/media-cache-db.js`](#data-media-cache-db-js) - 2 comments, [first](./osu-local-favorites.user.js#L1270)
14. [`src/data/session-state.js`](#data-session-state-js) - 1 comments, [first](./osu-local-favorites.user.js#L1812)
15. [`src/ui/media-session.js`](#ui-media-session-js) - 1 comments, [first](./osu-local-favorites.user.js#L1851)
16. [`src/ui/audio-player.js`](#ui-audio-player-js) - 0 comments, [first](./osu-local-favorites.user.js#L1956)
17. [`src/ui/popup-menu.js`](#ui-popup-menu-js) - 2 comments, [first](./osu-local-favorites.user.js#L2329)
18. [`src/ui/download-menu.js`](#ui-download-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2366)
19. [`src/ui/filters.js`](#ui-filters-js) - 1 comments, [first](./osu-local-favorites.user.js#L2421)
20. [`src/ui/filter-menu.js`](#ui-filter-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2576)
21. [`src/ui/collections-menu.js`](#ui-collections-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2735)
22. [`src/api/auth-config.js`](#api-auth-config-js) - 1 comments, [first](./osu-local-favorites.user.js#L2871)
23. [`src/api/local-profiles.js`](#api-local-profiles-js) - 2 comments, [first](./osu-local-favorites.user.js#L2899)
24. [`src/api/github-oauth.js`](#api-github-oauth-js) - 2 comments, [first](./osu-local-favorites.user.js#L3118)
25. [`src/api/gist-backup.js`](#api-gist-backup-js) - 1 comments, [first](./osu-local-favorites.user.js#L3206)
26. [`src/api/rate-pool.js`](#api-rate-pool-js) - 1 comments, [first](./osu-local-favorites.user.js#L3333)
27. [`src/api/osu-api.js`](#api-osu-api-js) - 5 comments, [first](./osu-local-favorites.user.js#L3447)
28. [`src/data/beatmap-extraction.js`](#data-beatmap-extraction-js) - 1 comments, [first](./osu-local-favorites.user.js#L3802)
29. [`src/data/favorite-detection.js`](#data-favorite-detection-js) - 1 comments, [first](./osu-local-favorites.user.js#L3988)
30. [`src/data/enrichment.js`](#data-enrichment-js) - 1 comments, [first](./osu-local-favorites.user.js#L4028)
31. [`src/data/reenrichment.js`](#data-reenrichment-js) - 1 comments, [first](./osu-local-favorites.user.js#L4136)
32. [`src/data/toggle-favorite.js`](#data-toggle-favorite-js) - 2 comments, [first](./osu-local-favorites.user.js#L4201)
33. [`src/ui/copy-all-button.js`](#ui-copy-all-button-js) - 2 comments, [first](./osu-local-favorites.user.js#L4241)
34. [`src/ui/floating-heart.js`](#ui-floating-heart-js) - 1 comments, [first](./osu-local-favorites.user.js#L4337)
35. [`src/ui/settings.js`](#ui-settings-js) - 13 comments, [first](./osu-local-favorites.user.js#L4541)
36. [`src/ui/main-panel.js`](#ui-main-panel-js) - 4 comments, [first](./osu-local-favorites.user.js#L5676)
37. [`src/ui/menu-commands.js`](#ui-menu-commands-js) - 1 comments, [first](./osu-local-favorites.user.js#L6691)
38. [`src/ui/guest-fallback.js`](#ui-guest-fallback-js) - 1 comments, [first](./osu-local-favorites.user.js#L6716)
39. [`src/ui/guest-downloads.js`](#ui-guest-downloads-js) - 1 comments, [first](./osu-local-favorites.user.js#L6756)
40. [`src/core/toast.js`](#core-toast-js) - 1 comments, [first](./osu-local-favorites.user.js#L6835)
41. [`src/data/version-check.js`](#data-version-check-js) - 1 comments, [first](./osu-local-favorites.user.js#L6853)
42. [`src/ui/update-prompt.js`](#ui-update-prompt-js) - 1 comments, [first](./osu-local-favorites.user.js#L6911)
43. [`src/core/init.js`](#core-init-js) - 9 comments, [first](./osu-local-favorites.user.js#L6985)

---

## `src/core/gm-shim.js`

3 comments · userscript [L91](./osu-local-favorites.user.js#L91) - [L152](./osu-local-favorites.user.js#L152)

**[L91](./osu-local-favorites.user.js#L91)** · src L1

```js
// ═══ GM storage compatibility shim ═══
```

**[L151](./osu-local-favorites.user.js#L151)** · src L62

```js
// Tampermonkey defaults to the page world when @sandbox is omitted or
// unsupported. Require its explicit DOM sandbox instead of guessing.
```

**[L152](./osu-local-favorites.user.js#L152)** · src L65

```js
// Violentmonkey executes granted userscripts in an isolated content world
// by default. Greasemonkey 4 uses a different async GM API/storage model and
// is not supported by this synchronous-storage application.
```


## `src/core/interceptor.js`

1 comments · userscript [L207](./osu-local-favorites.user.js#L207) - [L207](./osu-local-favorites.user.js#L207)

**[L207](./osu-local-favorites.user.js#L207)** · src L1

```js
// ═══ Page-world XHR/fetch interceptor ═══
// Blocks native /favourites write requests and login redirects from unauthenticated favourite clicks.
```


## `src/core/errors.js`

1 comments · userscript [L351](./osu-local-favorites.user.js#L351) - [L351](./osu-local-favorites.user.js#L351)

**[L351](./osu-local-favorites.user.js#L351)** · src L3

```js
// ═══ Error reporting ═══
```


## `src/data/favorite-schema.js`

1 comments · userscript [L386](./osu-local-favorites.user.js#L386) - [L386](./osu-local-favorites.user.js#L386)

**[L386](./osu-local-favorites.user.js#L386)** · src L1

```js
// Canonical favorite record shape shared by extraction and import sanitization.
```


## `src/data/storage.js`

2 comments · userscript [L468](./osu-local-favorites.user.js#L468) - [L535](./osu-local-favorites.user.js#L535)

**[L468](./osu-local-favorites.user.js#L468)** · src L7

```js
// ═══ Storage ═══
```

**[L535](./osu-local-favorites.user.js#L535)** · src L75

```js
// ── Import sanitization & cover pinning ──
```


## `src/data/collections.js`

1 comments · userscript [L605](./osu-local-favorites.user.js#L605) - [L605](./osu-local-favorites.user.js#L605)

**[L605](./osu-local-favorites.user.js#L605)** · src L4

```js
// ═══ Collections (playlists) ═══
```


## `src/ui/dom.js`

1 comments · userscript [L720](./osu-local-favorites.user.js#L720) - [L720](./osu-local-favorites.user.js#L720)

**[L720](./osu-local-favorites.user.js#L720)** · src L1

```js
// ═══ Shared UI DOM & CSS helpers ═══
```


## `src/ui/theme.js`

2 comments · userscript [L884](./osu-local-favorites.user.js#L884) - [L948](./osu-local-favorites.user.js#L948)

**[L884](./osu-local-favorites.user.js#L884)** · src L3

```js
// ═══ Theme & SVG icons ═══
```

**[L948](./osu-local-favorites.user.js#L948)** · src L68

```js
// osu-web defines its palette on body (not :root) as HSL component variables.
```


## `src/data/mirrors.js`

1 comments · userscript [L1080](./osu-local-favorites.user.js#L1080) - [L1080](./osu-local-favorites.user.js#L1080)

**[L1080](./osu-local-favorites.user.js#L1080)** · src L3

```js
// ═══ Download Mirrors ═══
```


## `src/api/previews.js`

1 comments · userscript [L1160](./osu-local-favorites.user.js#L1160) - [L1160](./osu-local-favorites.user.js#L1160)

**[L1160](./osu-local-favorites.user.js#L1160)** · src L5

```js
// ═══ Full-length previews (Hinamizawa music mirror) ═══
```


## `src/data/playback-settings.js`

1 comments · userscript [L1221](./osu-local-favorites.user.js#L1221) - [L1221](./osu-local-favorites.user.js#L1221)

**[L1221](./osu-local-favorites.user.js#L1221)** · src L3

```js
// ═══ Music Playback settings ═══
```


## `src/data/shuffle-navigation.js`

1 comments · userscript [L1255](./osu-local-favorites.user.js#L1255) - [L1255](./osu-local-favorites.user.js#L1255)

**[L1255](./osu-local-favorites.user.js#L1255)** · src L21

```js
// With no recorded shuffle predecessor, Previous remains predictable
// instead of unexpectedly choosing another random track.
```


## `src/data/media-cache-db.js`

2 comments · userscript [L1270](./osu-local-favorites.user.js#L1270) - [L1668](./osu-local-favorites.user.js#L1668)

**[L1270](./osu-local-favorites.user.js#L1270)** · src L3

```js
// ═══ Media Cache (covers + audio previews in IndexedDB) ═══
```

**[L1668](./osu-local-favorites.user.js#L1668)** · src L402

```js
// ── Progressive streaming cache writes ──
```


## `src/data/session-state.js`

1 comments · userscript [L1812](./osu-local-favorites.user.js#L1812) - [L1812](./osu-local-favorites.user.js#L1812)

**[L1812](./osu-local-favorites.user.js#L1812)** · src L3

```js
// ═══ Session state across osu.ppy.sh navigations ═══
```


## `src/ui/media-session.js`

1 comments · userscript [L1851](./osu-local-favorites.user.js#L1851) - [L1851](./osu-local-favorites.user.js#L1851)

**[L1851](./osu-local-favorites.user.js#L1851)** · src L4

```js
// ═══ Media Session (OS media controls) ═══
```


## `src/ui/audio-player.js`

*No comments.*

## `src/ui/popup-menu.js`

2 comments · userscript [L2329](./osu-local-favorites.user.js#L2329) - [L2339](./osu-local-favorites.user.js#L2339)

**[L2329](./osu-local-favorites.user.js#L2329)** · src L3

```js
// ═══ Shared floating popover shell ═══
```

**[L2339](./osu-local-favorites.user.js#L2339)** · src L14

```js
// Let the anchor's click handler run: it decides whether this same menu
// should toggle closed or another menu should replace it.
```


## `src/ui/download-menu.js`

1 comments · userscript [L2366](./osu-local-favorites.user.js#L2366) - [L2366](./osu-local-favorites.user.js#L2366)

**[L2366](./osu-local-favorites.user.js#L2366)** · src L6

```js
// ═══ Download options & popover menu ═══
```


## `src/ui/filters.js`

1 comments · userscript [L2421](./osu-local-favorites.user.js#L2421) - [L2421](./osu-local-favorites.user.js#L2421)

**[L2421](./osu-local-favorites.user.js#L2421)** · src L3

```js
// ═══ Toolbar filter categories & genre/tag extraction ═══
```


## `src/ui/filter-menu.js`

1 comments · userscript [L2576](./osu-local-favorites.user.js#L2576) - [L2576](./osu-local-favorites.user.js#L2576)

**[L2576](./osu-local-favorites.user.js#L2576)** · src L4

```js
// ═══ Generic filter & sort popover ═══
```


## `src/ui/collections-menu.js`

1 comments · userscript [L2735](./osu-local-favorites.user.js#L2735) - [L2735](./osu-local-favorites.user.js#L2735)

**[L2735](./osu-local-favorites.user.js#L2735)** · src L5

```js
// ═══ Collection popovers ═══
```


## `src/api/auth-config.js`

1 comments · userscript [L2871](./osu-local-favorites.user.js#L2871) - [L2871](./osu-local-favorites.user.js#L2871)

**[L2871](./osu-local-favorites.user.js#L2871)** · src L1

```js
// Public endpoint for the shared osu! OAuth broker.
```


## `src/api/local-profiles.js`

2 comments · userscript [L2899](./osu-local-favorites.user.js#L2899) - [L2951](./osu-local-favorites.user.js#L2951)

**[L2899](./osu-local-favorites.user.js#L2899)** · src L19

```js
// Always address the local service by its IPv4 loopback address, not the machine hostname.
```

**[L2951](./osu-local-favorites.user.js#L2951)** · src L72

```js
/** Whether the configured Local Profiles server is answering as the expected app. */
```


## `src/api/github-oauth.js`

2 comments · userscript [L3118](./osu-local-favorites.user.js#L3118) - [L3157](./osu-local-favorites.user.js#L3157)

**[L3118](./osu-local-favorites.user.js#L3118)** · src L108

```js
/** Starts Authorization Code + PKCE. The caller must synchronously open a popup in its click handler. */
```

**[L3157](./osu-local-favorites.user.js#L3157)** · src L148

```js
/** Refresh an expiring OAuth token; legacy PAT strings remain supported for existing installs. */
```


## `src/api/gist-backup.js`

1 comments · userscript [L3206](./osu-local-favorites.user.js#L3206) - [L3206](./osu-local-favorites.user.js#L3206)

**[L3206](./osu-local-favorites.user.js#L3206)** · src L8

```js
// ═══ GitHub Gist Backup & shared API keys ═══
```


## `src/api/rate-pool.js`

1 comments · userscript [L3333](./osu-local-favorites.user.js#L3333) - [L3333](./osu-local-favorites.user.js#L3333)

**[L3333](./osu-local-favorites.user.js#L3333)** · src L1

```js
// ═══ Cross-page request gate (leader-elected) ═══
```


## `src/api/osu-api.js`

5 comments · userscript [L3447](./osu-local-favorites.user.js#L3447) - [L3762](./osu-local-favorites.user.js#L3762)

**[L3447](./osu-local-favorites.user.js#L3447)** · src L11

```js
// ═══ osu! API v2 - shared OAuth broker & rate-limited client ═══
```

**[L3494](./osu-local-favorites.user.js#L3494)** · src L59

```js
// Open a blank popup synchronously inside the click handler to satisfy popup
// blockers. The client correlation secret is sent only in a sandboxed fetch
// body; it never appears in a URL, window name, or postMessage payload.
```

**[L3529](./osu-local-favorites.user.js#L3529)** · src L97

```js
// Remove credentials from the old per-user OAuth flow after the shared
// application has been verified and connected successfully.
```

**[L3569](./osu-local-favorites.user.js#L3569)** · src L139

```js
// ── Rate limiting & shared cache ──
```

**[L3762](./osu-local-favorites.user.js#L3762)** · src L333

```js
// Re-read both the token and Gist link after acquiring the cross-tab lock.
```


## `src/data/beatmap-extraction.js`

1 comments · userscript [L3802](./osu-local-favorites.user.js#L3802) - [L3802](./osu-local-favorites.user.js#L3802)

**[L3802](./osu-local-favorites.user.js#L3802)** · src L3

```js
// ═══ Beatmap data extraction ═══
```


## `src/data/favorite-detection.js`

1 comments · userscript [L3988](./osu-local-favorites.user.js#L3988) - [L3988](./osu-local-favorites.user.js#L3988)

**[L3988](./osu-local-favorites.user.js#L3988)** · src L3

```js
// ═══ Favorite button detection ═══
```


## `src/data/enrichment.js`

1 comments · userscript [L4028](./osu-local-favorites.user.js#L4028) - [L4028](./osu-local-favorites.user.js#L4028)

**[L4028](./osu-local-favorites.user.js#L4028)** · src L7

```js
// ═══ Background enrichment ═══
```


## `src/data/reenrichment.js`

1 comments · userscript [L4136](./osu-local-favorites.user.js#L4136) - [L4136](./osu-local-favorites.user.js#L4136)

**[L4136](./osu-local-favorites.user.js#L4136)** · src L6

```js
// ═══ Global re-enrichment (Settings → Library Maintenance) ═══
```


## `src/data/toggle-favorite.js`

2 comments · userscript [L4201](./osu-local-favorites.user.js#L4201) - [L4232](./osu-local-favorites.user.js#L4232)

**[L4201](./osu-local-favorites.user.js#L4201)** · src L9

```js
// ═══ Toggle favorite ═══
```

**[L4232](./osu-local-favorites.user.js#L4232)** · src L41

```js
// The Local Profiles page is an integration surface, not an osu! page. Keep the
// enrichment job persisted here, but let the normal osu! page drain it later.
```


## `src/ui/copy-all-button.js`

2 comments · userscript [L4241](./osu-local-favorites.user.js#L4241) - [L4243](./osu-local-favorites.user.js#L4243)

**[L4241](./osu-local-favorites.user.js#L4241)** · src L8

```js
// ═══ Copy-all button ("Favourite Beatmaps" + "Most Played Beatmaps") ═══
```

**[L4243](./osu-local-favorites.user.js#L4243)** · src L11

```js
// The profile's native per-beatmap favorite controls are already intercepted
// by Local Favorites. Do not add a competing "Favorite all" button here.
```


## `src/ui/floating-heart.js`

1 comments · userscript [L4337](./osu-local-favorites.user.js#L4337) - [L4337](./osu-local-favorites.user.js#L4337)

**[L4337](./osu-local-favorites.user.js#L4337)** · src L10

```js
// ═══ Floating heart, native heart visuals & click interception ═══
```


## `src/ui/settings.js`

13 comments · userscript [L4541](./osu-local-favorites.user.js#L4541) - [L5633](./osu-local-favorites.user.js#L5633)

**[L4541](./osu-local-favorites.user.js#L4541)** · src L26

```js
// ═══ Settings view ═══
```

**[L4754](./osu-local-favorites.user.js#L4754)** · src L240

```js
// ── Custom HSV color picker ──
```

**[L5010](./osu-local-favorites.user.js#L5010)** · src L497

```js
// ── About / version / update check ──
```

**[L5042](./osu-local-favorites.user.js#L5042)** · src L530

```js
// ── osu! API v2 (OAuth) ──
```

**[L5061](./osu-local-favorites.user.js#L5061)** · src L550

```js
// ── GitHub Gist Backup ──
```

**[L5213](./osu-local-favorites.user.js#L5213)** · src L703

```js
// ── Local Profiles integration ──
```

**[L5347](./osu-local-favorites.user.js#L5347)** · src L838

```js
// ── Backup & Restore (Export / Import) ──
```

**[L5439](./osu-local-favorites.user.js#L5439)** · src L931

```js
// ── Download Mirrors ──
```

**[L5463](./osu-local-favorites.user.js#L5463)** · src L956

```js
// ── Music Playback ──
```

**[L5492](./osu-local-favorites.user.js#L5492)** · src L986

```js
// ── Media Cache ──
```

**[L5567](./osu-local-favorites.user.js#L5567)** · src L1062

```js
// ── Appearance ──
```

**[L5600](./osu-local-favorites.user.js#L5600)** · src L1096

```js
// ── Library Maintenance ──
```

**[L5633](./osu-local-favorites.user.js#L5633)** · src L1130

```js
// ── Danger Zone ──
```


## `src/ui/main-panel.js`

4 comments · userscript [L5676](./osu-local-favorites.user.js#L5676) - [L5983](./osu-local-favorites.user.js#L5983)

**[L5676](./osu-local-favorites.user.js#L5676)** · src L24

```js
// ═══ Favorites panel ═══
```

**[L5781](./osu-local-favorites.user.js#L5781)** · src L130

```js
// ── Header ──
```

**[L5867](./osu-local-favorites.user.js#L5867)** · src L217

```js
// ── Toolbar ──
```

**[L5983](./osu-local-favorites.user.js#L5983)** · src L334

```js
// ── Now Playing bar ──
```


## `src/ui/menu-commands.js`

1 comments · userscript [L6691](./osu-local-favorites.user.js#L6691) - [L6691](./osu-local-favorites.user.js#L6691)

**[L6691](./osu-local-favorites.user.js#L6691)** · src L5

```js
// ═══ Menu commands ═══
```


## `src/ui/guest-fallback.js`

1 comments · userscript [L6716](./osu-local-favorites.user.js#L6716) - [L6716](./osu-local-favorites.user.js#L6716)

**[L6716](./osu-local-favorites.user.js#L6716)** · src L6

```js
// ═══ Guest-mode fallback heart button ═══
```


## `src/ui/guest-downloads.js`

1 comments · userscript [L6756](./osu-local-favorites.user.js#L6756) - [L6756](./osu-local-favorites.user.js#L6756)

**[L6756](./osu-local-favorites.user.js#L6756)** · src L4

```js
// ═══ Guest downloads & mirror buttons ═══
```


## `src/core/toast.js`

1 comments · userscript [L6835](./osu-local-favorites.user.js#L6835) - [L6835](./osu-local-favorites.user.js#L6835)

**[L6835](./osu-local-favorites.user.js#L6835)** · src L3

```js
// ═══ Toast helper ═══
```


## `src/data/version-check.js`

1 comments · userscript [L6853](./osu-local-favorites.user.js#L6853) - [L6853](./osu-local-favorites.user.js#L6853)

**[L6853](./osu-local-favorites.user.js#L6853)** · src L3

```js
// ═══ Version check & update helper ═══
```


## `src/ui/update-prompt.js`

1 comments · userscript [L6911](./osu-local-favorites.user.js#L6911) - [L6911](./osu-local-favorites.user.js#L6911)

**[L6911](./osu-local-favorites.user.js#L6911)** · src L5

```js
// ═══ Update prompt & card UI ═══
```


## `src/core/init.js`

9 comments · userscript [L6985](./osu-local-favorites.user.js#L6985) - [L7259](./osu-local-favorites.user.js#L7259)

**[L6985](./osu-local-favorites.user.js#L6985)** · src L33

```js
// ═══ Init ═══
```

**[L7033](./osu-local-favorites.user.js#L7033)** · src L82

```js
// ═══ Cross-tab sync ═══
```

**[L7099](./osu-local-favorites.user.js#L7099)** · src L149

```js
// Visibility: track store changes across tab switches + keep Android MediaSession alive + catch up UI.
```

**[L7174](./osu-local-favorites.user.js#L7174)** · src L225

```js
// Observe the document root so osu!'s body replacement during SPA navigation
// cannot leave the userscript watching a detached body forever.
```

**[L7178](./osu-local-favorites.user.js#L7178)** · src L231

```js
// ═══ Turbolinks / SPA resiliency ═══
```

**[L7213](./osu-local-favorites.user.js#L7213)** · src L267

```js
// osu! can change its hue/theme without a full navigation. Watch only body
// theme attributes (not root style, which applyTheme itself updates).
```

**[L7224](./osu-local-favorites.user.js#L7224)** · src L280

```js
// Combined SPA URL poll (800ms) + change-gated fallback DOM scan (~1.6s)
```

**[L7250](./osu-local-favorites.user.js#L7250)** · src L307

```js
// The userscript also runs on loopback so its actual panel can be opened from Local Profiles.
// Verify the served app before touching the page; other localhost sites are left alone.
```

**[L7259](./osu-local-favorites.user.js#L7259)** · src L318

```js
// Modern reads the same osu-web HSL tokens as Local Profiles. A profile hue is
// previewed by changing --base-hue-override on <html>, without a page reload.
```

