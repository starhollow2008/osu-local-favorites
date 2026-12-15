# Stripped comments

78 comments were removed from [`osu-local-favorites.user.js`](./osu-local-favorites.user.js) by `npm run build` - the built script ships without them.

Each entry links to the **line of the built userscript** the comment was attached to: the
line it documented, or the first code line after it when the comment sat on its own. The
`src L…` number on the right is the comment's line in the module it came from.

Not listed here, because they stay in the built file:

- the `==UserScript==` metadata block (`meta/userscript-header.txt`)
- the generated context table at the top of the file
- the per-module section banners (`// ━━━━━━━━━━ src/… ━━━━━━━━━━`)

## Contents

1. [`src/core/gm-shim.js`](#core-gm-shim-js) - 3 comments, [first](./osu-local-favorites.user.js#L90)
2. [`src/core/interceptor.js`](#core-interceptor-js) - 1 comments, [first](./osu-local-favorites.user.js#L206)
3. [`src/core/errors.js`](#core-errors-js) - 1 comments, [first](./osu-local-favorites.user.js#L350)
4. [`src/data/favorite-schema.js`](#data-favorite-schema-js) - 1 comments, [first](./osu-local-favorites.user.js#L385)
5. [`src/data/storage.js`](#data-storage-js) - 2 comments, [first](./osu-local-favorites.user.js#L467)
6. [`src/data/collections.js`](#data-collections-js) - 1 comments, [first](./osu-local-favorites.user.js#L604)
7. [`src/ui/dom.js`](#ui-dom-js) - 1 comments, [first](./osu-local-favorites.user.js#L719)
8. [`src/ui/theme.js`](#ui-theme-js) - 2 comments, [first](./osu-local-favorites.user.js#L884)
9. [`src/data/mirrors.js`](#data-mirrors-js) - 1 comments, [first](./osu-local-favorites.user.js#L1080)
10. [`src/api/previews.js`](#api-previews-js) - 1 comments, [first](./osu-local-favorites.user.js#L1160)
11. [`src/data/playback-settings.js`](#data-playback-settings-js) - 1 comments, [first](./osu-local-favorites.user.js#L1221)
12. [`src/data/shuffle-navigation.js`](#data-shuffle-navigation-js) - 1 comments, [first](./osu-local-favorites.user.js#L1255)
13. [`src/data/media-cache-db.js`](#data-media-cache-db-js) - 2 comments, [first](./osu-local-favorites.user.js#L1270)
14. [`src/data/session-state.js`](#data-session-state-js) - 1 comments, [first](./osu-local-favorites.user.js#L1812)
15. [`src/ui/media-session.js`](#ui-media-session-js) - 1 comments, [first](./osu-local-favorites.user.js#L1851)
16. [`src/ui/audio-player.js`](#ui-audio-player-js) - 0 comments, [first](./osu-local-favorites.user.js#L1956)
17. [`src/ui/popup-menu.js`](#ui-popup-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2329)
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
28. [`src/data/beatmap-extraction.js`](#data-beatmap-extraction-js) - 1 comments, [first](./osu-local-favorites.user.js#L3804)
29. [`src/data/favorite-detection.js`](#data-favorite-detection-js) - 1 comments, [first](./osu-local-favorites.user.js#L3990)
30. [`src/data/enrichment.js`](#data-enrichment-js) - 1 comments, [first](./osu-local-favorites.user.js#L4030)
31. [`src/data/reenrichment.js`](#data-reenrichment-js) - 1 comments, [first](./osu-local-favorites.user.js#L4138)
32. [`src/data/toggle-favorite.js`](#data-toggle-favorite-js) - 2 comments, [first](./osu-local-favorites.user.js#L4203)
33. [`src/ui/copy-all-button.js`](#ui-copy-all-button-js) - 2 comments, [first](./osu-local-favorites.user.js#L4243)
34. [`src/ui/floating-heart.js`](#ui-floating-heart-js) - 1 comments, [first](./osu-local-favorites.user.js#L4339)
35. [`src/ui/settings.js`](#ui-settings-js) - 13 comments, [first](./osu-local-favorites.user.js#L4542)
36. [`src/ui/main-panel.js`](#ui-main-panel-js) - 4 comments, [first](./osu-local-favorites.user.js#L5658)
37. [`src/ui/menu-commands.js`](#ui-menu-commands-js) - 1 comments, [first](./osu-local-favorites.user.js#L6686)
38. [`src/ui/guest-fallback.js`](#ui-guest-fallback-js) - 1 comments, [first](./osu-local-favorites.user.js#L6711)
39. [`src/ui/guest-downloads.js`](#ui-guest-downloads-js) - 1 comments, [first](./osu-local-favorites.user.js#L6751)
40. [`src/core/toast.js`](#core-toast-js) - 1 comments, [first](./osu-local-favorites.user.js#L6830)
41. [`src/data/version-check.js`](#data-version-check-js) - 1 comments, [first](./osu-local-favorites.user.js#L6848)
42. [`src/ui/update-prompt.js`](#ui-update-prompt-js) - 1 comments, [first](./osu-local-favorites.user.js#L6901)
43. [`src/core/init.js`](#core-init-js) - 9 comments, [first](./osu-local-favorites.user.js#L6975)

---

## `src/core/gm-shim.js`

3 comments · userscript [L90](./osu-local-favorites.user.js#L90) - [L151](./osu-local-favorites.user.js#L151)

**[L90](./osu-local-favorites.user.js#L90)** · src L1

```js
// ═══ GM storage compatibility shim ═══
```

**[L150](./osu-local-favorites.user.js#L150)** · src L62

```js
// Tampermonkey defaults to the page world when @sandbox is omitted or
// unsupported. Require its explicit DOM sandbox instead of guessing.
```

**[L151](./osu-local-favorites.user.js#L151)** · src L65

```js
// Violentmonkey executes granted userscripts in an isolated content world
// by default. Greasemonkey 4 uses a different async GM API/storage model and
// is not supported by this synchronous-storage application.
```


## `src/core/interceptor.js`

1 comments · userscript [L206](./osu-local-favorites.user.js#L206) - [L206](./osu-local-favorites.user.js#L206)

**[L206](./osu-local-favorites.user.js#L206)** · src L1

```js
// ═══ Page-world XHR/fetch interceptor ═══
// Blocks native /favourites write requests and login redirects from unauthenticated favourite clicks.
```


## `src/core/errors.js`

1 comments · userscript [L350](./osu-local-favorites.user.js#L350) - [L350](./osu-local-favorites.user.js#L350)

**[L350](./osu-local-favorites.user.js#L350)** · src L3

```js
// ═══ Error reporting ═══
```


## `src/data/favorite-schema.js`

1 comments · userscript [L385](./osu-local-favorites.user.js#L385) - [L385](./osu-local-favorites.user.js#L385)

**[L385](./osu-local-favorites.user.js#L385)** · src L1

```js
// Canonical favorite record shape shared by extraction and import sanitization.
```


## `src/data/storage.js`

2 comments · userscript [L467](./osu-local-favorites.user.js#L467) - [L534](./osu-local-favorites.user.js#L534)

**[L467](./osu-local-favorites.user.js#L467)** · src L7

```js
// ═══ Storage ═══
```

**[L534](./osu-local-favorites.user.js#L534)** · src L75

```js
// ── Import sanitization & cover pinning ──
```


## `src/data/collections.js`

1 comments · userscript [L604](./osu-local-favorites.user.js#L604) - [L604](./osu-local-favorites.user.js#L604)

**[L604](./osu-local-favorites.user.js#L604)** · src L4

```js
// ═══ Collections (playlists) ═══
```


## `src/ui/dom.js`

1 comments · userscript [L719](./osu-local-favorites.user.js#L719) - [L719](./osu-local-favorites.user.js#L719)

**[L719](./osu-local-favorites.user.js#L719)** · src L1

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

1 comments · userscript [L2329](./osu-local-favorites.user.js#L2329) - [L2329](./osu-local-favorites.user.js#L2329)

**[L2329](./osu-local-favorites.user.js#L2329)** · src L3

```js
// ═══ Shared floating popover shell ═══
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

1 comments · userscript [L3804](./osu-local-favorites.user.js#L3804) - [L3804](./osu-local-favorites.user.js#L3804)

**[L3804](./osu-local-favorites.user.js#L3804)** · src L3

```js
// ═══ Beatmap data extraction ═══
```


## `src/data/favorite-detection.js`

1 comments · userscript [L3990](./osu-local-favorites.user.js#L3990) - [L3990](./osu-local-favorites.user.js#L3990)

**[L3990](./osu-local-favorites.user.js#L3990)** · src L3

```js
// ═══ Favorite button detection ═══
```


## `src/data/enrichment.js`

1 comments · userscript [L4030](./osu-local-favorites.user.js#L4030) - [L4030](./osu-local-favorites.user.js#L4030)

**[L4030](./osu-local-favorites.user.js#L4030)** · src L7

```js
// ═══ Background enrichment ═══
```


## `src/data/reenrichment.js`

1 comments · userscript [L4138](./osu-local-favorites.user.js#L4138) - [L4138](./osu-local-favorites.user.js#L4138)

**[L4138](./osu-local-favorites.user.js#L4138)** · src L6

```js
// ═══ Global re-enrichment (Settings → Library Maintenance) ═══
```


## `src/data/toggle-favorite.js`

2 comments · userscript [L4203](./osu-local-favorites.user.js#L4203) - [L4234](./osu-local-favorites.user.js#L4234)

**[L4203](./osu-local-favorites.user.js#L4203)** · src L9

```js
// ═══ Toggle favorite ═══
```

**[L4234](./osu-local-favorites.user.js#L4234)** · src L41

```js
// The Local Profiles page is an integration surface, not an osu! page. Keep the
// enrichment job persisted here, but let the normal osu! page drain it later.
```


## `src/ui/copy-all-button.js`

2 comments · userscript [L4243](./osu-local-favorites.user.js#L4243) - [L4245](./osu-local-favorites.user.js#L4245)

**[L4243](./osu-local-favorites.user.js#L4243)** · src L8

```js
// ═══ Copy-all button ("Favourite Beatmaps" + "Most Played Beatmaps") ═══
```

**[L4245](./osu-local-favorites.user.js#L4245)** · src L11

```js
// The profile's native per-beatmap favorite controls are already intercepted
// by Local Favorites. Do not add a competing "Favorite all" button here.
```


## `src/ui/floating-heart.js`

1 comments · userscript [L4339](./osu-local-favorites.user.js#L4339) - [L4339](./osu-local-favorites.user.js#L4339)

**[L4339](./osu-local-favorites.user.js#L4339)** · src L10

```js
// ═══ Floating heart, native heart visuals & click interception ═══
```


## `src/ui/settings.js`

13 comments · userscript [L4542](./osu-local-favorites.user.js#L4542) - [L5615](./osu-local-favorites.user.js#L5615)

**[L4542](./osu-local-favorites.user.js#L4542)** · src L25

```js
// ═══ Settings view ═══
```

**[L4730](./osu-local-favorites.user.js#L4730)** · src L214

```js
// ── Custom HSV color picker ──
```

**[L4987](./osu-local-favorites.user.js#L4987)** · src L472

```js
// ── About / version / update check ──
```

**[L5019](./osu-local-favorites.user.js#L5019)** · src L505

```js
// ── osu! API v2 (OAuth) ──
```

**[L5038](./osu-local-favorites.user.js#L5038)** · src L525

```js
// ── GitHub Gist Backup ──
```

**[L5194](./osu-local-favorites.user.js#L5194)** · src L682

```js
// ── Local Profiles integration ──
```

**[L5329](./osu-local-favorites.user.js#L5329)** · src L818

```js
// ── Backup & Restore (Export / Import) ──
```

**[L5421](./osu-local-favorites.user.js#L5421)** · src L911

```js
// ── Download Mirrors ──
```

**[L5445](./osu-local-favorites.user.js#L5445)** · src L936

```js
// ── Music Playback ──
```

**[L5474](./osu-local-favorites.user.js#L5474)** · src L966

```js
// ── Media Cache ──
```

**[L5549](./osu-local-favorites.user.js#L5549)** · src L1042

```js
// ── Appearance ──
```

**[L5582](./osu-local-favorites.user.js#L5582)** · src L1076

```js
// ── Library Maintenance ──
```

**[L5615](./osu-local-favorites.user.js#L5615)** · src L1110

```js
// ── Danger Zone ──
```


## `src/ui/main-panel.js`

4 comments · userscript [L5658](./osu-local-favorites.user.js#L5658) - [L5976](./osu-local-favorites.user.js#L5976)

**[L5658](./osu-local-favorites.user.js#L5658)** · src L26

```js
// ═══ Favorites panel ═══
```

**[L5763](./osu-local-favorites.user.js#L5763)** · src L132

```js
// ── Header ──
```

**[L5849](./osu-local-favorites.user.js#L5849)** · src L219

```js
// ── Toolbar ──
```

**[L5976](./osu-local-favorites.user.js#L5976)** · src L347

```js
// ── Now Playing bar ──
```


## `src/ui/menu-commands.js`

1 comments · userscript [L6686](./osu-local-favorites.user.js#L6686) - [L6686](./osu-local-favorites.user.js#L6686)

**[L6686](./osu-local-favorites.user.js#L6686)** · src L5

```js
// ═══ Menu commands ═══
```


## `src/ui/guest-fallback.js`

1 comments · userscript [L6711](./osu-local-favorites.user.js#L6711) - [L6711](./osu-local-favorites.user.js#L6711)

**[L6711](./osu-local-favorites.user.js#L6711)** · src L6

```js
// ═══ Guest-mode fallback heart button ═══
```


## `src/ui/guest-downloads.js`

1 comments · userscript [L6751](./osu-local-favorites.user.js#L6751) - [L6751](./osu-local-favorites.user.js#L6751)

**[L6751](./osu-local-favorites.user.js#L6751)** · src L4

```js
// ═══ Guest downloads & mirror buttons ═══
```


## `src/core/toast.js`

1 comments · userscript [L6830](./osu-local-favorites.user.js#L6830) - [L6830](./osu-local-favorites.user.js#L6830)

**[L6830](./osu-local-favorites.user.js#L6830)** · src L3

```js
// ═══ Toast helper ═══
```


## `src/data/version-check.js`

1 comments · userscript [L6848](./osu-local-favorites.user.js#L6848) - [L6848](./osu-local-favorites.user.js#L6848)

**[L6848](./osu-local-favorites.user.js#L6848)** · src L3

```js
// ═══ Version check & update helper ═══
```


## `src/ui/update-prompt.js`

1 comments · userscript [L6901](./osu-local-favorites.user.js#L6901) - [L6901](./osu-local-favorites.user.js#L6901)

**[L6901](./osu-local-favorites.user.js#L6901)** · src L5

```js
// ═══ Update prompt & card UI ═══
```


## `src/core/init.js`

9 comments · userscript [L6975](./osu-local-favorites.user.js#L6975) - [L7249](./osu-local-favorites.user.js#L7249)

**[L6975](./osu-local-favorites.user.js#L6975)** · src L33

```js
// ═══ Init ═══
```

**[L7023](./osu-local-favorites.user.js#L7023)** · src L82

```js
// ═══ Cross-tab sync ═══
```

**[L7089](./osu-local-favorites.user.js#L7089)** · src L149

```js
// Visibility: track store changes across tab switches + keep Android MediaSession alive + catch up UI.
```

**[L7164](./osu-local-favorites.user.js#L7164)** · src L225

```js
// Observe the document root so osu!'s body replacement during SPA navigation
// cannot leave the userscript watching a detached body forever.
```

**[L7168](./osu-local-favorites.user.js#L7168)** · src L231

```js
// ═══ Turbolinks / SPA resiliency ═══
```

**[L7203](./osu-local-favorites.user.js#L7203)** · src L267

```js
// osu! can change its hue/theme without a full navigation. Watch only body
// theme attributes (not root style, which applyTheme itself updates).
```

**[L7214](./osu-local-favorites.user.js#L7214)** · src L280

```js
// Combined SPA URL poll (800ms) + change-gated fallback DOM scan (~1.6s)
```

**[L7240](./osu-local-favorites.user.js#L7240)** · src L307

```js
// The userscript also runs on loopback so its actual panel can be opened from Local Profiles.
// Verify the served app before touching the page; other localhost sites are left alone.
```

**[L7249](./osu-local-favorites.user.js#L7249)** · src L318

```js
// Modern reads the same osu-web HSL tokens as Local Profiles. A profile hue is
// previewed by changing --base-hue-override on <html>, without a page reload.
```

