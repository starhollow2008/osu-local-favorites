# Stripped comments

59 comments were removed from [`osu-local-favorites.user.js`](./osu-local-favorites.user.js) by `npm run build` - the built script ships without them.

Each entry links to the **line of the built userscript** the comment was attached to: the
line it documented, or the first code line after it when the comment sat on its own. The
`src L…` number on the right is the comment's line in the module it came from.

Not listed here, because they stay in the built file:

- the `==UserScript==` metadata block (`meta/userscript-header.txt`)
- the generated context table at the top of the file
- the per-module section banners (`// ━━━━━━━━━━ src/… ━━━━━━━━━━`)

## Contents

1. [`src/core/gm-shim.js`](#core-gm-shim-js) - 1 comments, [first](./osu-local-favorites.user.js#L78)
2. [`src/core/interceptor.js`](#core-interceptor-js) - 1 comments, [first](./osu-local-favorites.user.js#L156)
3. [`src/core/errors.js`](#core-errors-js) - 1 comments, [first](./osu-local-favorites.user.js#L301)
4. [`src/data/favorite-schema.js`](#data-favorite-schema-js) - 1 comments, [first](./osu-local-favorites.user.js#L336)
5. [`src/data/storage.js`](#data-storage-js) - 2 comments, [first](./osu-local-favorites.user.js#L418)
6. [`src/data/collections.js`](#data-collections-js) - 1 comments, [first](./osu-local-favorites.user.js#L555)
7. [`src/ui/dom.js`](#ui-dom-js) - 1 comments, [first](./osu-local-favorites.user.js#L670)
8. [`src/ui/theme.js`](#ui-theme-js) - 1 comments, [first](./osu-local-favorites.user.js#L805)
9. [`src/data/mirrors.js`](#data-mirrors-js) - 1 comments, [first](./osu-local-favorites.user.js#L918)
10. [`src/api/previews.js`](#api-previews-js) - 1 comments, [first](./osu-local-favorites.user.js#L998)
11. [`src/data/playback-settings.js`](#data-playback-settings-js) - 1 comments, [first](./osu-local-favorites.user.js#L1059)
12. [`src/data/media-cache-db.js`](#data-media-cache-db-js) - 2 comments, [first](./osu-local-favorites.user.js#L1073)
13. [`src/data/session-state.js`](#data-session-state-js) - 1 comments, [first](./osu-local-favorites.user.js#L1615)
14. [`src/ui/media-session.js`](#ui-media-session-js) - 1 comments, [first](./osu-local-favorites.user.js#L1654)
15. [`src/ui/audio-player.js`](#ui-audio-player-js) - 0 comments, [first](./osu-local-favorites.user.js#L1759)
16. [`src/ui/popup-menu.js`](#ui-popup-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2131)
17. [`src/ui/download-menu.js`](#ui-download-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2168)
18. [`src/ui/filters.js`](#ui-filters-js) - 1 comments, [first](./osu-local-favorites.user.js#L2223)
19. [`src/ui/filter-menu.js`](#ui-filter-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2378)
20. [`src/ui/collections-menu.js`](#ui-collections-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2537)
21. [`src/api/gist-backup.js`](#api-gist-backup-js) - 1 comments, [first](./osu-local-favorites.user.js#L2673)
22. [`src/api/rate-pool.js`](#api-rate-pool-js) - 1 comments, [first](./osu-local-favorites.user.js#L2799)
23. [`src/api/osu-api.js`](#api-osu-api-js) - 2 comments, [first](./osu-local-favorites.user.js#L2913)
24. [`src/data/beatmap-extraction.js`](#data-beatmap-extraction-js) - 1 comments, [first](./osu-local-favorites.user.js#L3302)
25. [`src/data/favorite-detection.js`](#data-favorite-detection-js) - 1 comments, [first](./osu-local-favorites.user.js#L3488)
26. [`src/data/enrichment.js`](#data-enrichment-js) - 1 comments, [first](./osu-local-favorites.user.js#L3528)
27. [`src/data/reenrichment.js`](#data-reenrichment-js) - 1 comments, [first](./osu-local-favorites.user.js#L3636)
28. [`src/data/toggle-favorite.js`](#data-toggle-favorite-js) - 1 comments, [first](./osu-local-favorites.user.js#L3701)
29. [`src/ui/copy-all-button.js`](#ui-copy-all-button-js) - 1 comments, [first](./osu-local-favorites.user.js#L3737)
30. [`src/ui/floating-heart.js`](#ui-floating-heart-js) - 1 comments, [first](./osu-local-favorites.user.js#L3839)
31. [`src/ui/settings.js`](#ui-settings-js) - 12 comments, [first](./osu-local-favorites.user.js#L4041)
32. [`src/ui/main-panel.js`](#ui-main-panel-js) - 4 comments, [first](./osu-local-favorites.user.js#L4954)
33. [`src/ui/menu-commands.js`](#ui-menu-commands-js) - 1 comments, [first](./osu-local-favorites.user.js#L5978)
34. [`src/ui/guest-fallback.js`](#ui-guest-fallback-js) - 1 comments, [first](./osu-local-favorites.user.js#L6003)
35. [`src/ui/guest-downloads.js`](#ui-guest-downloads-js) - 1 comments, [first](./osu-local-favorites.user.js#L6043)
36. [`src/core/toast.js`](#core-toast-js) - 1 comments, [first](./osu-local-favorites.user.js#L6122)
37. [`src/data/version-check.js`](#data-version-check-js) - 1 comments, [first](./osu-local-favorites.user.js#L6140)
38. [`src/ui/update-prompt.js`](#ui-update-prompt-js) - 1 comments, [first](./osu-local-favorites.user.js#L6193)
39. [`src/core/init.js`](#core-init-js) - 5 comments, [first](./osu-local-favorites.user.js#L6267)

---

## `src/core/gm-shim.js`

1 comments · userscript [L78](./osu-local-favorites.user.js#L78) - [L78](./osu-local-favorites.user.js#L78)

**[L78](./osu-local-favorites.user.js#L78)** · src L1

```js
// ═══ GM storage compatibility shim ═══
```


## `src/core/interceptor.js`

1 comments · userscript [L156](./osu-local-favorites.user.js#L156) - [L156](./osu-local-favorites.user.js#L156)

**[L156](./osu-local-favorites.user.js#L156)** · src L1

```js
// ═══ Page-world XHR/fetch interceptor ═══
// Blocks native /favourites write requests and login redirects from unauthenticated favourite clicks.
```


## `src/core/errors.js`

1 comments · userscript [L301](./osu-local-favorites.user.js#L301) - [L301](./osu-local-favorites.user.js#L301)

**[L301](./osu-local-favorites.user.js#L301)** · src L3

```js
// ═══ Error reporting ═══
```


## `src/data/favorite-schema.js`

1 comments · userscript [L336](./osu-local-favorites.user.js#L336) - [L336](./osu-local-favorites.user.js#L336)

**[L336](./osu-local-favorites.user.js#L336)** · src L1

```js
// Canonical favorite record shape shared by extraction and import sanitization.
```


## `src/data/storage.js`

2 comments · userscript [L418](./osu-local-favorites.user.js#L418) - [L485](./osu-local-favorites.user.js#L485)

**[L418](./osu-local-favorites.user.js#L418)** · src L7

```js
// ═══ Storage ═══
```

**[L485](./osu-local-favorites.user.js#L485)** · src L75

```js
// ── Import sanitization & cover pinning ──
```


## `src/data/collections.js`

1 comments · userscript [L555](./osu-local-favorites.user.js#L555) - [L555](./osu-local-favorites.user.js#L555)

**[L555](./osu-local-favorites.user.js#L555)** · src L4

```js
// ═══ Collections (playlists) ═══
```


## `src/ui/dom.js`

1 comments · userscript [L670](./osu-local-favorites.user.js#L670) - [L670](./osu-local-favorites.user.js#L670)

**[L670](./osu-local-favorites.user.js#L670)** · src L1

```js
// ═══ Shared UI DOM & CSS helpers ═══
```


## `src/ui/theme.js`

1 comments · userscript [L805](./osu-local-favorites.user.js#L805) - [L805](./osu-local-favorites.user.js#L805)

**[L805](./osu-local-favorites.user.js#L805)** · src L3

```js
// ═══ Theme & SVG icons ═══
```


## `src/data/mirrors.js`

1 comments · userscript [L918](./osu-local-favorites.user.js#L918) - [L918](./osu-local-favorites.user.js#L918)

**[L918](./osu-local-favorites.user.js#L918)** · src L3

```js
// ═══ Download Mirrors ═══
```


## `src/api/previews.js`

1 comments · userscript [L998](./osu-local-favorites.user.js#L998) - [L998](./osu-local-favorites.user.js#L998)

**[L998](./osu-local-favorites.user.js#L998)** · src L5

```js
// ═══ Full-length previews (Hinamizawa music mirror) ═══
```


## `src/data/playback-settings.js`

1 comments · userscript [L1059](./osu-local-favorites.user.js#L1059) - [L1059](./osu-local-favorites.user.js#L1059)

**[L1059](./osu-local-favorites.user.js#L1059)** · src L3

```js
// ═══ Music Playback settings ═══
```


## `src/data/media-cache-db.js`

2 comments · userscript [L1073](./osu-local-favorites.user.js#L1073) - [L1471](./osu-local-favorites.user.js#L1471)

**[L1073](./osu-local-favorites.user.js#L1073)** · src L3

```js
// ═══ Media Cache (covers + audio previews in IndexedDB) ═══
```

**[L1471](./osu-local-favorites.user.js#L1471)** · src L402

```js
// ── Progressive streaming cache writes ──
```


## `src/data/session-state.js`

1 comments · userscript [L1615](./osu-local-favorites.user.js#L1615) - [L1615](./osu-local-favorites.user.js#L1615)

**[L1615](./osu-local-favorites.user.js#L1615)** · src L3

```js
// ═══ Session state across osu.ppy.sh navigations ═══
```


## `src/ui/media-session.js`

1 comments · userscript [L1654](./osu-local-favorites.user.js#L1654) - [L1654](./osu-local-favorites.user.js#L1654)

**[L1654](./osu-local-favorites.user.js#L1654)** · src L4

```js
// ═══ Media Session (OS media controls) ═══
```


## `src/ui/audio-player.js`

*No comments.*

## `src/ui/popup-menu.js`

1 comments · userscript [L2131](./osu-local-favorites.user.js#L2131) - [L2131](./osu-local-favorites.user.js#L2131)

**[L2131](./osu-local-favorites.user.js#L2131)** · src L3

```js
// ═══ Shared floating popover shell ═══
```


## `src/ui/download-menu.js`

1 comments · userscript [L2168](./osu-local-favorites.user.js#L2168) - [L2168](./osu-local-favorites.user.js#L2168)

**[L2168](./osu-local-favorites.user.js#L2168)** · src L6

```js
// ═══ Download options & popover menu ═══
```


## `src/ui/filters.js`

1 comments · userscript [L2223](./osu-local-favorites.user.js#L2223) - [L2223](./osu-local-favorites.user.js#L2223)

**[L2223](./osu-local-favorites.user.js#L2223)** · src L3

```js
// ═══ Toolbar filter categories & genre/tag extraction ═══
```


## `src/ui/filter-menu.js`

1 comments · userscript [L2378](./osu-local-favorites.user.js#L2378) - [L2378](./osu-local-favorites.user.js#L2378)

**[L2378](./osu-local-favorites.user.js#L2378)** · src L4

```js
// ═══ Generic filter & sort popover ═══
```


## `src/ui/collections-menu.js`

1 comments · userscript [L2537](./osu-local-favorites.user.js#L2537) - [L2537](./osu-local-favorites.user.js#L2537)

**[L2537](./osu-local-favorites.user.js#L2537)** · src L5

```js
// ═══ Collection popovers ═══
```


## `src/api/gist-backup.js`

1 comments · userscript [L2673](./osu-local-favorites.user.js#L2673) - [L2673](./osu-local-favorites.user.js#L2673)

**[L2673](./osu-local-favorites.user.js#L2673)** · src L5

```js
// ═══ GitHub Gist Backup & shared API keys ═══
```


## `src/api/rate-pool.js`

1 comments · userscript [L2799](./osu-local-favorites.user.js#L2799) - [L2799](./osu-local-favorites.user.js#L2799)

**[L2799](./osu-local-favorites.user.js#L2799)** · src L1

```js
// ═══ Cross-page request gate (leader-elected) ═══
```


## `src/api/osu-api.js`

2 comments · userscript [L2913](./osu-local-favorites.user.js#L2913) - [L3036](./osu-local-favorites.user.js#L3036)

**[L2913](./osu-local-favorites.user.js#L2913)** · src L9

```js
// ═══ osu! API v2 - OAuth2 authorization-code flow & rate-limited client ═══
```

**[L3036](./osu-local-favorites.user.js#L3036)** · src L133

```js
// ── Rate limiting & shared cache ──
```


## `src/data/beatmap-extraction.js`

1 comments · userscript [L3302](./osu-local-favorites.user.js#L3302) - [L3302](./osu-local-favorites.user.js#L3302)

**[L3302](./osu-local-favorites.user.js#L3302)** · src L3

```js
// ═══ Beatmap data extraction ═══
```


## `src/data/favorite-detection.js`

1 comments · userscript [L3488](./osu-local-favorites.user.js#L3488) - [L3488](./osu-local-favorites.user.js#L3488)

**[L3488](./osu-local-favorites.user.js#L3488)** · src L3

```js
// ═══ Favorite button detection ═══
```


## `src/data/enrichment.js`

1 comments · userscript [L3528](./osu-local-favorites.user.js#L3528) - [L3528](./osu-local-favorites.user.js#L3528)

**[L3528](./osu-local-favorites.user.js#L3528)** · src L7

```js
// ═══ Background enrichment ═══
```


## `src/data/reenrichment.js`

1 comments · userscript [L3636](./osu-local-favorites.user.js#L3636) - [L3636](./osu-local-favorites.user.js#L3636)

**[L3636](./osu-local-favorites.user.js#L3636)** · src L6

```js
// ═══ Global re-enrichment (Settings → Library Maintenance) ═══
```


## `src/data/toggle-favorite.js`

1 comments · userscript [L3701](./osu-local-favorites.user.js#L3701) - [L3701](./osu-local-favorites.user.js#L3701)

**[L3701](./osu-local-favorites.user.js#L3701)** · src L8

```js
// ═══ Toggle favorite ═══
```


## `src/ui/copy-all-button.js`

1 comments · userscript [L3737](./osu-local-favorites.user.js#L3737) - [L3737](./osu-local-favorites.user.js#L3737)

**[L3737](./osu-local-favorites.user.js#L3737)** · src L8

```js
// ═══ Copy-all button ("Favourite Beatmaps" + "Most Played Beatmaps") ═══
```


## `src/ui/floating-heart.js`

1 comments · userscript [L3839](./osu-local-favorites.user.js#L3839) - [L3839](./osu-local-favorites.user.js#L3839)

**[L3839](./osu-local-favorites.user.js#L3839)** · src L10

```js
// ═══ Floating heart, native heart visuals & click interception ═══
```


## `src/ui/settings.js`

12 comments · userscript [L4041](./osu-local-favorites.user.js#L4041) - [L4918](./osu-local-favorites.user.js#L4918)

**[L4041](./osu-local-favorites.user.js#L4041)** · src L23

```js
// ═══ Settings view ═══
```

**[L4229](./osu-local-favorites.user.js#L4229)** · src L212

```js
// ── Custom HSV color picker ──
```

**[L4450](./osu-local-favorites.user.js#L4450)** · src L434

```js
// ── osu! API v2 (OAuth) ──
```

**[L4482](./osu-local-favorites.user.js#L4482)** · src L467

```js
// ── About / version / update check ──
```

**[L4514](./osu-local-favorites.user.js#L4514)** · src L500

```js
// ── GitHub Gist Backup ──
```

**[L4632](./osu-local-favorites.user.js#L4632)** · src L619

```js
// ── Backup & Restore (Export / Import) ──
```

**[L4724](./osu-local-favorites.user.js#L4724)** · src L712

```js
// ── Download Mirrors ──
```

**[L4748](./osu-local-favorites.user.js#L4748)** · src L737

```js
// ── Music Playback ──
```

**[L4777](./osu-local-favorites.user.js#L4777)** · src L767

```js
// ── Media Cache ──
```

**[L4852](./osu-local-favorites.user.js#L4852)** · src L843

```js
// ── Appearance ──
```

**[L4885](./osu-local-favorites.user.js#L4885)** · src L877

```js
// ── Library Maintenance ──
```

**[L4918](./osu-local-favorites.user.js#L4918)** · src L911

```js
// ── Danger Zone ──
```


## `src/ui/main-panel.js`

4 comments · userscript [L4954](./osu-local-favorites.user.js#L4954) - [L5265](./osu-local-favorites.user.js#L5265)

**[L4954](./osu-local-favorites.user.js#L4954)** · src L24

```js
// ═══ Favorites panel ═══
```

**[L5054](./osu-local-favorites.user.js#L5054)** · src L125

```js
// ── Header ──
```

**[L5140](./osu-local-favorites.user.js#L5140)** · src L212

```js
// ── Toolbar ──
```

**[L5265](./osu-local-favorites.user.js#L5265)** · src L338

```js
// ── Now Playing bar ──
```


## `src/ui/menu-commands.js`

1 comments · userscript [L5978](./osu-local-favorites.user.js#L5978) - [L5978](./osu-local-favorites.user.js#L5978)

**[L5978](./osu-local-favorites.user.js#L5978)** · src L5

```js
// ═══ Menu commands ═══
```


## `src/ui/guest-fallback.js`

1 comments · userscript [L6003](./osu-local-favorites.user.js#L6003) - [L6003](./osu-local-favorites.user.js#L6003)

**[L6003](./osu-local-favorites.user.js#L6003)** · src L6

```js
// ═══ Guest-mode fallback heart button ═══
```


## `src/ui/guest-downloads.js`

1 comments · userscript [L6043](./osu-local-favorites.user.js#L6043) - [L6043](./osu-local-favorites.user.js#L6043)

**[L6043](./osu-local-favorites.user.js#L6043)** · src L4

```js
// ═══ Guest downloads & mirror buttons ═══
```


## `src/core/toast.js`

1 comments · userscript [L6122](./osu-local-favorites.user.js#L6122) - [L6122](./osu-local-favorites.user.js#L6122)

**[L6122](./osu-local-favorites.user.js#L6122)** · src L3

```js
// ═══ Toast helper ═══
```


## `src/data/version-check.js`

1 comments · userscript [L6140](./osu-local-favorites.user.js#L6140) - [L6140](./osu-local-favorites.user.js#L6140)

**[L6140](./osu-local-favorites.user.js#L6140)** · src L3

```js
// ═══ Version check & update helper ═══
```


## `src/ui/update-prompt.js`

1 comments · userscript [L6193](./osu-local-favorites.user.js#L6193) - [L6193](./osu-local-favorites.user.js#L6193)

**[L6193](./osu-local-favorites.user.js#L6193)** · src L5

```js
// ═══ Update prompt & card UI ═══
```


## `src/core/init.js`

5 comments · userscript [L6267](./osu-local-favorites.user.js#L6267) - [L6479](./osu-local-favorites.user.js#L6479)

**[L6267](./osu-local-favorites.user.js#L6267)** · src L32

```js
// ═══ Init ═══
```

**[L6313](./osu-local-favorites.user.js#L6313)** · src L79

```js
// ═══ Cross-tab sync ═══
```

**[L6379](./osu-local-favorites.user.js#L6379)** · src L146

```js
// Visibility: track store changes across tab switches + keep Android MediaSession alive + catch up UI.
```

**[L6446](./osu-local-favorites.user.js#L6446)** · src L214

```js
// ═══ Turbolinks / SPA resiliency ═══
```

**[L6479](./osu-local-favorites.user.js#L6479)** · src L248

```js
// Combined SPA URL poll (800ms) + change-gated fallback DOM scan (~1.6s)
```

