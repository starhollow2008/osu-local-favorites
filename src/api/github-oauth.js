import { GM_getValue, GM_setValue, gmSandboxIsIsolated, gmStorageIsNative } from "../core/gm-shim.js";
import { OSU_OAUTH_WORKER_URL } from "./auth-config.js";

export const GH_TOKEN_KEY = "osu_github_token";
export const GH_OAUTH_SCOPE = "gist offline_access";
export const GH_OAUTH_CALLBACK_URL = `${OSU_OAUTH_WORKER_URL}/github/callback`;
const AUTHORIZE_URL = "https://github.com/login/oauth/authorize";
const pendingAuthorizations = new Map();
const refreshOperations = new Map();

function randomVerifier() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return base64Url(bytes);
}

function base64Url(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

async function challengeFor(verifier) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
  return base64Url(new Uint8Array(digest));
}

function randomState() {
  return Array.from(crypto.getRandomValues(new Uint8Array(32)), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function githubWorkerRequest(path, body) {
  return new Promise((resolve, reject) => {
    if (typeof GM_xmlhttpRequest !== "function") return reject(new Error("GM_xmlhttpRequest is unavailable"));
    GM_xmlhttpRequest({
      method: "POST",
      url: OSU_OAUTH_WORKER_URL + path,
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      data: JSON.stringify(body),
      timeout: 15000,
      onload(response) {
        let payload;
        try { payload = JSON.parse(response.responseText || "{}"); }
        catch (_) { reject(new Error("GitHub returned an invalid response")); return; }
        if (response.status < 200 || response.status >= 300 || payload.error) {
          reject(Object.assign(new Error(payload.error_description || payload.message || payload.error || `OAuth Worker error ${response.status}`), { status: response.status, error: payload.error }));
          return;
        }
        resolve(payload);
      },
      onerror: () => reject(Object.assign(new Error("Network error contacting GitHub"), { status: 0 })),
      ontimeout: () => reject(Object.assign(new Error("GitHub request timed out"), { status: 0 })),
    });
  });
}

function tokenRecordFromResponse(response) {
  if (!response.access_token) throw new Error("GitHub did not return an access token");
  if (!response.refresh_token && !response.expires_in) return response.access_token;
  const now = Date.now();
  return {
    access: response.access_token,
    refresh: response.refresh_token || "",
    expires_at: response.expires_in ? now + Number(response.expires_in) * 1000 : 0,
    refresh_expires_at: response.refresh_token_expires_in ? now + Number(response.refresh_token_expires_in) * 1000 : 0,
    token_type: response.token_type || "bearer",
  };
}

export function githubOAuthStorageIsSafe() {
  return gmStorageIsNative() && gmSandboxIsIsolated()
    && !!(globalThis.navigator && globalThis.navigator.locks && typeof globalThis.navigator.locks.request === "function");
}

export function assertGithubOAuthStorageSafe() {
  if (!gmStorageIsNative()) throw new Error("Native userscript storage is required for GitHub OAuth tokens");
  if (!gmSandboxIsIsolated()) throw new Error("An isolated userscript sandbox is required for GitHub OAuth");
  if (!globalThis.navigator || !globalThis.navigator.locks || typeof globalThis.navigator.locks.request !== "function") {
    throw new Error("The browser Web Locks API is required for safe cross-tab GitHub token refresh");
  }
}

export function withGithubGistBackupLock(callback) {
  assertGithubOAuthStorageSafe();
  return globalThis.navigator.locks.request("osu-local-favorites:github-gist-backup", { mode: "exclusive" }, callback);
}

export async function createGithubAuthorizationRequest(callbackUrl = GH_OAUTH_CALLBACK_URL) {
  const callback = new URL(callbackUrl);
  if (callback.protocol !== "https:" || callback.hostname.includes("your_subdomain")) {
    throw new Error("Configure the Cloudflare Worker URL before connecting GitHub");
  }
  const verifier = randomVerifier();
  const state = randomState();
  const challenge = await challengeFor(verifier);
  const started = await githubWorkerRequest("/github/start", { state, challenge });
  const continueUrl = new URL(started.continueUrl);
  if (continueUrl.origin !== callback.origin || continueUrl.pathname !== "/github/continue" || continueUrl.searchParams.get("state") !== state) {
    throw new Error("OAuth Worker returned an unexpected authorization URL");
  }
  return { url: continueUrl.href, state, verifier, callbackUrl: callback.href, callbackOrigin: callback.origin };
}

function withGithubRefreshLock(callback) {
  assertGithubOAuthStorageSafe();
  return globalThis.navigator.locks.request("osu-local-favorites:github-token-refresh", { mode: "exclusive" }, callback);
}

/** Starts Authorization Code + PKCE. The caller must synchronously open a popup in its click handler. */
export async function authorizeGithub(popup, callbackUrl = GH_OAUTH_CALLBACK_URL) {
  assertGithubOAuthStorageSafe();
  if (!popup || popup.closed) throw new Error("GitHub authorization popup was blocked");
  const request = await createGithubAuthorizationRequest(callbackUrl);
  const { verifier, state, callbackOrigin } = request;

  return new Promise((resolve, reject) => {
    const expiresAt = Date.now() + 10 * 60 * 1000;
    const cleanup = () => {
      window.removeEventListener("message", onMessage);
      clearInterval(closeCheck);
      pendingAuthorizations.delete(state);
    };
    const onMessage = async (event) => {
      const pending = pendingAuthorizations.get(state);
      if (!pending || event.origin !== callbackOrigin || event.source !== popup) return;
      const message = event.data;
      if (!message || message.type !== "osu-local-favorites:github-oauth" || message.state !== state) return;
      cleanup();
      if (message.error) return reject(new Error(message.error === "access_denied" ? "GitHub authorization was denied" : "GitHub authorization failed"));
      if (typeof message.code !== "string" || !message.code || message.code.length > 2048) return reject(new Error("GitHub returned an invalid authorization code"));
      try {
        const response = await githubWorkerRequest("/github/token", { state, code: message.code, verifier });
        resolve({ token: tokenRecordFromResponse(response), user: response.user });
      } catch (error) { reject(error); }
    };
    const closeCheck = setInterval(() => {
      if (popup.closed || Date.now() >= expiresAt) {
        cleanup();
        reject(new Error(popup.closed ? "GitHub authorization was cancelled" : "GitHub authorization expired"));
      }
    }, 500);
    pendingAuthorizations.set(state, { popup, expiresAt });
    window.addEventListener("message", onMessage);
    try { popup.location.href = request.url; }
    catch (error) { cleanup(); reject(error); }
  });
}

/** Refresh an expiring OAuth token; legacy PAT strings remain supported for existing installs. */
export async function refreshGithubToken(token) {
  assertGithubOAuthStorageSafe();
  if (typeof token === "string") return token;
  if (!token || typeof token !== "object" || typeof token.access !== "string") throw new TypeError("GitHub token must be a PAT string or an OAuth token record");
  if (!token.refresh) {
    if (token.expires_at && Date.now() >= token.expires_at - 60000) throw new Error("GitHub access token expired without a refresh token; reconnect GitHub");
    return token.access;
  }
  if (!token.expires_at || Date.now() < token.expires_at - 60000) return token;
  if (token.refresh_expires_at && Date.now() >= token.refresh_expires_at) throw new Error("GitHub refresh token expired; reconnect GitHub");
  const refreshKey = token.refresh;
  if (refreshOperations.has(refreshKey)) {
    const latest = await refreshOperations.get(refreshKey);
    if (typeof latest === "string") return latest;
    Object.assign(token, latest);
    return token;
  }
  const operation = withGithubRefreshLock(async () => {
    const stored = GM_getValue(GH_TOKEN_KEY, token);
    if (typeof stored === "string") return stored;
    const current = stored && typeof stored === "object" ? stored : token;
    Object.assign(token, current);
    if (!current.refresh) return current.access;
    if (!current.expires_at || Date.now() < current.expires_at - 60000) return current;
    if (current.refresh_expires_at && Date.now() >= current.refresh_expires_at) throw new Error("GitHub refresh token expired; reconnect GitHub");
    const response = await githubWorkerRequest("/github/refresh", { refreshToken: current.refresh });
    const refreshed = tokenRecordFromResponse(response);
    if (typeof refreshed === "string") return refreshed;
    Object.assign(token, refreshed);
    GM_setValue(GH_TOKEN_KEY, token);
    return token;
  });
  refreshOperations.set(refreshKey, operation);
  try {
    const latest = await operation;
    if (typeof latest === "string") return latest;
    Object.assign(token, latest);
    return token;
  } finally { refreshOperations.delete(refreshKey); }
}

export async function getGithubAccessToken(token) {
  const usable = await refreshGithubToken(token);
  if (typeof usable === "string") return usable;
  if (!usable || typeof usable.access !== "string") throw new Error("GitHub access token is unavailable");
  return usable.access;
}
