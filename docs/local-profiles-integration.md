# osu! local profiles integration

Local Favorites can transfer beatmapset favorites to and from the active profile in
[`osu! local profiles`](https://github.com/starhollow2008/osu-local-profiles).

## Connection

The userscript calls the Local Profiles loopback HTTP API through `GM_xmlhttpRequest`.
It does not use page `fetch`, add CORS to Local Profiles, or expose the profile server
outside the computer. The default address is `http://127.0.0.1:7272`; change the port
in Settings if Local Profiles uses another one. `localhost` input is normalized to the
explicit IPv4 loopback address. Only HTTP loopback addresses are accepted. The app
identity is checked at `/api/app` before data is read or written.

While Settings is open, the userscript checks `/api/app` every five seconds. The status
reflects whether the expected Local Profiles server is currently responding. If it stops,
the status changes to offline but the configured address and automatic-sync preference
are retained; starting the server again changes the status back to connected.

## Transfer

- **Import favorites from Local Profiles** merges its active profile's favorite IDs into
  Local Favorites. Existing local entries are kept; this never removes anything.
- **Send favorites to Local Profiles** adds the Local Favorites IDs to the active profile.
  Existing profile favorites are kept; this never clears or removes anything.
- **Sync favorite changes automatically** sends each later add/remove from Local Favorites
  to the active Local Profiles profile. It is off by default.

Bulk transfers are pinned to the profile that was active when the transfer began, so
switching profiles mid-transfer cannot split the batch across profiles. Automatic single-map
changes target whichever profile is active when each change is made. Local Profiles' own
shared-favorites setting is respected. Transfer does not copy OAuth credentials, Gist tokens,
collections, replays or other profile data. The local
server stores IDs without contacting osu!. Local Profiles queues missing metadata for
background enrichment through its shared outbound request gate. Bulk clear and file/Gist imports are not automatically mirrored; use the
explicit transfer buttons when you want to move those changes.

## API contract

The client checks `GET /api/app` for `app: "osu-local-profiles"`, reads `favoriteIds` from
`GET /api/profile?mode=0`, and writes through `POST /api/favorites`:

```json
{"action":"import","beatmapsetIds":[123,456]}
```

`beatmapsetIds` must contain 1-1000 positive integer IDs. The optional `profileId` pins all
batches to the profile active when the transfer began. The server inserts the IDs in one
transaction and enqueues missing metadata without making an external request. Imports are
idempotent and return `added`, the current `favorites` array and metadata queue counts. The
existing single-ID `add` and `remove` actions are used for automatic changes.

The privileged request permission is limited to loopback hosts. Local Profiles remains
loopback-only and no access token is sent because its current local API has no client
authentication; other local processes already have the same loopback access.
