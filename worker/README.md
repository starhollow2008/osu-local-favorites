# osu! OAuth Worker

This Worker is the only server-side component for the shared osu! and GitHub OAuth applications. It keeps both provider client secrets out of the public userscript.

## Cloudflare setup

Requirements: a Cloudflare account with Workers enabled and Node.js/npm available locally. No Pages project, VPS, external database, or third-party npm dependency is required. The Worker uses a SQLite-backed Durable Object for one-use OAuth transactions and encrypted per-user token sessions.

1. Authenticate Wrangler:

   ```powershell
   npx wrangler login
   ```

2. Deploy once to obtain the `workers.dev` hostname. The placeholder Client ID in `wrangler.toml` is not usable yet:

   ```powershell
   npx wrangler deploy --config worker/wrangler.toml
   ```

3. Create one osu! OAuth application under the project maintainer's normal osu! account. Set its callback URL to the exact Worker URL:

   ```text
   https://osu-local-favorites-auth.<your-workers-subdomain>.workers.dev/oauth/callback
   ```

   The application uses `public identify` scopes. It is a normal user OAuth application; no bot account or delegated bot access is involved.

4. Put the numeric osu! Client ID in `worker/wrangler.toml` under `[vars]` as `OSU_CLIENT_ID`. Do not put the Client Secret in that file.

5. Add the Client Secret as a Worker secret:

   ```powershell
   npx wrangler secret put OSU_CLIENT_SECRET --config worker/wrangler.toml
   ```

6. Generate a fresh 32-byte encryption key and add it as a Worker secret. Run this locally; do not paste the generated value into chat or commit it:

   ```powershell
   node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
   npx wrangler secret put OSU_TOKEN_ENCRYPTION_KEY --config worker/wrangler.toml
   ```

   Paste the generated base64 value when Wrangler prompts. Losing this key makes existing encrypted osu! sessions unreadable; users can reconnect, but the old sessions cannot be recovered.

7. Deploy again:

   ```powershell
   npx wrangler deploy --config worker/wrangler.toml
   ```

8. Replace `YOUR_SUBDOMAIN` in `src/api/auth-config.js` with the exact deployed Worker hostname, then rebuild the userscript from the repository root:

   ```powershell
   npm run build
   npm run check
   ```

9. Create one GitHub OAuth App under the project maintainer's normal GitHub account. Use the repository URL (`https://github.com/starhollow2008/osu-local-favorites`) for its homepage and set its callback URL to the exact Worker URL:

   ```text
   https://osu-local-favorites-auth.<your-workers-subdomain>.workers.dev/github/callback
   ```

10. Put the GitHub OAuth App's Client ID in `worker/wrangler.toml` as `GITHUB_CLIENT_ID`. Add its Client Secret as a Worker secret:

   ```powershell
   npx wrangler secret put GITHUB_CLIENT_SECRET --config worker/wrangler.toml
   ```

   Do not put the GitHub Client Secret in the userscript or repository. The userscript does not need the public Client ID either; the Worker builds the authorization redirect.

The userscript requires a manager with native GM storage and an isolated execution world. GitHub OAuth and backup operations also require the browser Web Locks API for cross-tab refresh and Gist-write coordination. Tampermonkey must report `GM_info.sandboxMode === "dom"`; Violentmonkey's default isolated world is also supported. Greasemonkey 4 and unknown/page-world managers are deliberately not enabled because their storage/sandbox contracts differ.

GitHub uses Authorization Code + PKCE (`S256`) with the Worker-hosted callback. The verifier stays in the userscript until it is sent over the privileged userscript-to-Worker request; the Worker validates it against the one-use stored challenge and exchanges the code using the Worker-only Client Secret. `gist offline_access` is requested so expiring access tokens can be refreshed through the Worker. GitHub's token endpoint is never called directly from the browser.

11. Rebuild and run the checks again:

   ```powershell
   npm run build
   npm run check
   ```

