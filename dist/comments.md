# Stripped comments

60 comments were removed from [`osu-local-favorites.user.js`](./osu-local-favorites.user.js) by `npm run build` - the built script ships without them.

Each entry links to the **line of the built userscript** the comment was attached to: the
line it documented, or the first code line after it when the comment sat on its own. The
`src L…` number on the right is the comment's line in the module it came from.

Not listed here, because they stay in the built file:

- the `==UserScript==` metadata block (`meta/userscript-header.txt`)
- the generated context table at the top of the file
- the per-module section banners (`// ━━━━━━━━━━ src/… ━━━━━━━━━━`)

## Contents

1. [`src/core/gm-shim.js`](#core-gm-shim-js) - 1 comments, [first](./osu-local-favorites.user.js#L79)
2. [`src/core/interceptor.js`](#core-interceptor-js) - 1 comments, [first](./osu-local-favorites.user.js#L157)
3. [`src/core/errors.js`](#core-errors-js) - 1 comments, [first](./osu-local-favorites.user.js#L302)
4. [`src/data/favorite-schema.js`](#data-favorite-schema-js) - 1 comments, [first](./osu-local-favorites.user.js#L337)
5. [`src/data/storage.js`](#data-storage-js) - 2 comments, [first](./osu-local-favorites.user.js#L419)
6. [`src/data/collections.js`](#data-collections-js) - 1 comments, [first](./osu-local-favorites.user.js#L556)
7. [`src/ui/dom.js`](#ui-dom-js) - 1 comments, [first](./osu-local-favorites.user.js#L671)
8. [`src/ui/theme.js`](#ui-theme-js) - 1 comments, [first](./osu-local-favorites.user.js#L836)
9. [`src/data/mirrors.js`](#data-mirrors-js) - 1 comments, [first](./osu-local-favorites.user.js#L949)
10. [`src/api/previews.js`](#api-previews-js) - 1 comments, [first](./osu-local-favorites.user.js#L1029)
11. [`src/data/playback-settings.js`](#data-playback-settings-js) - 1 comments, [first](./osu-local-favorites.user.js#L1090)
12. [`src/data/shuffle-navigation.js`](#data-shuffle-navigation-js) - 1 comments, [first](./osu-local-favorites.user.js#L1124)
13. [`src/data/media-cache-db.js`](#data-media-cache-db-js) - 2 comments, [first](./osu-local-favorites.user.js#L1139)
14. [`src/data/session-state.js`](#data-session-state-js) - 1 comments, [first](./osu-local-favorites.user.js#L1681)
15. [`src/ui/media-session.js`](#ui-media-session-js) - 1 comments, [first](./osu-local-favorites.user.js#L1720)
16. [`src/ui/audio-player.js`](#ui-audio-player-js) - 0 comments, [first](./osu-local-favorites.user.js#L1825)
17. [`src/ui/popup-menu.js`](#ui-popup-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2198)
18. [`src/ui/download-menu.js`](#ui-download-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2235)
19. [`src/ui/filters.js`](#ui-filters-js) - 1 comments, [first](./osu-local-favorites.user.js#L2290)
20. [`src/ui/filter-menu.js`](#ui-filter-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2445)
21. [`src/ui/collections-menu.js`](#ui-collections-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2604)
22. [`src/api/gist-backup.js`](#api-gist-backup-js) - 1 comments, [first](./osu-local-favorites.user.js#L2740)
23. [`src/api/rate-pool.js`](#api-rate-pool-js) - 1 comments, [first](./osu-local-favorites.user.js#L2866)
24. [`src/api/osu-api.js`](#api-osu-api-js) - 2 comments, [first](./osu-local-favorites.user.js#L2980)
25. [`src/data/beatmap-extraction.js`](#data-beatmap-extraction-js) - 1 comments, [first](./osu-local-favorites.user.js#L3369)
26. [`src/data/favorite-detection.js`](#data-favorite-detection-js) - 1 comments, [first](./osu-local-favorites.user.js#L3555)
27. [`src/data/enrichment.js`](#data-enrichment-js) - 1 comments, [first](./osu-local-favorites.user.js#L3595)
28. [`src/data/reenrichment.js`](#data-reenrichment-js) - 1 comments, [first](./osu-local-favorites.user.js#L3703)
29. [`src/data/toggle-favorite.js`](#data-toggle-favorite-js) - 1 comments, [first](./osu-local-favorites.user.js#L3768)
30. [`src/ui/copy-all-button.js`](#ui-copy-all-button-js) - 1 comments, [first](./osu-local-favorites.user.js#L3804)
31. [`src/ui/floating-heart.js`](#ui-floating-heart-js) - 1 comments, [first](./osu-local-favorites.user.js#L3906)
32. [`src/ui/settings.js`](#ui-settings-js) - 12 comments, [first](./osu-local-favorites.user.js#L4108)
33. [`src/ui/main-panel.js`](#ui-main-panel-js) - 4 comments, [first](./osu-local-favorites.user.js#L5021)
34. [`src/ui/menu-commands.js`](#ui-menu-commands-js) - 1 comments, [first](./osu-local-favorites.user.js#L6046)
35. [`src/ui/guest-fallback.js`](#ui-guest-fallback-js) - 1 comments, [first](./osu-local-favorites.user.js#L6071)
36. [`src/ui/guest-downloads.js`](#ui-guest-downloads-js) - 1 comments, [first](./osu-local-favorites.user.js#L6111)
37. [`src/core/toast.js`](#core-toast-js) - 1 comments, [first](./osu-local-favorites.user.js#L6190)
38. [`src/data/version-check.js`](#data-version-check-js) - 1 comments, [first](./osu-local-favorites.user.js#L6208)
39. [`src/ui/update-prompt.js`](#ui-update-prompt-js) - 1 comments, [first](./osu-local-favorites.user.js#L6261)
40. [`src/core/init.js`](#core-init-js) - 5 comments, [first](./osu-local-favorites.user.js#L6335)

---

## `src/core/gm-shim.js`

1 comments · userscript [L79](./osu-local-favorites.user.js#L79) - [L79](./osu-local-favorites.user.js#L79)

**[L79](./osu-local-favorites.user.js#L79)** · src L1

```js
// ═══ GM storage compatibility shim ═══
```


## `src/core/interceptor.js`

1 comments · userscript [L157](./osu-local-favorites.user.js#L157) - [L157](./osu-local-favorites.user.js#L157)

**[L157](./osu-local-favorites.user.js#L157)** · src L1

```js
// ═══ Page-world XHR/fetch interceptor ═══
// Blocks native /favourites write requests and login redirects from unauthenticated favourite clicks.
```


## `src/core/errors.js`

1 comments · userscript [L302](./osu-local-favorites.user.js#L302) - [L302](./osu-local-favorites.user.js#L302)

**[L302](./osu-local-favorites.user.js#L302)** · src L3

```js
// ═══ Error reporting ═══
```


## `src/data/favorite-schema.js`

1 comments · userscript [L337](./osu-local-favorites.user.js#L337) - [L337](./osu-local-favorites.user.js#L337)

**[L337](./osu-local-favorites.user.js#L337)** · src L1

```js
// Canonical favorite record shape shared by extraction and import sanitization.
```


## `src/data/storage.js`

2 comments · userscript [L419](./osu-local-favorites.user.js#L419) - [L486](./osu-local-favorites.user.js#L486)

**[L419](./osu-local-favorites.user.js#L419)** · src L7

```js
// ═══ Storage ═══
```

**[L486](./osu-local-favorites.user.js#L486)** · src L75

```js
// ── Import sanitization & cover pinning ──
```


## `src/data/collections.js`

1 comments · userscript [L556](./osu-local-favorites.user.js#L556) - [L556](./osu-local-favorites.user.js#L556)

**[L556](./osu-local-favorites.user.js#L556)** · src L4

```js
// ═══ Collections (playlists) ═══
```


## `src/ui/dom.js`

1 comments · userscript [L671](./osu-local-favorites.user.js#L671) - [L671](./osu-local-favorites.user.js#L671)

**[L671](./osu-local-favorites.user.js#L671)** · src L1

```js
// ═══ Shared UI DOM & CSS helpers ═══
```


## `src/ui/theme.js`

1 comments · userscript [L836](./osu-local-favorites.user.js#L836) - [L836](./osu-local-favorites.user.js#L836)

**[L836](./osu-local-favorites.user.js#L836)** · src L3

```js
// ═══ Theme & SVG icons ═══
```


## `src/data/mirrors.js`

1 comments · userscript [L949](./osu-local-favorites.user.js#L949) - [L949](./osu-local-favorites.user.js#L949)

**[L949](./osu-local-favorites.user.js#L949)** · src L3

```js
// ═══ Download Mirrors ═══
```


## `src/api/previews.js`

1 comments · userscript [L1029](./osu-local-favorites.user.js#L1029) - [L1029](./osu-local-favorites.user.js#L1029)

**[L1029](./osu-local-favorites.user.js#L1029)** · src L5

```js
// ═══ Full-length previews (Hinamizawa music mirror) ═══
```


## `src/data/playback-settings.js`

1 comments · userscript [L1090](./osu-local-favorites.user.js#L1090) - [L1090](./osu-local-favorites.user.js#L1090)

**[L1090](./osu-local-favorites.user.js#L1090)** · src L3

```js
// ═══ Music Playback settings ═══
```


## `src/data/shuffle-navigation.js`

1 comments · userscript [L1124](./osu-local-favorites.user.js#L1124) - [L1124](./osu-local-favorites.user.js#L1124)

**[L1124](./osu-local-favorites.user.js#L1124)** · src L21

```js
// With no recorded shuffle predecessor, Previous remains predictable
// instead of unexpectedly choosing another random track.
```


## `src/data/media-cache-db.js`

2 comments · userscript [L1139](./osu-local-favorites.user.js#L1139) - [L1537](./osu-local-favorites.user.js#L1537)

**[L1139](./osu-local-favorites.user.js#L1139)** · src L3

```js
// ═══ Media Cache (covers + audio previews in IndexedDB) ═══
```

**[L1537](./osu-local-favorites.user.js#L1537)** · src L402

```js
// ── Progressive streaming cache writes ──
```


## `src/data/session-state.js`

1 comments · userscript [L1681](./osu-local-favorites.user.js#L1681) - [L1681](./osu-local-favorites.user.js#L1681)

**[L1681](./osu-local-favorites.user.js#L1681)** · src L3

```js
// ═══ Session state across osu.ppy.sh navigations ═══
```


## `src/ui/media-session.js`

1 comments · userscript [L1720](./osu-local-favorites.user.js#L1720) - [L1720](./osu-local-favorites.user.js#L1720)

**[L1720](./osu-local-favorites.user.js#L1720)** · src L4

```js
// ═══ Media Session (OS media controls) ═══
```


## `src/ui/audio-player.js`

*No comments.*

## `src/ui/popup-menu.js`

1 comments · userscript [L2198](./osu-local-favorites.user.js#L2198) - [L2198](./osu-local-favorites.user.js#L2198)

**[L2198](./osu-local-favorites.user.js#L2198)** · src L3

```js
// ═══ Shared floating popover shell ═══
```


## `src/ui/download-menu.js`

1 comments · userscript [L2235](./osu-local-favorites.user.js#L2235) - [L2235](./osu-local-favorites.user.js#L2235)

**[L2235](./osu-local-favorites.user.js#L2235)** · src L6

```js
// ═══ Download options & popover menu ═══
```


## `src/ui/filters.js`

1 comments · userscript [L2290](./osu-local-favorites.user.js#L2290) - [L2290](./osu-local-favorites.user.js#L2290)

**[L2290](./osu-local-favorites.user.js#L2290)** · src L3

```js
// ═══ Toolbar filter categories & genre/tag extraction ═══
```


## `src/ui/filter-menu.js`

1 comments · userscript [L2445](./osu-local-favorites.user.js#L2445) - [L2445](./osu-local-favorites.user.js#L2445)

**[L2445](./osu-local-favorites.user.js#L2445)** · src L4

```js
// ═══ Generic filter & sort popover ═══
```


## `src/ui/collections-menu.js`

1 comments · userscript [L2604](./osu-local-favorites.user.js#L2604) - [L2604](./osu-local-favorites.user.js#L2604)

**[L2604](./osu-local-favorites.user.js#L2604)** · src L5

```js
// ═══ Collection popovers ═══
```


## `src/api/gist-backup.js`

1 comments · userscript [L2740](./osu-local-favorites.user.js#L2740) - [L2740](./osu-local-favorites.user.js#L2740)

**[L2740](./osu-local-favorites.user.js#L2740)** · src L5

```js
// ═══ GitHub Gist Backup & shared API keys ═══
```


## `src/api/rate-pool.js`

1 comments · userscript [L2866](./osu-local-favorites.user.js#L2866) - [L2866](./osu-local-favorites.user.js#L2866)

**[L2866](./osu-local-favorites.user.js#L2866)** · src L1

```js
// ═══ Cross-page request gate (leader-elected) ═══
```


## `src/api/osu-api.js`

2 comments · userscript [L2980](./osu-local-favorites.user.js#L2980) - [L3103](./osu-local-favorites.user.js#L3103)

**[L2980](./osu-local-favorites.user.js#L2980)** · src L9

```js
// ═══ osu! API v2 - OAuth2 authorization-code flow & rate-limited client ═══
```

**[L3103](./osu-local-favorites.user.js#L3103)** · src L133

```js
// ── Rate limiting & shared cache ──
```


## `src/data/beatmap-extraction.js`

1 comments · userscript [L3369](./osu-local-favorites.user.js#L3369) - [L3369](./osu-local-favorites.user.js#L3369)

**[L3369](./osu-local-favorites.user.js#L3369)** · src L3

```js
// ═══ Beatmap data extraction ═══
```


## `src/data/favorite-detection.js`

1 comments · userscript [L3555](./osu-local-favorites.user.js#L3555) - [L3555](./osu-local-favorites.user.js#L3555)

**[L3555](./osu-local-favorites.user.js#L3555)** · src L3

```js
// ═══ Favorite button detection ═══
```


## `src/data/enrichment.js`

1 comments · userscript [L3595](./osu-local-favorites.user.js#L3595) - [L3595](./osu-local-favorites.user.js#L3595)

**[L3595](./osu-local-favorites.user.js#L3595)** · src L7

```js
// ═══ Background enrichment ═══
```


## `src/data/reenrichment.js`

1 comments · userscript [L3703](./osu-local-favorites.user.js#L3703) - [L3703](./osu-local-favorites.user.js#L3703)

**[L3703](./osu-local-favorites.user.js#L3703)** · src L6

```js
// ═══ Global re-enrichment (Settings → Library Maintenance) ═══
```


## `src/data/toggle-favorite.js`

1 comments · userscript [L3768](./osu-local-favorites.user.js#L3768) - [L3768](./osu-local-favorites.user.js#L3768)

**[L3768](./osu-local-favorites.user.js#L3768)** · src L8

```js
// ═══ Toggle favorite ═══
```


## `src/ui/copy-all-button.js`

1 comments · userscript [L3804](./osu-local-favorites.user.js#L3804) - [L3804](./osu-local-favorites.user.js#L3804)

**[L3804](./osu-local-favorites.user.js#L3804)** · src L8

```js
// ═══ Copy-all button ("Favourite Beatmaps" + "Most Played Beatmaps") ═══
```


## `src/ui/floating-heart.js`

1 comments · userscript [L3906](./osu-local-favorites.user.js#L3906) - [L3906](./osu-local-favorites.user.js#L3906)

**[L3906](./osu-local-favorites.user.js#L3906)** · src L10

```js
// ═══ Floating heart, native heart visuals & click interception ═══
```


## `src/ui/settings.js`

12 comments · userscript [L4108](./osu-local-favorites.user.js#L4108) - [L4985](./osu-local-favorites.user.js#L4985)

**[L4108](./osu-local-favorites.user.js#L4108)** · src L23

```js
// ═══ Settings view ═══
```

**[L4296](./osu-local-favorites.user.js#L4296)** · src L212

```js
// ── Custom HSV color picker ──
```

**[L4517](./osu-local-favorites.user.js#L4517)** · src L434

```js
// ── osu! API v2 (OAuth) ──
```

**[L4549](./osu-local-favorites.user.js#L4549)** · src L467

```js
// ── About / version / update check ──
```

**[L4581](./osu-local-favorites.user.js#L4581)** · src L500

```js
// ── GitHub Gist Backup ──
```

**[L4699](./osu-local-favorites.user.js#L4699)** · src L619

```js
// ── Backup & Restore (Export / Import) ──
```

**[L4791](./osu-local-favorites.user.js#L4791)** · src L712

```js
// ── Download Mirrors ──
```

**[L4815](./osu-local-favorites.user.js#L4815)** · src L737

```js
// ── Music Playback ──
```

**[L4844](./osu-local-favorites.user.js#L4844)** · src L767

```js
// ── Media Cache ──
```

**[L4919](./osu-local-favorites.user.js#L4919)** · src L843

```js
// ── Appearance ──
```

**[L4952](./osu-local-favorites.user.js#L4952)** · src L877

```js
// ── Library Maintenance ──
```

**[L4985](./osu-local-favorites.user.js#L4985)** · src L911

```js
// ── Danger Zone ──
```


## `src/ui/main-panel.js`

4 comments · userscript [L5021](./osu-local-favorites.user.js#L5021) - [L5336](./osu-local-favorites.user.js#L5336)

**[L5021](./osu-local-favorites.user.js#L5021)** · src L25

```js
// ═══ Favorites panel ═══
```

**[L5125](./osu-local-favorites.user.js#L5125)** · src L130

```js
// ── Header ──
```

**[L5211](./osu-local-favorites.user.js#L5211)** · src L217

```js
// ── Toolbar ──
```

**[L5336](./osu-local-favorites.user.js#L5336)** · src L343

```js
// ── Now Playing bar ──
```


## `src/ui/menu-commands.js`

1 comments · userscript [L6046](./osu-local-favorites.user.js#L6046) - [L6046](./osu-local-favorites.user.js#L6046)

**[L6046](./osu-local-favorites.user.js#L6046)** · src L5

```js
// ═══ Menu commands ═══
```


## `src/ui/guest-fallback.js`

1 comments · userscript [L6071](./osu-local-favorites.user.js#L6071) - [L6071](./osu-local-favorites.user.js#L6071)

**[L6071](./osu-local-favorites.user.js#L6071)** · src L6

```js
// ═══ Guest-mode fallback heart button ═══
```


## `src/ui/guest-downloads.js`

1 comments · userscript [L6111](./osu-local-favorites.user.js#L6111) - [L6111](./osu-local-favorites.user.js#L6111)

**[L6111](./osu-local-favorites.user.js#L6111)** · src L4

```js
// ═══ Guest downloads & mirror buttons ═══
```


## `src/core/toast.js`

1 comments · userscript [L6190](./osu-local-favorites.user.js#L6190) - [L6190](./osu-local-favorites.user.js#L6190)

**[L6190](./osu-local-favorites.user.js#L6190)** · src L3

```js
// ═══ Toast helper ═══
```


## `src/data/version-check.js`

1 comments · userscript [L6208](./osu-local-favorites.user.js#L6208) - [L6208](./osu-local-favorites.user.js#L6208)

**[L6208](./osu-local-favorites.user.js#L6208)** · src L3

```js
// ═══ Version check & update helper ═══
```


## `src/ui/update-prompt.js`

1 comments · userscript [L6261](./osu-local-favorites.user.js#L6261) - [L6261](./osu-local-favorites.user.js#L6261)

**[L6261](./osu-local-favorites.user.js#L6261)** · src L5

```js
// ═══ Update prompt & card UI ═══
```


## `src/core/init.js`

5 comments · userscript [L6335](./osu-local-favorites.user.js#L6335) - [L6547](./osu-local-favorites.user.js#L6547)

**[L6335](./osu-local-favorites.user.js#L6335)** · src L32

```js
// ═══ Init ═══
```

**[L6381](./osu-local-favorites.user.js#L6381)** · src L79

```js
// ═══ Cross-tab sync ═══
```

**[L6447](./osu-local-favorites.user.js#L6447)** · src L146

```js
// Visibility: track store changes across tab switches + keep Android MediaSession alive + catch up UI.
```

**[L6514](./osu-local-favorites.user.js#L6514)** · src L214

```js
// ═══ Turbolinks / SPA resiliency ═══
```

**[L6547](./osu-local-favorites.user.js#L6547)** · src L248

```js
// Combined SPA URL poll (800ms) + change-gated fallback DOM scan (~1.6s)
```

