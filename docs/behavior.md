# Authentication behavior specification

## Goals

- Use one developer-owned osu! OAuth application for all Local Favorites users.
- Never ship the osu! Client Secret or store osu! access/refresh tokens in the userscript.
- Keep the osu! OAuth callback, transaction state, token refresh, and API access in a Cloudflare Worker + SQLite-backed Durable Object.
- Keep GitHub Gist backup user-authorized through GitHub OAuth Authorization Code + PKCE (`S256`), without a personal access token or a client secret in the userscript.
- Preserve existing favorites, Gist IDs, Gist URLs, privacy, auto-backup preference, and sync history.

## osu! OAuth states and transitions

1. **Disconnected**: no valid Worker session handle exists in userscript storage.
2. **Starting**: user explicitly clicks Connect. The userscript creates a cryptographically random client correlation value and opens a blank popup synchronously. It sends the correlation value only in a privileged `GM_xmlhttpRequest` POST body to Worker `/oauth/start`; it must never appear in a URL, popup name, or message. Worker returns a separate non-secret `/oauth/continue?state=...` URL, which the userscript navigates the popup to.
3. **Authorizing**: Worker verifies the pending state, sets a Secure/HttpOnly/SameSite=Lax state cookie in the popup's Worker origin, and redirects to osu! authorization with the shared Client ID, Worker callback URL, `public identify` scopes, and state.
4. **Callback**: Worker requires matching query state and state cookie, atomically consumes the pending transaction, exchanges the one-time authorization code using the Worker-only Client Secret, and verifies the returned access token with osu! `/api/v2/me`.
5. **Completion handoff**: Worker encrypts and stores access/refresh tokens in Durable Object storage, then creates a short-lived one-use completion code. The popup posts only that completion code to the opener with a fixed `https://osu.ppy.sh` target origin. It does not post the session handle, username, client correlation value, authorization code, or provider tokens. The userscript accepts only messages from the exact configured Worker origin and exact popup window, then redeems the completion code through `/oauth/finalize`, sending its in-memory private client correlation value in a privileged request body. The Worker atomically validates and consumes the completion code and returns the opaque session handle and verified username. The userscript stores the handle and username, never osu! tokens.
6. **Expired/revoked**: Worker session lookup or refresh failure returns an authentication error. The userscript clears the invalid handle and asks the user to reconnect.
7. **Disconnected by user**: userscript calls Worker revoke for the session handle, then clears local handle and username.

## osu! inputs, outputs, and errors

- Inputs: user click; shared public Client ID; configured Worker base URL; random client correlation; Worker-only Client Secret; osu! authorization code and state.
- Outputs: opaque session handle and verified osu! username; API proxy responses for the exact endpoints used by the app.
- Reject malformed/missing state, state-cookie mismatch, expired or reused state, missing/invalid code, failed token exchange, failed `/me` verification, invalid session handle, unsupported API path/method, expired/revoked session, and malformed request bodies.
- Callback query strings must not be logged. Callback response must use `Cache-Control: no-store`, a restrictive CSP, `Referrer-Policy: no-referrer`, and must not put codes or provider tokens into a redirect URL.
- The callback must never fall back to exposing provider tokens or the opaque session handle in HTML, a URL fragment, or `postMessage`. Only a short-lived one-use completion code may be posted.
- If popup opener access is severed by browser/COOP behavior, fail closed and ask the user to restart authentication; do not put credentials in the URL as a fallback.
- The Worker proxy only supports `GET /api/v2/beatmapsets/{numericId}` initially. It must not accept arbitrary upstream URLs, caller-supplied Authorization headers, or arbitrary methods.
- Refresh-token rotation is serialized in the Durable Object and encrypted tokens are persisted before a successful proxy response is returned.

## GitHub Authorization Code + PKCE states and transitions

1. **Disconnected**: no GitHub OAuth token is stored.
2. **Starting**: user explicitly clicks Connect GitHub. The click handler synchronously opens a blank popup, then the userscript generates a random state and PKCE verifier/challenge (`S256`) and registers the state/challenge with the Worker.
3. **Authorizing**: popup navigates to the Worker continuation URL. Worker sets a Secure/HttpOnly/SameSite=Lax state cookie and redirects to GitHub with `gist offline_access`, state, and the S256 challenge. The verifier never appears in a URL or page DOM.
4. **Callback**: GitHub redirects to the Worker callback. Worker validates the state cookie and pending transaction, then returns a restrictive callback page that posts only the short-lived code and state to the exact `https://osu.ppy.sh` opener.
5. **Token exchange**: userscript accepts only the exact Worker origin, popup window, message type and matching state. It sends code, state and verifier to Worker through privileged `GM_xmlhttpRequest`. Worker atomically validates/consumes the PKCE challenge and exchanges the code using the Worker-only GitHub Client Secret. Worker verifies identity with `GET /user` and returns token data plus the verified user.
6. **Connected**: store access/refresh tokens in native userscript storage, find/adopt the existing `osu-local-favorites-backup.json` Gist, and retain all existing Gist settings.
7. **Expired/cancelled/denied**: stop the flow, close the popup when appropriate, and explain that the user can restart. PKCE state is one-use and expires after ten minutes.
8. **Disconnected by user**: clear GitHub token/refresh token, username, and auto-backup state as current behavior does.

## GitHub inputs, outputs, and errors

