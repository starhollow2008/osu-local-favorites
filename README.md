<p align="center">
  <img src="icons/icon128.png" />
  </p>
<h1 align="center">osu! Local Favorites</h1>

<p align="center">
  <img src="https://img.shields.io/github/v/release/starhollow2008/osu-local-favorites?style=for-the-badge&logo=github" />
  <img src="https://img.shields.io/github/downloads/starhollow2008/osu-local-favorites/total?style=for-the-badge&logo=github" />
  <img src="https://img.shields.io/github/languages/top/starhollow2008/osu-local-favorites?style=for-the-badge" />
</p>

Save osu! beatmap favorites locally in your browser, without an account or server-side limits. Optionally back up and sync your list with a GitHub Gist.

## What it does

Replaces osu!'s **Favorite** button with local storage. Your list stays in your browser unless you choose to back it up.

## How to install

### Tampermonkey Userscript

1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. **[Install osu! Local Favorites](https://github.com/starhollow2008/osu-local-favorites/releases/latest/download/osu-local-favorites.user.js)**.


### Firefox for Android media controls

For playback duration, seeking, and progress in Android media notifications or the lock screen, use **Firefox for Android 156 or newer**. Earlier versions support artwork and play/pause, but not the Media Session timeline ([Mozilla bug 2063332](https://bugzilla.mozilla.org/show_bug.cgi?id=2063332)).

### Legacy browser extension

The browser extension is discontinued. The last build is available in the [v3.4.2 release](https://github.com/starhollow2008/osu-local-favorites/releases/tag/v3.4.2); active development is userscript-only.

## Side Panel Demo

Search, sort, preview, open, and download favorites from the side panel.

| Side panel |
| :---: |
| ![Side panel](screenshots/sidepanel.png) |
| Inline preview & download mirrors |
| ![Music previews and download options](screenshots/music_preview_and_downloads.png) |

### Settings

The side panel's **Settings** include:

<table>
  <tr>
    <td width="33%" valign="top"><img src="screenshots/settings_full.png" width="100%" alt="Settings panel"></td>
    <td valign="top">
      <ul>
        <li><strong>Backup &amp; Restore</strong> - import or export your library as JSON.</li>
        <li><strong>GitHub Gist</strong> - connect with OAuth, create private or public backups, sync automatically or manually, and restore from any Gist ID or URL.</li>
        <li><strong>osu! local profiles</strong> - check the local connection, transfer favorites, and sync future changes.</li>
        <li><strong>Download Mirrors</strong> - enable Beatconnect, NeriNyan, Sayobot, or Mino and choose download preferences.</li>
        <li><strong>Appearance</strong> - choose a theme, accent and heart colors, and cover-art playback effects.</li>
        <li><strong>Library Maintenance</strong> - refresh metadata for all saved maps, with progress and cancellation.</li>
        <li><strong>Danger Zone</strong> - remove all favorites.</li>
      </ul>
    </td>
  </tr>
</table>


## Favorite indicator

| Normally | On a favorited beatmap |
| :---: | :---: |
| ![Floating heart](screenshots/button.png) | ![Floating heart (favorited)](screenshots/button_active.png) |

## How it works

- Saves favorites from beatmap pages, listing cards, and profile pages without signing in.
- Stores data in userscript storage; optional GitHub Gist backup syncs across devices.
- Browse, search, sort, preview, open, download, and remove maps in the side panel.
- Adds a floating heart indicator and optional download mirrors to osu! pages.
- Checks GitHub Releases for updates and notifies you in the panel.
- Customize the panel theme, accent, and favorite-heart color.
- Optionally integrates with [osu! local profiles](https://github.com/starhollow2008/osu-local-profiles).

![Update prompt](screenshots/autoupdate_prompt.png)

*Example screenshot - the version number and exact wording will reflect whatever the actual latest release is, not necessarily what's shown here.*

## Development

Node.js 18 or newer is required. The repository has no runtime npm dependencies.

```sh
npm run build                  # build the userscript
npm run check                  # run the full validation suite
npm run check:oauth            # test osu! OAuth
npm run check:github-oauth     # test GitHub OAuth
npm run check:local-profiles   # test local profiles integration
npm run check:worker           # test Worker behavior
```

The shared osu! and GitHub OAuth services run on a Cloudflare Worker with a
SQLite-backed Durable Object. See [`worker/README.md`](worker/README.md) for setup
and deployment. GitHub backup uses Authorization Code + PKCE; its Client Secret
stays in Worker secrets.

Edit `src/`; `dist/` is generated. Add new modules to `build/modules.json`.
Favorite and collection schemas live in `src/data/favorite-schema.js` and
`src/data/collections.js`.

See [`docs/local-profiles-integration.md`](docs/local-profiles-integration.md) for
the local profiles API and sync behavior.

## Limitations

- Favorites are local by default. Use JSON export/import or GitHub Gist backup to move them between devices.
- Download mirrors are third-party services, not affiliated with osu!. Beatconnect and NeriNyan are enabled by default; manage mirrors in Settings.
- Supports `osu.ppy.sh`, with optional [osu! local profiles](https://github.com/starhollow2008/osu-local-profiles) integration.
- Site changes may require userscript updates.

> [!IMPORTANT]
> AI And Quality Disclaimers:
> This is an ai-assisted project written mostly with help of Claude Code, extension is being thoroughly tested by me with large loads since ver5.9.0 Versions before release(5.9.2) aren't sutable for proper
> use and were barely reviewed by me personally only parts that were rewiewed before that version were the ui quality and the request queve system, versions before 3-4.9 had entirely ai written ui thus
> resulting in near complete from scratch rewrite of ui by me and targetting of abysmall performance on load/opening with higher count of maps than 500+.
> It also may have nonsensical bugs due to the usage of llm's for most of its backend

## License

[MIT](https://github.com/starhollow2008/osu-local-favorites/blob/main/LICENSE)

## Credits

Icons - Font Awesome
