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

1. [`src/core/gm-shim.js`](#core-gm-shim-js) - 3 comments, [first](./osu-local-favorites.user.js#L90)
2. [`src/core/interceptor.js`](#core-interceptor-js) - 1 comments, [first](./osu-local-favorites.user.js#L206)
3. [`src/core/errors.js`](#core-errors-js) - 1 comments, [first](./osu-local-favorites.user.js#L350)
4. [`src/data/favorite-schema.js`](#data-favorite-schema-js) - 1 comments, [first](./osu-local-favorites.user.js#L385)
5. [`src/data/storage.js`](#data-storage-js) - 2 comments, [first](./osu-local-favorites.user.js#L467)
6. [`src/data/collections.js`](#data-collections-js) - 1 comments, [first](./osu-local-favorites.user.js#L604)
7. [`src/ui/dom.js`](#ui-dom-js) - 1 comments, [first](./osu-local-favorites.user.js#L719)
8. [`src/ui/theme.js`](#ui-theme-js) - 2 comments, [first](./osu-local-favorites.user.js#L883)
9. [`src/data/mirrors.js`](#data-mirrors-js) - 1 comments, [first](./osu-local-favorites.user.js#L1079)
10. [`src/api/previews.js`](#api-previews-js) - 1 comments, [first](./osu-local-favorites.user.js#L1159)
11. [`src/data/playback-settings.js`](#data-playback-settings-js) - 1 comments, [first](./osu-local-favorites.user.js#L1220)
12. [`src/data/shuffle-navigation.js`](#data-shuffle-navigation-js) - 1 comments, [first](./osu-local-favorites.user.js#L1254)
13. [`src/data/media-cache-db.js`](#data-media-cache-db-js) - 2 comments, [first](./osu-local-favorites.user.js#L1269)
14. [`src/data/session-state.js`](#data-session-state-js) - 1 comments, [first](./osu-local-favorites.user.js#L1811)
15. [`src/ui/media-session.js`](#ui-media-session-js) - 1 comments, [first](./osu-local-favorites.user.js#L1850)
16. [`src/ui/audio-player.js`](#ui-audio-player-js) - 0 comments, [first](./osu-local-favorites.user.js#L1955)
17. [`src/ui/popup-menu.js`](#ui-popup-menu-js) - 2 comments, [first](./osu-local-favorites.user.js#L2328)
18. [`src/ui/download-menu.js`](#ui-download-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2365)
19. [`src/ui/filters.js`](#ui-filters-js) - 1 comments, [first](./osu-local-favorites.user.js#L2420)
20. [`src/ui/filter-menu.js`](#ui-filter-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2575)
21. [`src/ui/collections-menu.js`](#ui-collections-menu-js) - 1 comments, [first](./osu-local-favorites.user.js#L2734)
22. [`src/api/auth-config.js`](#api-auth-config-js) - 1 comments, [first](./osu-local-favorites.user.js#L2870)
23. [`src/api/local-profiles.js`](#api-local-profiles-js) - 2 comments, [first](./osu-local-favorites.user.js#L2898)
24. [`src/api/github-oauth.js`](#api-github-oauth-js) - 2 comments, [first](./osu-local-favorites.user.js#L3117)
25. [`src/api/gist-backup.js`](#api-gist-backup-js) - 1 comments, [first](./osu-local-favorites.user.js#L3205)
26. [`src/api/rate-pool.js`](#api-rate-pool-js) - 1 comments, [first](./osu-local-favorites.user.js#L3332)
27. [`src/api/osu-api.js`](#api-osu-api-js) - 5 comments, [first](./osu-local-favorites.user.js#L3446)
28. [`src/data/beatmap-extraction.js`](#data-beatmap-extraction-js) - 1 comments, [first](./osu-local-favorites.user.js#L3801)
29. [`src/data/favorite-detection.js`](#data-favorite-detection-js) - 1 comments, [first](./osu-local-favorites.user.js#L3987)
30. [`src/data/enrichment.js`](#data-enrichment-js) - 1 comments, [first](./osu-local-favorites.user.js#L4027)
31. [`src/data/reenrichment.js`](#data-reenrichment-js) - 1 comments, [first](./osu-local-favorites.user.js#L4135)
32. [`src/data/toggle-favorite.js`](#data-toggle-favorite-js) - 2 comments, [first](./osu-local-favorites.user.js#L4200)
33. [`src/ui/copy-all-button.js`](#ui-copy-all-button-js) - 2 comments, [first](./osu-local-favorites.user.js#L4240)
34. [`src/ui/floating-heart.js`](#ui-floating-heart-js) - 1 comments, [first](./osu-local-favorites.user.js#L4336)
35. [`src/ui/settings.js`](#ui-settings-js) - 13 comments, [first](./osu-local-favorites.user.js#L4540)
36. [`src/ui/main-panel.js`](#ui-main-panel-js) - 4 comments, [first](./osu-local-favorites.user.js#L5675)
37. [`src/ui/menu-commands.js`](#ui-menu-commands-js) - 1 comments, [first](./osu-local-favorites.user.js#L6690)
38. [`src/ui/guest-fallback.js`](#ui-guest-fallback-js) - 1 comments, [first](./osu-local-favorites.user.js#L6715)
39. [`src/ui/guest-downloads.js`](#ui-guest-downloads-js) - 1 comments, [first](./osu-local-favorites.user.js#L6755)
40. [`src/core/toast.js`](#core-toast-js) - 1 comments, [first](./osu-local-favorites.user.js#L6834)
41. [`src/data/version-check.js`](#data-version-check-js) - 1 comments, [first](./osu-local-favorites.user.js#L6852)
42. [`src/ui/update-prompt.js`](#ui-update-prompt-js) - 1 comments, [first](./osu-local-favorites.user.js#L6910)
43. [`src/core/init.js`](#core-init-js) - 9 comments, [first](./osu-local-favorites.user.js#L6984)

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

2 comments · userscript [L883](./osu-local-favorites.user.js#L883) - [L947](./osu-local-favorites.user.js#L947)

**[L883](./osu-local-favorites.user.js#L883)** · src L3

```js
// ═══ Theme & SVG icons ═══
```

**[L947](./osu-local-favorites.user.js#L947)** · src L68

```js
// osu-web defines its palette on body (not :root) as HSL component variables.
```


## `src/data/mirrors.js`

1 comments · userscript [L1079](./osu-local-favorites.user.js#L1079) - [L1079](./osu-local-favorites.user.js#L1079)

**[L1079](./osu-local-favorites.user.js#L1079)** · src L3

```js
// ═══ Download Mirrors ═══
```


## `src/api/previews.js`

1 comments · userscript [L1159](./osu-local-favorites.user.js#L1159) - [L1159](./osu-local-favorites.user.js#L1159)

**[L1159](./osu-local-favorites.user.js#L1159)** · src L5

```js
// ═══ Full-length previews (Hinamizawa music mirror) ═══
```


## `src/data/playback-settings.js`

1 comments · userscript [L1220](./osu-local-favorites.user.js#L1220) - [L1220](./osu-local-favorites.user.js#L1220)

**[L1220](./osu-local-favorites.user.js#L1220)** · src L3

```js
// ═══ Music Playback settings ═══
```


## `src/data/shuffle-navigation.js`

1 comments · userscript [L1254](./osu-local-favorites.user.js#L1254) - [L1254](./osu-local-favorites.user.js#L1254)

**[L1254](./osu-local-favorites.user.js#L1254)** · src L21

```js
// With no recorded shuffle predecessor, Previous remains predictable
// instead of unexpectedly choosing another random track.
```


## `src/data/media-cache-db.js`

2 comments · userscript [L1269](./osu-local-favorites.user.js#L1269) - [L1667](./osu-local-favorites.user.js#L1667)

**[L1269](./osu-local-favorites.user.js#L1269)** · src L3

```js
// ═══ Media Cache (covers + audio previews in IndexedDB) ═══
```

**[L1667](./osu-local-favorites.user.js#L1667)** · src L402

```js
// ── Progressive streaming cache writes ──
```


## `src/data/session-state.js`

1 comments · userscript [L1811](./osu-local-favorites.user.js#L1811) - [L1811](./osu-local-favorites.user.js#L1811)

**[L1811](./osu-local-favorites.user.js#L1811)** · src L3

```js
// ═══ Session state across osu.ppy.sh navigations ═══
```


## `src/ui/media-session.js`

1 comments · userscript [L1850](./osu-local-favorites.user.js#L1850) - [L1850](./osu-local-favorites.user.js#L1850)

**[L1850](./osu-local-favorites.user.js#L1850)** · src L4

```js
// ═══ Media Session (OS media controls) ═══
```


## `src/ui/audio-player.js`

*No comments.*

## `src/ui/popup-menu.js`

2 comments · userscript [L2328](./osu-local-favorites.user.js#L2328) - [L2338](./osu-local-favorites.user.js#L2338)

**[L2328](./osu-local-favorites.user.js#L2328)** · src L3

```js
// ═══ Shared floating popover shell ═══
```

**[L2338](./osu-local-favorites.user.js#L2338)** · src L14

```js
// Let the anchor's click handler run: it decides whether this same menu
// should toggle closed or another menu should replace it.
```


## `src/ui/download-menu.js`

1 comments · userscript [L2365](./osu-local-favorites.user.js#L2365) - [L2365](./osu-local-favorites.user.js#L2365)

**[L2365](./osu-local-favorites.user.js#L2365)** · src L6

```js
// ═══ Download options & popover menu ═══
```


## `src/ui/filters.js`

1 comments · userscript [L2420](./osu-local-favorites.user.js#L2420) - [L2420](./osu-local-favorites.user.js#L2420)

**[L2420](./osu-local-favorites.user.js#L2420)** · src L3

```js
// ═══ Toolbar filter categories & genre/tag extraction ═══
```


## `src/ui/filter-menu.js`

1 comments · userscript [L2575](./osu-local-favorites.user.js#L2575) - [L2575](./osu-local-favorites.user.js#L2575)

**[L2575](./osu-local-favorites.user.js#L2575)** · src L4

```js
// ═══ Generic filter & sort popover ═══
```


## `src/ui/collections-menu.js`

1 comments · userscript [L2734](./osu-local-favorites.user.js#L2734) - [L2734](./osu-local-favorites.user.js#L2734)

**[L2734](./osu-local-favorites.user.js#L2734)** · src L5

```js
// ═══ Collection popovers ═══
```


## `src/api/auth-config.js`

1 comments · userscript [L2870](./osu-local-favorites.user.js#L2870) - [L2870](./osu-local-favorites.user.js#L2870)

**[L2870](./osu-local-favorites.user.js#L2870)** · src L1

```js
// Public endpoint for the shared osu! OAuth broker.
```


## `src/api/local-profiles.js`

2 comments · userscript [L2898](./osu-local-favorites.user.js#L2898) - [L2950](./osu-local-favorites.user.js#L2950)

**[L2898](./osu-local-favorites.user.js#L2898)** · src L19

```js
// Always address the local service by its IPv4 loopback address, not the machine hostname.
```

**[L2950](./osu-local-favorites.user.js#L2950)** · src L72

```js
/** Whether the configured Local Profiles server is answering as the expected app. */
```


## `src/api/github-oauth.js`

2 comments · userscript [L3117](./osu-local-favorites.user.js#L3117) - [L3156](./osu-local-favorites.user.js#L3156)

**[L3117](./osu-local-favorites.user.js#L3117)** · src L108

```js
/** Starts Authorization Code + PKCE. The caller must synchronously open a popup in its click handler. */
```

**[L3156](./osu-local-favorites.user.js#L3156)** · src L148

```js
/** Refresh an expiring OAuth token; legacy PAT strings remain supported for existing installs. */
```


## `src/api/gist-backup.js`

1 comments · userscript [L3205](./osu-local-favorites.user.js#L3205) - [L3205](./osu-local-favorites.user.js#L3205)

**[L3205](./osu-local-favorites.user.js#L3205)** · src L8

```js
// ═══ GitHub Gist Backup & shared API keys ═══
```


## `src/api/rate-pool.js`

1 comments · userscript [L3332](./osu-local-favorites.user.js#L3332) - [L3332](./osu-local-favorites.user.js#L3332)

**[L3332](./osu-local-favorites.user.js#L3332)** · src L1

```js
// ═══ Cross-page request gate (leader-elected) ═══
```


## `src/api/osu-api.js`

5 comments · userscript [L3446](./osu-local-favorites.user.js#L3446) - [L3761](./osu-local-favorites.user.js#L3761)

**[L3446](./osu-local-favorites.user.js#L3446)** · src L11

```js
// ═══ osu! API v2 - shared OAuth broker & rate-limited client ═══
```

**[L3493](./osu-local-favorites.user.js#L3493)** · src L59

```js
// Open a blank popup synchronously inside the click handler to satisfy popup
// blockers. The client correlation secret is sent only in a sandboxed fetch
// body; it never appears in a URL, window name, or postMessage payload.
```

**[L3528](./osu-local-favorites.user.js#L3528)** · src L97

```js
// Remove credentials from the old per-user OAuth flow after the shared
// application has been verified and connected successfully.
```

**[L3568](./osu-local-favorites.user.js#L3568)** · src L139

```js
// ── Rate limiting & shared cache ──
```

**[L3761](./osu-local-favorites.user.js#L3761)** · src L333

```js
// Re-read both the token and Gist link after acquiring the cross-tab lock.
```


## `src/data/beatmap-extraction.js`

1 comments · userscript [L3801](./osu-local-favorites.user.js#L3801) - [L3801](./osu-local-favorites.user.js#L3801)

**[L3801](./osu-local-favorites.user.js#L3801)** · src L3

```js
// ═══ Beatmap data extraction ═══
```


## `src/data/favorite-detection.js`

1 comments · userscript [L3987](./osu-local-favorites.user.js#L3987) - [L3987](./osu-local-favorites.user.js#L3987)

**[L3987](./osu-local-favorites.user.js#L3987)** · src L3

```js
// ═══ Favorite button detection ═══
```


## `src/data/enrichment.js`

1 comments · userscript [L4027](./osu-local-favorites.user.js#L4027) - [L4027](./osu-local-favorites.user.js#L4027)

**[L4027](./osu-local-favorites.user.js#L4027)** · src L7

```js
// ═══ Background enrichment ═══
```


## `src/data/reenrichment.js`

1 comments · userscript [L4135](./osu-local-favorites.user.js#L4135) - [L4135](./osu-local-favorites.user.js#L4135)

**[L4135](./osu-local-favorites.user.js#L4135)** · src L6

```js
// ═══ Global re-enrichment (Settings → Library Maintenance) ═══
```


## `src/data/toggle-favorite.js`

2 comments · userscript [L4200](./osu-local-favorites.user.js#L4200) - [L4231](./osu-local-favorites.user.js#L4231)

**[L4200](./osu-local-favorites.user.js#L4200)** · src L9

```js
// ═══ Toggle favorite ═══
```

**[L4231](./osu-local-favorites.user.js#L4231)** · src L41

```js
// The Local Profiles page is an integration surface, not an osu! page. Keep the
// enrichment job persisted here, but let the normal osu! page drain it later.
```


## `src/ui/copy-all-button.js`

2 comments · userscript [L4240](./osu-local-favorites.user.js#L4240) - [L4242](./osu-local-favorites.user.js#L4242)

**[L4240](./osu-local-favorites.user.js#L4240)** · src L8

```js
// ═══ Copy-all button ("Favourite Beatmaps" + "Most Played Beatmaps") ═══
```

**[L4242](./osu-local-favorites.user.js#L4242)** · src L11

```js
// The profile's native per-beatmap favorite controls are already intercepted
// by Local Favorites. Do not add a competing "Favorite all" button here.
```


## `src/ui/floating-heart.js`

1 comments · userscript [L4336](./osu-local-favorites.user.js#L4336) - [L4336](./osu-local-favorites.user.js#L4336)

**[L4336](./osu-local-favorites.user.js#L4336)** · src L10

```js
// ═══ Floating heart, native heart visuals & click interception ═══
```


## `src/ui/settings.js`

13 comments · userscript [L4540](./osu-local-favorites.user.js#L4540) - [L5632](./osu-local-favorites.user.js#L5632)

**[L4540](./osu-local-favorites.user.js#L4540)** · src L26

```js
// ═══ Settings view ═══
```

**[L4753](./osu-local-favorites.user.js#L4753)** · src L240

```js
// ── Custom HSV color picker ──
```

**[L5009](./osu-local-favorites.user.js#L5009)** · src L497

```js
// ── About / version / update check ──
```

**[L5041](./osu-local-favorites.user.js#L5041)** · src L530

```js
// ── osu! API v2 (OAuth) ──
```

**[L5060](./osu-local-favorites.user.js#L5060)** · src L550

```js
// ── GitHub Gist Backup ──
```

**[L5212](./osu-local-favorites.user.js#L5212)** · src L703

```js
// ── Local Profiles integration ──
```

**[L5346](./osu-local-favorites.user.js#L5346)** · src L838

```js
// ── Backup & Restore (Export / Import) ──
```

**[L5438](./osu-local-favorites.user.js#L5438)** · src L931

```js
// ── Download Mirrors ──
```

**[L5462](./osu-local-favorites.user.js#L5462)** · src L956

```js
// ── Music Playback ──
```

**[L5491](./osu-local-favorites.user.js#L5491)** · src L986

```js
// ── Media Cache ──
```

**[L5566](./osu-local-favorites.user.js#L5566)** · src L1062

```js
// ── Appearance ──
```

**[L5599](./osu-local-favorites.user.js#L5599)** · src L1096

```js
// ── Library Maintenance ──
```

**[L5632](./osu-local-favorites.user.js#L5632)** · src L1130

```js
// ── Danger Zone ──
```


## `src/ui/main-panel.js`

4 comments · userscript [L5675](./osu-local-favorites.user.js#L5675) - [L5982](./osu-local-favorites.user.js#L5982)

**[L5675](./osu-local-favorites.user.js#L5675)** · src L24

```js
// ═══ Favorites panel ═══
```

**[L5780](./osu-local-favorites.user.js#L5780)** · src L130

```js
// ── Header ──
```

**[L5866](./osu-local-favorites.user.js#L5866)** · src L217

```js
// ── Toolbar ──
```

**[L5982](./osu-local-favorites.user.js#L5982)** · src L334

```js
// ── Now Playing bar ──
```


## `src/ui/menu-commands.js`

1 comments · userscript [L6690](./osu-local-favorites.user.js#L6690) - [L6690](./osu-local-favorites.user.js#L6690)

**[L6690](./osu-local-favorites.user.js#L6690)** · src L5

```js
// ═══ Menu commands ═══
```


## `src/ui/guest-fallback.js`

1 comments · userscript [L6715](./osu-local-favorites.user.js#L6715) - [L6715](./osu-local-favorites.user.js#L6715)

**[L6715](./osu-local-favorites.user.js#L6715)** · src L6

```js
// ═══ Guest-mode fallback heart button ═══
```


## `src/ui/guest-downloads.js`

1 comments · userscript [L6755](./osu-local-favorites.user.js#L6755) - [L6755](./osu-local-favorites.user.js#L6755)

**[L6755](./osu-local-favorites.user.js#L6755)** · src L4

```js
// ═══ Guest downloads & mirror buttons ═══
```


## `src/core/toast.js`

1 comments · userscript [L6834](./osu-local-favorites.user.js#L6834) - [L6834](./osu-local-favorites.user.js#L6834)

**[L6834](./osu-local-favorites.user.js#L6834)** · src L3

```js
// ═══ Toast helper ═══
```


## `src/data/version-check.js`

1 comments · userscript [L6852](./osu-local-favorites.user.js#L6852) - [L6852](./osu-local-favorites.user.js#L6852)

**[L6852](./osu-local-favorites.user.js#L6852)** · src L3

```js
// ═══ Version check & update helper ═══
```


## `src/ui/update-prompt.js`

1 comments · userscript [L6910](./osu-local-favorites.user.js#L6910) - [L6910](./osu-local-favorites.user.js#L6910)

**[L6910](./osu-local-favorites.user.js#L6910)** · src L5

```js
// ═══ Update prompt & card UI ═══
```


## `src/core/init.js`

9 comments · userscript [L6984](./osu-local-favorites.user.js#L6984) - [L7258](./osu-local-favorites.user.js#L7258)

**[L6984](./osu-local-favorites.user.js#L6984)** · src L33

```js
// ═══ Init ═══
```

**[L7032](./osu-local-favorites.user.js#L7032)** · src L82

```js
// ═══ Cross-tab sync ═══
```

**[L7098](./osu-local-favorites.user.js#L7098)** · src L149

```js
// Visibility: track store changes across tab switches + keep Android MediaSession alive + catch up UI.
```

**[L7173](./osu-local-favorites.user.js#L7173)** · src L225

```js
// Observe the document root so osu!'s body replacement during SPA navigation
// cannot leave the userscript watching a detached body forever.
```

**[L7177](./osu-local-favorites.user.js#L7177)** · src L231

```js
// ═══ Turbolinks / SPA resiliency ═══
```

**[L7212](./osu-local-favorites.user.js#L7212)** · src L267

```js
// osu! can change its hue/theme without a full navigation. Watch only body
// theme attributes (not root style, which applyTheme itself updates).
```

**[L7223](./osu-local-favorites.user.js#L7223)** · src L280

```js
// Combined SPA URL poll (800ms) + change-gated fallback DOM scan (~1.6s)
```

**[L7249](./osu-local-favorites.user.js#L7249)** · src L307

```js
// The userscript also runs on loopback so its actual panel can be opened from Local Profiles.
// Verify the served app before touching the page; other localhost sites are left alone.
```

**[L7258](./osu-local-favorites.user.js#L7258)** · src L318

```js
// Modern reads the same osu-web HSL tokens as Local Profiles. A profile hue is
// previewed by changing --base-hue-override on <html>, without a page reload.
```