- Inputs: Worker-configured GitHub Client ID and Client Secret, `gist offline_access` scope, random state, PKCE verifier/challenge, authorization code, and exact Worker callback URL.
- Outputs: GitHub user token, verified username, and existing/adopted Gist metadata.
- Handle denied/expired/replayed state, wrong verifier, invalid/expired code, token-exchange errors, refresh-token expiry, network errors, malformed responses, and failed `/user` verification.
- The PKCE verifier remains in userscript memory and is sent only in a privileged request body to the Worker. Never put it in a URL, popup name, DOM, or postMessage.
- Do not request `repo` or any broader scope.
- Preserve compatibility with a previously stored PAT string until the user disconnects or replaces it. Existing Gist data and IDs are never deleted during authentication migration.
- Use Worker-only client secret for authorization-code exchange and refresh. Never embed it in the userscript or source repository.
- Support expiring access-token refresh and refresh-token rotation through the Worker. Existing callers must obtain tokens through one centralized async getter.

## Out of scope

- The userscript requests Tampermonkey's `@sandbox DOM` and checks the userscript manager before either OAuth flow. It requires Tampermonkey's explicit `dom` mode, accepts Violentmonkey's default isolated world, and denies raw or unknown execution contexts. Sensitive Worker requests use privileged `GM_xmlhttpRequest`; the Worker rejects ordinary page origins, including `https://osu.ppy.sh`, even though the userscript runs on that site. The page-world favourite interceptor is injected separately through privileged `GM_addElement`.
- GitHub OAuth and Gist backup require the Web Locks API. A shared cross-tab lock protects rotating refresh tokens, and a separate lock serializes Gist create/update/link operations so concurrent osu! tabs cannot create duplicate backups or overwrite newer snapshots with older ones.

- GitHub Pages or a separate website.
- osu! bot accounts or delegated bot functionality.
- Automatic registration of OAuth applications, automatic acceptance of consent screens, or reading secrets/tokens from provider pages.
- Arbitrary osu! API proxying beyond the currently required beatmapset metadata endpoint.

## Page UI and theme lifecycle

- The floating favorites indicator background must use the active userscript theme variables, not a hardcoded color.
- The Modern palette reads osu!'s live HSL theme variables from the current page. Reapply it when osu! changes its page/theme without a full reload.
- Observe the document root for page content changes so replacing `body` during SPA navigation cannot detach the userscript's observer.
- On URL changes, Turbolinks/Turbo navigation, and browser history navigation, rescan page controls, reapply theme values, and retry after delayed page content mounts.
- Accent-filled controls must select a readable foreground color from the computed accent color.
- Page navigation must not require a manual browser reload for favorite controls or the floating indicator to appear/update.
- Panel header controls, ordinary action buttons, filter chips, collection controls, popup controls, and Settings idle controls share one centralized root theme token blended with 25% black (`--osu-fav-button-bg`, defined in `applyTheme()` from `color-mix(in srgb, var(--osu-fav-surface-alt) 75%, #000 25%)`). Using the alternate surface keeps button fills distinct from both the panel and popup surfaces; dropdown inactive controls also use the stronger border token.
- Selected accent states, include/exclude filter states, switches, appearance previews, preview overlays, native osu! controls, and destructive confirmation states retain their distinct semantic colors and specialized behavior.
- UI icons use the Font Awesome 6.7.2 stylesheet consistently, including the collection folder, playback controls, favorite hearts, Settings section icons, and GitHub provider button. Preserve the official osu! SVG brand mark in Settings and osu! provider UI rather than substituting a generic gamepad icon.
- The collection selector displays its label before the folder icon. Card membership actions use a Font Awesome plus/check icon and the “Collection” label, never the legacy “+ Playlist” text; keep the icon and label aligned as one inline-flex control.
- In dropdown filter menus, inactive sort options, off-state filter terms, and the clear-filter action use the centralized button surface; active sort, include (green), and exclude (red) states remain distinct.


## Local Profiles panel integration

- The userscript continues to run on `https://osu.ppy.sh/*` as before.
- It also matches HTTP loopback pages on `localhost` and `127.0.0.1` so the same panel can be opened from Local Profiles.
- A loopback page is not modified until same-origin `GET /api/app` returns `app: "osu-local-profiles"`.
- On the verified app page, the userscript reuses its existing floating-heart launcher to open/close the Local Favorites panel. It does not inject a second button into `#section-beatmaps`.
- Local Profiles' own beatmap-card favorite buttons remain native to that app and are never intercepted by Local Favorites. Favorites and collections remain in GM storage; the bridge does not expose OAuth tokens or other credentials.
- Modern uses Local Profiles' existing osu-web HSL tokens for backgrounds, surfaces, links, accents, headers and foreground hierarchy. When profile hue or theme tokens change on `<html>` or `<body>`, the userscript reapplies its palette and floating-heart colors without reloading.
- The Local Profiles page does not start Local Favorites' separate osu! metadata drainer. Jobs created there remain in userscript storage and resume when the script next runs on osu.ppy.sh.
- Batch transfer requests contain IDs only. They never request metadata fetching as part of the transfer.
- The Local Profiles settings address defaults to `http://127.0.0.1:7272`; a `localhost` address is normalized to IPv4 loopback.
- While Settings is open, Local Profiles availability is checked every five seconds. Going offline displays an unavailable-server status without clearing the saved connection; only the explicit Disconnect action clears it.
- While disconnected, the Local Profiles address field and `Connect to local profiles` action share one row. After a successful identity check, that address field is replaced by the same dot-and-status indicator used for provider connections, with an explicit Disconnect action. Disconnect restores the address field and disables automatic favorite sync.
- The native favorite controls in Favorite Beatmaps are used directly; Local Favorites does not inject a duplicate `Favorite all` button there. The Most Played bulk action remains available.
- osu! API, GitHub/Gist, and Local Profiles connection settings refresh while Settings remains open when their relevant userscript storage values change, including changes made by an OAuth popup or another tab.
- The Local Profiles panel is user-opened from its page button and is not automatically opened on mobile.
