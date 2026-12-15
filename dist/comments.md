# Stripped comments

71 comments were removed from [`osu-local-favorites.user.js`](./osu-local-favorites.user.js) by `npm run build` - the built script ships without them.

Each entry links to the **line of the built userscript** the comment was attached to: the
line it documented, or the first code line after it when the comment sat on its own. The
`src L…` number on the right is the comment's line in the module it came from.

Not listed here, because they stay in the built file:

- the `==UserScript==` metadata block (`meta/userscript-header.txt`)
- the generated context table at the top of the file
- the per-module section banners (`// ━━━━━━━━━━ src/… ━━━━━━━━━━`)

## Contents

1. [`src/core/gm-shim.js`](#core-gm-shim-js) - 3 comments, [first](./osu-local-favorites.user.js#L86)
2. [`src/core/interceptor.js`](#core-interceptor-js) - 1 comments, [first](./osu-local-favorites.user.js#L191)
3. [`src/core/errors.js`](#core-errors-js) - 1 comments, [first](./osu-local-favorites.user.js#L335)
4. [`src/data/favorite-schema.js`](#data-favorite-schema-js) - 1 comments, [first](./osu-local-favorites.user.js#L370)
5. [`src/data/storage.js`](#data-storage-js) - 2 comments, [first](./osu-local-favorites.user.js#L452)
6. [`src/data/collections.js`](#data-collections-js) - 1 comments, [first](./osu-local-favorites.user.js#L589)
7. [`src/ui/dom.js`](#ui-dom-js) - 1 comments, [first](./osu-local-favorites.user.js#L704)
8. [`src/ui/theme.js`](#ui-theme-js) - 2 comments, [first](./osu-local-favorites.user.js#L869)
9. [`src/data/mirrors.js`](#data-mirrors-js) - 1 comments, [first](./osu-local-favorites.user.js#L1059)
10. [`src/api/previews.js`](#api-previews-js) - 1 comments, [first](./osu-local-favorites.user.js#L1139)
11. [`src/data/playback-settings.js`](#data-playback-settings-js) - 1 comments, [first](./osu-local-favorites.user.js#L1200)
12. [`src/data/shuffle-navigation.js`](#data-shuffle-navigation-js) - 1 comments, [first](./osu-local-favorites.user.js#L1234)
13. [`src/data/media-cache-db.js`](#data-media-cache-db-js) - 2 comments, [first](./osu-local-favorites.user.js#L1249)
14. [`src/data/session-state.js`](#data-session-state-js) - 1 comments, [first](./osu-local-favorites.user.js#L1791)
15. [`src/ui/media-session.js`](#ui-media-session-js) - 1 comments, [first](./osu-local-favorites.user.js#L1830)
16. [`src/ui/audio-player.js`](#ui-audio-player-js) - 0 comments, [first](./osu-local-favorites.user.js#L1935)
17. [`src/ui/popup-menu.js`](#ui-popup-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2308)
18. [`src/ui/download-menu.js`](#ui-download-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2345)
19. [`src/ui/filters.js`](#ui-filters-js) - 1 comments, [first](./osu-local-favorites.user.js#L2400)
20. [`src/ui/filter-menu.js`](#ui-filter-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2555)
21. [`src/ui/collections-menu.js`](#ui-collections-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2714)
22. [`src/api/auth-config.js`](#api-auth-config-js) - 1 comments, [first](./osu-local-favorites.user.js#L2850)
23. [`src/api/github-oauth.js`](#api-github-oauth-js) - 2 comments, [first](./osu-local-favorites.user.js#L2966)
24. [`src/api/gist-backup.js`](#api-gist-backup-js) - 1 comments, [first](./osu-local-favorites.user.js#L3054)
25. [`src/api/rate-pool.js`](#api-rate-pool-js) - 1 comments, [first](./osu-local-favorites.user.js#L3181)
26. [`src/api/osu-api.js`](#api-osu-api-js) - 5 comments, [first](./osu-local-favorites.user.js#L3295)
27. [`src/data/beatmap-extraction.js`](#data-beatmap-extraction-js) - 1 comments, [first](./osu-local-favorites.user.js#L3652)
28. [`src/data/favorite-detection.js`](#data-favorite-detection-js) - 1 comments, [first](./osu-local-favorites.user.js#L3838)
29. [`src/data/enrichment.js`](#data-enrichment-js) - 1 comments, [first](./osu-local-favorites.user.js#L3878)
30. [`src/data/reenrichment.js`](#data-reenrichment-js) - 1 comments, [first](./osu-local-favorites.user.js#L3986)
31. [`src/data/toggle-favorite.js`](#data-toggle-favorite-js) - 1 comments, [first](./osu-local-favorites.user.js#L4051)
32. [`src/ui/copy-all-button.js`](#ui-copy-all-button-js) - 1 comments, [first](./osu-local-favorites.user.js#L4087)
33. [`src/ui/floating-heart.js`](#ui-floating-heart-js) - 1 comments, [first](./osu-local-favorites.user.js#L4189)
34. [`src/ui/settings.js`](#ui-settings-js) - 12 comments, [first](./osu-local-favorites.user.js#L4391)
35. [`src/ui/main-panel.js`](#ui-main-panel-js) - 4 comments, [first](./osu-local-favorites.user.js#L5351)
36. [`src/ui/menu-commands.js`](#ui-menu-commands-js) - 1 comments, [first](./osu-local-favorites.user.js#L6378)
37. [`src/ui/guest-fallback.js`](#ui-guest-fallback-js) - 1 comments, [first](./osu-local-favorites.user.js#L6403)
38. [`src/ui/guest-downloads.js`](#ui-guest-downloads-js) - 1 comments, [first](./osu-local-favorites.user.js#L6443)
39. [`src/core/toast.js`](#core-toast-js) - 1 comments, [first](./osu-local-favorites.user.js#L6522)
40. [`src/data/version-check.js`](#data-version-check-js) - 1 comments, [first](./osu-local-favorites.user.js#L6540)
41. [`src/ui/update-prompt.js`](#ui-update-prompt-js) - 1 comments, [first](./osu-local-favorites.user.js#L6593)
42. [`src/core/init.js`](#core-init-js) - 7 comments, [first](./osu-local-favorites.user.js#L6667)

---

## `src/core/gm-shim.js`

3 comments · userscript [L86](./osu-local-favorites.user.js#L86) - [L138](./osu-local-favorites.user.js#L138)

**[L86](./osu-local-favorites.user.js#L86)** · src L1

```js
// ═══ GM storage compatibility shim ═══
```

**[L137](./osu-local-favorites.user.js#L137)** · src L53

```js
// Tampermonkey defaults to the page world when @sandbox is omitted or
// unsupported. Require its explicit DOM sandbox instead of guessing.
```

**[L138](./osu-local-favorites.user.js#L138)** · src L56

```js
// Violentmonkey executes granted userscripts in an isolated content world
// by default. Greasemonkey 4 uses a different async GM API/storage model and
// is not supported by this synchronous-storage application.
```


## `src/core/interceptor.js`

1 comments · userscript [L191](./osu-local-favorites.user.js#L191) - [L191](./osu-local-favorites.user.js#L191)

**[L191](./osu-local-favorites.user.js#L191)** · src L1

```js
// ═══ Page-world XHR/fetch interceptor ═══
// Blocks native /favourites write requests and login redirects from unauthenticated favourite clicks.
```


## `src/core/errors.js`

1 comments · userscript [L335](./osu-local-favorites.user.js#L335) - [L335](./osu-local-favorites.user.js#L335)

**[L335](./osu-local-favorites.user.js#L335)** · src L3

```js
// ═══ Error reporting ═══
```


## `src/data/favorite-schema.js`

1 comments · userscript [L370](./osu-local-favorites.user.js#L370) - [L370](./osu-local-favorites.user.js#L370)

**[L370](./osu-local-favorites.user.js#L370)** · src L1

```js
// Canonical favorite record shape shared by extraction and import sanitization.
```


## `src/data/storage.js`

2 comments · userscript [L452](./osu-local-favorites.user.js#L452) - [L519](./osu-local-favorites.user.js#L519)

**[L452](./osu-local-favorites.user.js#L452)** · src L7

```js
// ═══ Storage ═══
```

**[L519](./osu-local-favorites.user.js#L519)** · src L75

```js
// ── Import sanitization & cover pinning ──
```


## `src/data/collections.js`

1 comments · userscript [L589](./osu-local-favorites.user.js#L589) - [L589](./osu-local-favorites.user.js#L589)

**[L589](./osu-local-favorites.user.js#L589)** · src L4

```js
// ═══ Collections (playlists) ═══
```


## `src/ui/dom.js`

1 comments · userscript [L704](./osu-local-favorites.user.js#L704) - [L704](./osu-local-favorites.user.js#L704)

**[L704](./osu-local-favorites.user.js#L704)** · src L1

```js
// ═══ Shared UI DOM & CSS helpers ═══
```


## `src/ui/theme.js`

2 comments · userscript [L869](./osu-local-favorites.user.js#L869) - [L933](./osu-local-favorites.user.js#L933)

**[L869](./osu-local-favorites.user.js#L869)** · src L3

```js
// ═══ Theme & SVG icons ═══
```

**[L933](./osu-local-favorites.user.js#L933)** · src L68

```js
// osu-web defines its palette on body (not :root) as HSL component variables.
```


## `src/data/mirrors.js`

1 comments · userscript [L1059](./osu-local-favorites.user.js#L1059) - [L1059](./osu-local-favorites.user.js#L1059)

**[L1059](./osu-local-favorites.user.js#L1059)** · src L3

```js
// ═══ Download Mirrors ═══
```


## `src/api/previews.js`

1 comments · userscript [L1139](./osu-local-favorites.user.js#L1139) - [L1139](./osu-local-favorites.user.js#L1139)

**[L1139](./osu-local-favorites.user.js#L1139)** · src L5

```js
// ═══ Full-length previews (Hinamizawa music mirror) ═══
```


## `src/data/playback-settings.js`

1 comments · userscript [L1200](./osu-local-favorites.user.js#L1200) - [L1200](./osu-local-favorites.user.js#L1200)

**[L1200](./osu-local-favorites.user.js#L1200)** · src L3

```js
// ═══ Music Playback settings ═══
```


## `src/data/shuffle-navigation.js`

1 comments · userscript [L1234](./osu-local-favorites.user.js#L1234) - [L1234](./osu-local-favorites.user.js#L1234)

**[L1234](./osu-local-favorites.user.js#L1234)** · src L21

```js
// With no recorded shuffle predecessor, Previous remains predictable
// instead of unexpectedly choosing another random track.
```


## `src/data/media-cache-db.js`

2 comments · userscript [L1249](./osu-local-favorites.user.js#L1249) - [L1647](./osu-local-favorites.user.js#L1647)

**[L1249](./osu-local-favorites.user.js#L1249)** · src L3

```js
// ═══ Media Cache (covers + audio previews in IndexedDB) ═══
```

**[L1647](./osu-local-favorites.user.js#L1647)** · src L402

```js
// ── Progressive streaming cache writes ──
```


## `src/data/session-state.js`

1 comments · userscript [L1791](./osu-local-favorites.user.js#L1791) - [L1791](./osu-local-favorites.user.js#L1791)

**[L1791](./osu-local-favorites.user.js#L1791)** · src L3

```js
// ═══ Session state across osu.ppy.sh navigations ═══
```


## `src/ui/media-session.js`

1 comments · userscript [L1830](./osu-local-favorites.user.js#L1830) - [L1830](./osu-local-favorites.user.js#L1830)

**[L1830](./osu-local-favorites.user.js#L1830)** · src L4

```js
// ═══ Media Session (OS media controls) ═══
```


## `src/ui/audio-player.js`

*No comments.*

## `src/ui/popup-menu.js`

1 comments · userscript [L2308](./osu-local-favorites.user.js#L2308) - [L2308](./osu-local-favorites.user.js#L2308)

**[L2308](./osu-local-favorites.user.js#L2308)** · src L3

```js
// ═══ Shared floating popover shell ═══
```


## `src/ui/download-menu.js`

1 comments · userscript [L2345](./osu-local-favorites.user.js#L2345) - [L2345](./osu-local-favorites.user.js#L2345)

**[L2345](./osu-local-favorites.user.js#L2345)** · src L6

```js
// ═══ Download options & popover menu ═══
```


## `src/ui/filters.js`

1 comments · userscript [L2400](./osu-local-favorites.user.js#L2400) - [L2400](./osu-local-favorites.user.js#L2400)

**[L2400](./osu-local-favorites.user.js#L2400)** · src L3

```js
// ═══ Toolbar filter categories & genre/tag extraction ═══
```


## `src/ui/filter-menu.js`

1 comments · userscript [L2555](./osu-local-favorites.user.js#L2555) - [L2555](./osu-local-favorites.user.js#L2555)

**[L2555](./osu-local-favorites.user.js#L2555)** · src L4

```js
// ═══ Generic filter & sort popover ═══
```


## `src/ui/collections-menu.js`

1 comments · userscript [L2714](./osu-local-favorites.user.js#L2714) - [L2714](./osu-local-favorites.user.js#L2714)

**[L2714](./osu-local-favorites.user.js#L2714)** · src L5

```js
// ═══ Collection popovers ═══
```


## `src/api/auth-config.js`

1 comments · userscript [L2850](./osu-local-favorites.user.js#L2850) - [L2850](./osu-local-favorites.user.js#L2850)

**[L2850](./osu-local-favorites.user.js#L2850)** · src L1

```js
// Public endpoint for the shared osu! OAuth broker.
```


## `src/api/github-oauth.js`

2 comments · userscript [L2966](./osu-local-favorites.user.js#L2966) - [L3005](./osu-local-favorites.user.js#L3005)

**[L2966](./osu-local-favorites.user.js#L2966)** · src L108

```js
/** Starts Authorization Code + PKCE. The caller must synchronously open a popup in its click handler. */
```

**[L3005](./osu-local-favorites.user.js#L3005)** · src L148

```js
/** Refresh an expiring OAuth token; legacy PAT strings remain supported for existing installs. */
```


## `src/api/gist-backup.js`

1 comments · userscript [L3054](./osu-local-favorites.user.js#L3054) - [L3054](./osu-local-favorites.user.js#L3054)

**[L3054](./osu-local-favorites.user.js#L3054)** · src L8

```js
// ═══ GitHub Gist Backup & shared API keys ═══
```


## `src/api/rate-pool.js`

1 comments · userscript [L3181](./osu-local-favorites.user.js#L3181) - [L3181](./osu-local-favorites.user.js#L3181)

**[L3181](./osu-local-favorites.user.js#L3181)** · src L1

```js
// ═══ Cross-page request gate (leader-elected) ═══
```


## `src/api/osu-api.js`

5 comments · userscript [L3295](./osu-local-favorites.user.js#L3295) - [L3610](./osu-local-favorites.user.js#L3610)

**[L3295](./osu-local-favorites.user.js#L3295)** · src L11

```js
// ═══ osu! API v2 - shared OAuth broker & rate-limited client ═══
```

**[L3342](./osu-local-favorites.user.js#L3342)** · src L59

```js
// Open a blank popup synchronously inside the click handler to satisfy popup
// blockers. The client correlation secret is sent only in a sandboxed fetch
// body; it never appears in a URL, window name, or postMessage payload.
```

**[L3377](./osu-local-favorites.user.js#L3377)** · src L97

```js
// Remove credentials from the old per-user OAuth flow after the shared
// application has been verified and connected successfully.
```

**[L3417](./osu-local-favorites.user.js#L3417)** · src L139

```js
// ── Rate limiting & shared cache ──
```

**[L3610](./osu-local-favorites.user.js#L3610)** · src L333

```js
// Re-read both the token and Gist link after acquiring the cross-tab lock.
```


## `src/data/beatmap-extraction.js`

1 comments · userscript [L3652](./osu-local-favorites.user.js#L3652) - [L3652](./osu-local-favorites.user.js#L3652)

**[L3652](./osu-local-favorites.user.js#L3652)** · src L3

```js
// ═══ Beatmap data extraction ═══
```


## `src/data/favorite-detection.js`

1 comments · userscript [L3838](./osu-local-favorites.user.js#L3838) - [L3838](./osu-local-favorites.user.js#L3838)

**[L3838](./osu-local-favorites.user.js#L3838)** · src L3

```js
// ═══ Favorite button detection ═══
```


## `src/data/enrichment.js`

1 comments · userscript [L3878](./osu-local-favorites.user.js#L3878) - [L3878](./osu-local-favorites.user.js#L3878)

**[L3878](./osu-local-favorites.user.js#L3878)** · src L7

```js
// ═══ Background enrichment ═══
```


## `src/data/reenrichment.js`

1 comments · userscript [L3986](./osu-local-favorites.user.js#L3986) - [L3986](./osu-local-favorites.user.js#L3986)

**[L3986](./osu-local-favorites.user.js#L3986)** · src L6

```js
// ═══ Global re-enrichment (Settings → Library Maintenance) ═══
```


## `src/data/toggle-favorite.js`

1 comments · userscript [L4051](./osu-local-favorites.user.js#L4051) - [L4051](./osu-local-favorites.user.js#L4051)

**[L4051](./osu-local-favorites.user.js#L4051)** · src L8

```js
// ═══ Toggle favorite ═══
```


## `src/ui/copy-all-button.js`

1 comments · userscript [L4087](./osu-local-favorites.user.js#L4087) - [L4087](./osu-local-favorites.user.js#L4087)

**[L4087](./osu-local-favorites.user.js#L4087)** · src L8

```js
// ═══ Copy-all button ("Favourite Beatmaps" + "Most Played Beatmaps") ═══
```


## `src/ui/floating-heart.js`

1 comments · userscript [L4189](./osu-local-favorites.user.js#L4189) - [L4189](./osu-local-favorites.user.js#L4189)

**[L4189](./osu-local-favorites.user.js#L4189)** · src L10

```js
// ═══ Floating heart, native heart visuals & click interception ═══
```


## `src/ui/settings.js`

12 comments · userscript [L4391](./osu-local-favorites.user.js#L4391) - [L5315](./osu-local-favorites.user.js#L5315)

**[L4391](./osu-local-favorites.user.js#L4391)** · src L24

```js
// ═══ Settings view ═══
```

**[L4579](./osu-local-favorites.user.js#L4579)** · src L213

```js
// ── Custom HSV color picker ──
```

**[L4822](./osu-local-favorites.user.js#L4822)** · src L457

```js
// ── About / version / update check ──
```

**[L4854](./osu-local-favorites.user.js#L4854)** · src L490

```js
// ── osu! API v2 (OAuth) ──
```

**[L4873](./osu-local-favorites.user.js#L4873)** · src L510

```js
// ── GitHub Gist Backup ──
```

**[L5029](./osu-local-favorites.user.js#L5029)** · src L667

```js
// ── Backup & Restore (Export / Import) ──
```

**[L5121](./osu-local-favorites.user.js#L5121)** · src L760

```js
// ── Download Mirrors ──
```

**[L5145](./osu-local-favorites.user.js#L5145)** · src L785

```js
// ── Music Playback ──
```

**[L5174](./osu-local-favorites.user.js#L5174)** · src L815

```js
// ── Media Cache ──
```

**[L5249](./osu-local-favorites.user.js#L5249)** · src L891

```js
// ── Appearance ──
```

**[L5282](./osu-local-favorites.user.js#L5282)** · src L925

```js
// ── Library Maintenance ──
```

**[L5315](./osu-local-favorites.user.js#L5315)** · src L959

```js
// ── Danger Zone ──
```


## `src/ui/main-panel.js`

4 comments · userscript [L5351](./osu-local-favorites.user.js#L5351) - [L5668](./osu-local-favorites.user.js#L5668)

**[L5351](./osu-local-favorites.user.js#L5351)** · src L26

```js
// ═══ Favorites panel ═══
```

**[L5455](./osu-local-favorites.user.js#L5455)** · src L131

```js
// ── Header ──
```

**[L5541](./osu-local-favorites.user.js#L5541)** · src L218

```js
// ── Toolbar ──
```

**[L5668](./osu-local-favorites.user.js#L5668)** · src L346

```js
// ── Now Playing bar ──
```


## `src/ui/menu-commands.js`

1 comments · userscript [L6378](./osu-local-favorites.user.js#L6378) - [L6378](./osu-local-favorites.user.js#L6378)

**[L6378](./osu-local-favorites.user.js#L6378)** · src L5

```js
// ═══ Menu commands ═══
```


## `src/ui/guest-fallback.js`

1 comments · userscript [L6403](./osu-local-favorites.user.js#L6403) - [L6403](./osu-local-favorites.user.js#L6403)

**[L6403](./osu-local-favorites.user.js#L6403)** · src L6

```js
// ═══ Guest-mode fallback heart button ═══
```


## `src/ui/guest-downloads.js`

1 comments · userscript [L6443](./osu-local-favorites.user.js#L6443) - [L6443](./osu-local-favorites.user.js#L6443)

**[L6443](./osu-local-favorites.user.js#L6443)** · src L4

```js
// ═══ Guest downloads & mirror buttons ═══
```


## `src/core/toast.js`

1 comments · userscript [L6522](./osu-local-favorites.user.js#L6522) - [L6522](./osu-local-favorites.user.js#L6522)

**[L6522](./osu-local-favorites.user.js#L6522)** · src L3

```js
// ═══ Toast helper ═══
```


## `src/data/version-check.js`

1 comments · userscript [L6540](./osu-local-favorites.user.js#L6540) - [L6540](./osu-local-favorites.user.js#L6540)

**[L6540](./osu-local-favorites.user.js#L6540)** · src L3

```js
// ═══ Version check & update helper ═══
```


## `src/ui/update-prompt.js`

1 comments · userscript [L6593](./osu-local-favorites.user.js#L6593) - [L6593](./osu-local-favorites.user.js#L6593)

**[L6593](./osu-local-favorites.user.js#L6593)** · src L5

```js
// ═══ Update prompt & card UI ═══
```


## `src/core/init.js`

7 comments · userscript [L6667](./osu-local-favorites.user.js#L6667) - [L6904](./osu-local-favorites.user.js#L6904)

**[L6667](./osu-local-favorites.user.js#L6667)** · src L33

```js
// ═══ Init ═══
```

**[L6713](./osu-local-favorites.user.js#L6713)** · src L80

```js
// ═══ Cross-tab sync ═══
```

**[L6779](./osu-local-favorites.user.js#L6779)** · src L147

```js
// Visibility: track store changes across tab switches + keep Android MediaSession alive + catch up UI.
```

**[L6854](./osu-local-favorites.user.js#L6854)** · src L223

```js
// Observe the document root so osu!'s body replacement during SPA navigation
// cannot leave the userscript watching a detached body forever.
```

**[L6858](./osu-local-favorites.user.js#L6858)** · src L229

```js
// ═══ Turbolinks / SPA resiliency ═══
```

**[L6893](./osu-local-favorites.user.js#L6893)** · src L265

```js
// osu! can change its hue/theme without a full navigation. Watch only body
// theme attributes (not root style, which applyTheme itself updates).
```

**[L6904](./osu-local-favorites.user.js#L6904)** · src L278

```js
// Combined SPA URL poll (800ms) + change-gated fallback DOM scan (~1.6s)
```