## Endpoints

- `POST /oauth/start`: accepts the userscript's private client-correlation value in a JSON body, creates a short-lived server-side state transaction, and returns a separate continue URL. The client-correlation value is never placed in a URL or popup name. Sensitive endpoints accept browser-extension origins or requests without an Origin header from privileged userscript requests, and reject ordinary page/opaque origins, including osu! itself.
- `GET /oauth/continue?state=...`: validates the pending state, sets a Secure/HttpOnly/SameSite=Lax cookie in the popup's Worker origin, and redirects to osu! authorization.
- `GET /oauth/callback`: validates the state cookie, consumes the authorization transaction, exchanges the code server-side, verifies `/api/v2/me`, encrypts the provider tokens, and returns a callback page.
- `POST /oauth/finalize`: redeems a one-use completion code. The userscript sends its separate client correlation value in the request body; the callback page never receives the session handle or provider tokens.
- `GET /api/v2/beatmapsets/{numericId}`: proxies only the beatmapset metadata route needed by the userscript. The Worker refreshes osu! tokens server-side.
- `POST /oauth/revoke`: revokes the opaque session handle.
- `POST /github/start`: registers a short-lived PKCE state/challenge transaction and returns a Worker continuation URL.
- `GET /github/continue`: validates the transaction, sets a Secure/HttpOnly/SameSite=Lax state cookie, and redirects to GitHub's authorization page.
- `GET /github/callback`: validates the state cookie and pending transaction, then posts only the short-lived authorization code and state to the exact osu! opener.
- `POST /github/token`: validates and consumes the PKCE verifier/challenge pair, exchanges the authorization code using the Worker-only GitHub Client Secret, and verifies the GitHub identity.
- `POST /github/refresh`: rotates expiring GitHub access/refresh tokens using the Worker-only Client Secret.

## Customize the osu! callback page

The page shown after osu! redirects back to the Worker is generated by `callbackPage()` near the top of `worker/src/index.mjs`. Edit its inline CSS, heading, and description there. It currently uses a plain dark-gray background and centered “Please hold ... / We are redirecting you back to osu” text. After editing, deploy with `npx wrangler deploy --config worker/wrangler.toml`.

Keep the nonce-protected script, `postMessage` target origin (`https://osu.ppy.sh`), and restrictive response security headers intact. The page must only return the one-use completion code; never add provider tokens, session handles, authorization codes, or secrets to its HTML or URLs.

The osu! callback posts only a one-use completion code to the opener. The separate GitHub callback posts only the short-lived authorization code and state; the userscript verifies the Worker message origin, exact popup window and state, then sends the code and private PKCE verifier to the Worker in a privileged request body. Neither callback posts provider tokens or a client secret. Sensitive Worker requests use privileged `GM_xmlhttpRequest`, and the Worker rejects ordinary page origins (including osu!'s own origin). The userscript requests Tampermonkey's `@sandbox DOM`; it accepts that explicit mode plus Violentmonkey's default isolated world, and denies raw or unknown execution contexts. Its page-world favourite interceptor is injected separately using privileged `GM_addElement`. If browser COOP behavior severs the opener, the flow fails closed and must be restarted; there is deliberately no token-in-URL fallback.

The Durable Object serializes osu! session requests, coordinates osu! token refresh, stores osu! provider tokens encrypted with AES-GCM, and expires pending osu! and GitHub PKCE transactions. GitHub access/refresh tokens are stored only in native userscript-manager storage; the GitHub Client Secret remains a Cloudflare Worker secret.

Disconnect removes the Worker session and its encrypted tokens. It does not revoke the OAuth grant in the user's osu! account; users can revoke the shared application's authorization from osu!'s Authorized Applications settings if they want to remove that grant too.

## Local checks

From the repository root:

```powershell
npm run check:worker
```

The tests use mocked osu! endpoints and do not need Cloudflare credentials or real OAuth secrets.
