// Public endpoint for the shared osu! OAuth broker.
export const OSU_OAUTH_WORKER_URL = "https://osu-local-favorites-auth.local-favorites-auth.workers.dev";

export function osuOAuthWorkerIsConfigured() {
  try {
    const url = new URL(OSU_OAUTH_WORKER_URL);
    return url.protocol === "https:" && url.hostname === "osu-local-favorites-auth.local-favorites-auth.workers.dev";
  } catch (_) {
    return false;
  }
}
