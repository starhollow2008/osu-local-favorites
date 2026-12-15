const OSU_AUTHORIZE_URL = "https://osu.ppy.sh/oauth/authorize";
const OSU_TOKEN_URL = "https://osu.ppy.sh/oauth/token";
const OSU_ME_URL = "https://osu.ppy.sh/api/v2/me";
const OSU_API_BASE = "https://osu.ppy.sh/api/v2";
const OSU_ORIGIN = "https://osu.ppy.sh";
const STATE_COOKIE = "olf_oauth_state";
const GITHUB_STATE_COOKIE = "olf_github_oauth_state";
const STATE_TTL_MS = 10 * 60 * 1000;
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const SESSION_ID_PATTERN = /^[a-f0-9]{64}$/;
const CLIENT_STATE_PATTERN = /^[a-f0-9]{64}$/;

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers },
  });
}

function randomHex(bytes = 32) {
  const data = new Uint8Array(bytes);
  crypto.getRandomValues(data);
  return Array.from(data, (value) => value.toString(16).padStart(2, "0")).join("");
}

async function hashHex(value) {
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(value))));
  return Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function base64(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function fromBase64(value) {
  const binary = atob(value);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

function oauthConfigured(env) {
  if (!/^\d+$/.test(String(env.OSU_CLIENT_ID || "")) || !env.OSU_CLIENT_SECRET || !env.AUTH_STORE) return false;
  try { return fromBase64(env.OSU_TOKEN_ENCRYPTION_KEY || "").byteLength === 32; }
  catch (_) { return false; }
}

function githubOAuthConfigured(env) {
  const clientId = String(env.GITHUB_CLIENT_ID || "").trim();
  const secret = String(env.GITHUB_CLIENT_SECRET || "").trim();
  return !!(clientId && !clientId.startsWith("SET_") && secret && !secret.startsWith("SET_"));
}

function base64Url(bytes) {
  return base64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

async function githubTokenRequest(env, fields) {
  const form = new URLSearchParams({
    client_id: String(env.GITHUB_CLIENT_ID),
    client_secret: String(env.GITHUB_CLIENT_SECRET),
    ...fields,
  });
  const fetcher = env.fetchForTest || fetch;
  const response = await fetcher("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
    body: form.toString(),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data || !data.access_token) {
    throw Object.assign(new Error((data && (data.error_description || data.error)) || `GitHub token exchange failed (HTTP ${response.status})`), { status: response.status });
  }
  return data;
}

function safeScriptJson(value) {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function cookieValue(request, name) {
  const cookie = request.headers.get("Cookie") || "";
  for (const part of cookie.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return rest.join("=");
  }
  return "";
}

function clearStateCookie() {
  return `${STATE_COOKIE}=; Path=/oauth/callback; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;
}

function callbackPage(payload) {
  const nonce = randomHex(16);
  const message = safeScriptJson({ type: "olf:osu-oauth-result", ...payload });
  // Keep this deliberately minimal. Customize only the copy/background styling here;
  // retain the nonce-protected script and exact opener target origin.
  const heading = payload.error ? "osu! connection failed" : "Please hold ...";
  const description = payload.error ? "Please close this window and try again." : "We are redirecting you back to osu";
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><title>osu! Local Favorites</title><style>
    *{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#303030;color:#f2f2f2;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:center}
    main{width:100%;max-width:440px}h1{margin:0 0 10px;font-size:20px;font-weight:600;line-height:1.35}p{margin:0;font-size:14px;font-weight:400;line-height:1.5;color:#d0d0d0}
    </style></head><body><main><h1>${heading}</h1><p>${description}</p></main><script nonce="${nonce}">const result=${message};if(window.opener){window.opener.postMessage(result,${JSON.stringify(OSU_ORIGIN)});window.setTimeout(()=>window.close(),350);}</script></body></html>`;
  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
      "Pragma": "no-cache",
      "Referrer-Policy": "no-referrer",
      "X-Content-Type-Options": "nosniff",
      "Cross-Origin-Opener-Policy": "unsafe-none",
      "Content-Security-Policy": `default-src 'none'; script-src 'nonce-${nonce}'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
    },
  });
}

function isUserscriptRequest(request) {
  const origin = request.headers.get("Origin");
  return origin === null || /^(chrome-extension|moz-extension|safari-web-extension):\/\/[a-z0-9._-]+$/i.test(origin);
}

async function storeRequest(env, path, init = {}) {
  const id = env.AUTH_STORE.idFromName("osu-local-favorites-auth-store");
  const stub = env.AUTH_STORE.get(id);
  return stub.fetch(new Request(`https://auth-store.internal${path}`, init));
}

function bearer(request) {
  const value = request.headers.get("Authorization") || "";
  const match = value.match(/^Bearer ([a-f0-9]{64})$/);
  return match ? match[1] : "";
}

async function handleStart(request, env) {
  if (!isUserscriptRequest(request)) return json({ error: "This endpoint is only available to the userscript extension context" }, 403);
  if (!oauthConfigured(env)) {
    return json({ error: "OAuth service is not configured" }, 503);
  }
  const body = await request.json().catch(() => null);
  const clientState = body && body.clientState || "";
  if (!CLIENT_STATE_PATTERN.test(clientState)) return json({ error: "Invalid OAuth client state" }, 400);
  const rateKey = await hashHex(request.headers.get("CF-Connecting-IP") || "unknown");
  const started = await storeRequest(env, "/begin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ clientState, rateKey }),
  });
  const data = await started.json().catch(() => null);
  if (!started.ok || !data || !data.state) return json({ error: (data && data.error) || "Could not start osu! authorization" }, started.status || 503);

  const continueUrl = new URL("/oauth/continue", new URL(request.url).origin);
  continueUrl.searchParams.set("state", data.state);
  return json({ continueUrl: continueUrl.href });
}

async function handleContinue(request, env) {
  if (!oauthConfigured(env)) return json({ error: "OAuth service is not configured" }, 503);
  const url = new URL(request.url);
  const state = url.searchParams.get("state") || "";
  if (!SESSION_ID_PATTERN.test(state)) return json({ error: "Invalid OAuth state" }, 400);
  const checked = await storeRequest(env, "/check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ state }) });
  if (!checked.ok) return new Response("OAuth state expired. Close this window and restart authorization.", { status: 400, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
  const callbackUrl = new URL("/oauth/callback", url.origin).href;
  const authorize = new URL(OSU_AUTHORIZE_URL);
  authorize.search = new URLSearchParams({
    client_id: String(env.OSU_CLIENT_ID),
    redirect_uri: callbackUrl,
    response_type: "code",
    scope: "public identify",
    state,
  }).toString();
  return new Response(null, {
    status: 302,
    headers: {
      Location: authorize.href,
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "Set-Cookie": `${STATE_COOKIE}=${state}; Path=/oauth/callback; Max-Age=600; HttpOnly; Secure; SameSite=Lax`,
    },
  });
}

async function handleCallback(request, env) {
  const url = new URL(request.url);
  const state = url.searchParams.get("state") || "";
  const cookieState = cookieValue(request, STATE_COOKIE);
  if (!SESSION_ID_PATTERN.test(state) || !cookieState || cookieState !== state) {
    return new Response("OAuth state validation failed. Close this window and restart authorization.", {
      status: 400,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "Set-Cookie": clearStateCookie(), "Referrer-Policy": "no-referrer" },
    });
  }

  const oauthError = url.searchParams.get("error");
  let result;
  if (oauthError) {
    const denied = await storeRequest(env, "/deny", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ state, error: oauthError }),
    });
    result = await denied.json().catch(() => ({}));
    result = { error: "Authorization was not approved" };
  } else {
    const code = url.searchParams.get("code") || "";
    if (!code || code.length > 2048) {
      result = { error: "osu! did not return a valid authorization code" };
    } else {
      const completed = await storeRequest(env, "/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ state, code, redirectUri: new URL("/oauth/callback", url.origin).href }),
      });
      const data = await completed.json().catch(() => ({}));
      result = completed.ok
        ? { completionCode: data.completionCode }
        : { error: data.error || "osu! authorization could not be completed" };
    }
  }

  const page = callbackPage(result);
  return new Response(page.body, {
    status: 200,
    headers: {
      ...Object.fromEntries(page.headers),
      "Set-Cookie": clearStateCookie(),
    },
  });
}

async function handleFinalize(request, env) {
  if (!isUserscriptRequest(request)) return json({ error: "This endpoint is only available to the userscript extension context" }, 403);
  const body = await request.json().catch(() => null);
  if (!body || !SESSION_ID_PATTERN.test(body.completionCode || "") || !CLIENT_STATE_PATTERN.test(body.clientState || "")) {
    return json({ error: "Invalid OAuth completion" }, 400);
  }
  const response = await storeRequest(env, "/finalize", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return new Response(response.body, { status: response.status, headers: response.headers });
}

function githubCallbackPage() {
  const nonce = randomHex(16);
  const body = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="referrer" content="no-referrer"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GitHub authorization</title></head><body><p id="status">Returning to osu! Local Favorites…</p><script nonce="${nonce}">
(() => {
  const params = new URLSearchParams(location.search);
  const state = params.get("state") || "";
  const code = params.get("code") || "";
  const error = params.get("error") || "";
  history.replaceState(null, "", "/github/callback");
  if (!/^[a-f0-9]{64}$/.test(state) || (!code && !error) || code.length > 2048) {
    document.getElementById("status").textContent = "Invalid GitHub authorization response. Close this window and try again.";
    return;
  }
  if (!window.opener || window.opener.closed) {
    document.getElementById("status").textContent = "Return to osu! and start GitHub authorization again.";
    return;
  }
  window.opener.postMessage({ type: "osu-local-favorites:github-oauth", state, code, error }, "https://osu.ppy.sh");
  document.getElementById("status").textContent = "Authorization response sent. You can close this window.";
  window.close();
})();
</script></body></html>`;
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "X-Content-Type-Options": "nosniff",
      "Cross-Origin-Opener-Policy": "unsafe-none",
      "Content-Security-Policy": `default-src 'none'; script-src 'nonce-${nonce}'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
    },
  });
}

async function handleGithubCallback(request, env) {
  const url = new URL(request.url);
  const state = url.searchParams.get("state") || "";
  const cookieState = cookieValue(request, GITHUB_STATE_COOKIE);
  if (!/^[a-f0-9]{64}$/.test(state) || !cookieState || cookieState !== state) {
    return new Response("GitHub OAuth state validation failed. Close this window and restart authorization.", {
      status: 400,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "Set-Cookie": `${GITHUB_STATE_COOKIE}=; Path=/github/callback; Max-Age=0; HttpOnly; Secure; SameSite=Lax`, "Referrer-Policy": "no-referrer" },
    });
  }
  const checked = await storeRequest(env, "/github/check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ state }) });
  if (!checked.ok) return new Response("GitHub OAuth state expired or already used.", { status: 400, headers: { "Cache-Control": "no-store", "Set-Cookie": `${GITHUB_STATE_COOKIE}=; Path=/github/callback; Max-Age=0; HttpOnly; Secure; SameSite=Lax` } });
  const page = githubCallbackPage();
  return new Response(page.body, { status: 200, headers: { ...Object.fromEntries(page.headers), "Set-Cookie": `${GITHUB_STATE_COOKIE}=; Path=/github/callback; Max-Age=0; HttpOnly; Secure; SameSite=Lax` } });
}

async function handleGithubStart(request, env) {
  if (!isUserscriptRequest(request)) return json({ error: "Userscript context required" }, 403);
  if (!githubOAuthConfigured(env)) return json({ error: "GitHub OAuth service is not configured" }, 503);
  const body = await request.json().catch(() => null);
  if (!body || !/^[a-f0-9]{64}$/.test(body.state || "") || !/^[A-Za-z0-9_-]{43}$/.test(body.challenge || "")) {
    return json({ error: "Invalid GitHub PKCE request" }, 400);
  }
  const rateKey = await hashHex(request.headers.get("CF-Connecting-IP") || "unknown");
  const response = await storeRequest(env, "/github/begin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, rateKey }) });
  if (!response.ok) return new Response(response.body, { status: response.status, headers: response.headers });
  const continueUrl = new URL("/github/continue", new URL(request.url).origin);
  continueUrl.searchParams.set("state", body.state);
  return json({ continueUrl: continueUrl.href });
}

async function handleGithubContinue(request, env) {
  if (!githubOAuthConfigured(env)) return new Response("GitHub OAuth service is not configured", { status: 503 });
  const url = new URL(request.url);
  const state = url.searchParams.get("state") || "";
  if (!/^[a-f0-9]{64}$/.test(state)) return new Response("Invalid GitHub OAuth state", { status: 400 });
  const checked = await storeRequest(env, "/github/check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ state }) });
  if (!checked.ok) return new Response("GitHub OAuth state expired. Close this window and restart authorization.", { status: 400 });
  const callback = `${url.origin}/github/callback`;
  const authorize = new URL("https://github.com/login/oauth/authorize");
  authorize.search = new URLSearchParams({
    client_id: String(env.GITHUB_CLIENT_ID),
    redirect_uri: callback,
    scope: "gist offline_access",
    state,
    code_challenge: (await checked.json()).challenge,
    code_challenge_method: "S256",
  }).toString();
  return new Response(null, { status: 302, headers: {
    Location: authorize.href,
    "Cache-Control": "no-store",
    "Referrer-Policy": "no-referrer",
    "Set-Cookie": `${GITHUB_STATE_COOKIE}=${state}; Path=/github/callback; Max-Age=600; HttpOnly; Secure; SameSite=Lax`,
  } });
}

async function handleGithubToken(request, env) {
  if (!isUserscriptRequest(request)) return json({ error: "Userscript context required" }, 403);
  if (!githubOAuthConfigured(env)) return json({ error: "GitHub OAuth service is not configured" }, 503);
  const body = await request.json().catch(() => null);
  if (!body || !/^[a-f0-9]{64}$/.test(body.state || "") || typeof body.code !== "string" || !body.code || body.code.length > 2048
    || typeof body.verifier !== "string" || !/^[A-Za-z0-9._~-]{43,128}$/.test(body.verifier)) {
    return json({ error: "Invalid GitHub authorization response" }, 400);
  }
  const response = await storeRequest(env, "/github/consume", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ state: body.state, verifier: body.verifier }) });
  if (!response.ok) return new Response(response.body, { status: response.status, headers: response.headers });
  try {
    const callback = `${new URL(request.url).origin}/github/callback`;
    const tokens = await githubTokenRequest(env, {
      code: body.code,
      redirect_uri: callback,
      code_verifier: body.verifier,
    });
    const fetcher = env.fetchForTest || fetch;
    const userResponse = await fetcher("https://api.github.com/user", { headers: { Authorization: `Bearer ${tokens.access_token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "osu-local-favorites" } });
    const user = await userResponse.json().catch(() => null);
    if (!userResponse.ok) return json({ error: "GitHub identity verification failed", upstreamStatus: userResponse.status, upstreamMessage: typeof user?.message === "string" ? user.message.slice(0, 160) : "GitHub API rejected the identity request" }, 502);
    if (!user || !user.id || typeof user.login !== "string") return json({ error: "GitHub identity verification returned an unexpected response" }, 502);
    return json({ ...tokens, user });
  } catch (error) {
    return json({ error: String(error.message || "GitHub authorization failed").slice(0, 180) }, 400);
  }
}

async function handleGithubRefresh(request, env) {
  if (!isUserscriptRequest(request)) return json({ error: "Userscript context required" }, 403);
  if (!githubOAuthConfigured(env)) return json({ error: "GitHub OAuth service is not configured" }, 503);
  const body = await request.json().catch(() => null);
  if (!body || typeof body.refreshToken !== "string" || body.refreshToken.length < 20 || body.refreshToken.length > 512) {
    return json({ error: "Invalid GitHub refresh request" }, 400);
  }
  try {
    const tokens = await githubTokenRequest(env, { grant_type: "refresh_token", refresh_token: body.refreshToken });
    return json(tokens);
  } catch (error) {
    return json({ error: String(error.message || "GitHub token refresh failed").slice(0, 180) }, 400);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: isUserscriptRequest(request) ? 204 : 403 });
    }

    if (url.pathname === "/oauth/start" && request.method === "POST") return handleStart(request, env);
    if (url.pathname === "/oauth/continue" && request.method === "GET") return handleContinue(request, env);
    if (url.pathname === "/oauth/callback" && request.method === "GET") return handleCallback(request, env);
    if (url.pathname === "/oauth/finalize") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      return handleFinalize(request, env);
    }

    if (url.pathname === "/github/callback") {
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
      return handleGithubCallback(request, env);
    }
    if (url.pathname === "/github/start" && request.method === "POST") return handleGithubStart(request, env);
    if (url.pathname === "/github/continue" && request.method === "GET") return handleGithubContinue(request, env);
    if (url.pathname === "/github/token" && request.method === "POST") return handleGithubToken(request, env);
    if (url.pathname === "/github/refresh" && request.method === "POST") return handleGithubRefresh(request, env);

    if (url.pathname === "/oauth/revoke") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      if (!isUserscriptRequest(request)) return json({ error: "This endpoint is only available to the userscript extension context" }, 403);
      const sessionId = bearer(request);
      if (!sessionId) return json({ error: "Invalid session" }, 401);
      const response = await storeRequest(env, "/revoke", { method: "POST", headers: { Authorization: `Bearer ${sessionId}` } });
      return new Response(response.body, { status: response.status, headers: response.headers });
    }

    const beatmapset = url.pathname.match(/^\/api\/v2\/beatmapsets\/(\d+)$/);
    if (beatmapset) {
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
      if (!isUserscriptRequest(request)) return json({ error: "This endpoint is only available to the userscript extension context" }, 403);
      const sessionId = bearer(request);
      if (!sessionId) return json({ error: "Invalid session" }, 401);
      const response = await storeRequest(env, `/proxy/beatmapsets/${beatmapset[1]}`, {
        method: "GET",
        headers: { Authorization: `Bearer ${sessionId}` },
      });
      return new Response(response.body, { status: response.status, headers: { ...Object.fromEntries(response.headers), "Cache-Control": "no-store" } });
    }

    return json({ error: "Not found" }, 404);
  },
};

export class OAuthStore {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.refreshes = new Map();
    this.sessionQueues = new Map();
  }

  // SQLite-backed Durable Object storage provides real transactions. Never
  // hold one while waiting on osu! network requests.
  async _atomic(callback) {
    const storage = this.state.storage;
    if (typeof storage.transaction !== "function") {
      throw new Error("SQLite-backed Durable Object storage transactions are required");
    }
    return storage.transaction((txn) => callback(txn));
  }

  async _withSessionQueue(sessionId, callback) {
    const previous = this.sessionQueues.get(sessionId) || Promise.resolve();
    const operation = previous.catch(() => {}).then(callback);
    this.sessionQueues.set(sessionId, operation);
    try { return await operation; }
    finally { if (this.sessionQueues.get(sessionId) === operation) this.sessionQueues.delete(sessionId); }
  }

  async _encryptTokens(tokens) {
    const rawKey = fromBase64(this.env.OSU_TOKEN_ENCRYPTION_KEY || "");
    if (rawKey.byteLength !== 32) throw new Error("OSU_TOKEN_ENCRYPTION_KEY must be a base64-encoded 32-byte key");
    const key = await crypto.subtle.importKey("raw", rawKey, "AES-GCM", false, ["encrypt"]);
    const iv = new Uint8Array(12);
    crypto.getRandomValues(iv);
    const ciphertext = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(JSON.stringify(tokens)));
    return { iv: base64(iv), ciphertext: base64(new Uint8Array(ciphertext)) };
  }

  async _decryptTokens(encrypted) {
    const rawKey = fromBase64(this.env.OSU_TOKEN_ENCRYPTION_KEY || "");
    if (rawKey.byteLength !== 32) throw new Error("OSU_TOKEN_ENCRYPTION_KEY is invalid");
    const key = await crypto.subtle.importKey("raw", rawKey, "AES-GCM", false, ["decrypt"]);
    const plaintext = await crypto.subtle.decrypt({ name: "AES-GCM", iv: fromBase64(encrypted.iv) }, key, fromBase64(encrypted.ciphertext));
    return JSON.parse(new TextDecoder().decode(plaintext));
  }

  async _tokenRequest(fields) {
    const form = new URLSearchParams({
      client_id: String(this.env.OSU_CLIENT_ID),
      client_secret: String(this.env.OSU_CLIENT_SECRET),
      ...fields,
    });
    const fetcher = this.env.fetchForTest || fetch;
    const response = await fetcher(OSU_TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
      body: form.toString(),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || !data || !data.access_token) {
      const error = data && (data.error_description || data.error);
      throw Object.assign(new Error(error || `osu! token exchange failed (HTTP ${response.status})`), { status: response.status });
    }
    return data;
  }

  async _verifyUser(accessToken) {
    const fetcher = this.env.fetchForTest || fetch;
    const response = await fetcher(OSU_ME_URL, {
      headers: { Authorization: `Bearer ${accessToken}`, Accept: "application/json" },
      cache: "no-store",
    });
    const user = await response.json().catch(() => null);
    if (!response.ok || !user || !user.id || typeof user.username !== "string") {
      throw new Error("osu! identity verification failed");
    }
    return user;
  }

  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/begin" && request.method === "POST") return this._begin(request);
    if (url.pathname === "/check" && request.method === "POST") return this._check(request);
    if (url.pathname === "/complete" && request.method === "POST") return this._complete(request);
    if (url.pathname === "/finalize" && request.method === "POST") return this._finalize(request);
    if (url.pathname === "/deny" && request.method === "POST") return this._deny(request);
    if (url.pathname === "/github/begin" && request.method === "POST") return this._githubBegin(request);
    if (url.pathname === "/github/check" && request.method === "POST") return this._githubCheck(request);
    if (url.pathname === "/github/consume" && request.method === "POST") return this._githubConsume(request);
    if (url.pathname === "/revoke" && request.method === "POST") return this._revoke(request);
    const proxy = url.pathname.match(/^\/proxy\/beatmapsets\/(\d+)$/);
    if (proxy && request.method === "GET") return this._proxyBeatmapset(request, proxy[1]);
    return json({ error: "Not found" }, 404);
  }

  async _githubBegin(request) {
    const body = await request.json().catch(() => null);
    if (!body || !/^[a-f0-9]{64}$/.test(body.state || "") || !/^[A-Za-z0-9_-]{43}$/.test(body.challenge || "")) {
      return json({ error: "Invalid GitHub PKCE request" }, 400);
    }
    const now = Date.now();
    const created = await this._atomic(async (storage) => {
      if (body.rateKey) {
        if (!/^[a-f0-9]{64}$/.test(body.rateKey)) return { error: "Invalid rate key", status: 400 };
        const rateKey = `rate:github:${body.rateKey}`;
        const rate = await storage.get(rateKey);
        if (rate && rate.nextAllowedAt > now) return { error: "Please wait before starting another GitHub authorization", status: 429 };
        await storage.put(rateKey, { nextAllowedAt: now + 5000, expiresAt: now + 60000 });
      }
      const key = `github-pending:${body.state}`;
      if (await storage.get(key)) return { error: "GitHub authorization state already exists", status: 409 };
      await storage.put(key, { challenge: body.challenge, expiresAt: now + STATE_TTL_MS });
      return { ok: true };
    });
    if (!created.ok) return json({ error: created.error }, created.status);
    if (typeof this.state.storage.setAlarm === "function") await this.state.storage.setAlarm(now + STATE_TTL_MS);
    return json({ ok: true });
  }

  async _githubConsume(request) {
    const body = await request.json().catch(() => null);
    if (!body || !/^[a-f0-9]{64}$/.test(body.state || "") || typeof body.verifier !== "string"
      || !/^[A-Za-z0-9._~-]{43,128}$/.test(body.verifier)) return json({ error: "Invalid GitHub PKCE response" }, 400);
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(body.verifier)));
    const challenge = base64Url(digest);
    const valid = await this._atomic(async (storage) => {
      const key = `github-pending:${body.state}`;
      const pending = await storage.get(key);
      if (!pending || pending.expiresAt <= Date.now() || pending.challenge !== challenge) {
        if (pending && pending.expiresAt <= Date.now()) await storage.delete(key);
        return false;
      }
      await storage.delete(key);
      return true;
    });
    return valid ? json({ ok: true }) : json({ error: "GitHub PKCE state expired, mismatched, or already used" }, 400);
  }

  async _githubCheck(request) {
    const body = await request.json().catch(() => null);
    if (!body || !/^[a-f0-9]{64}$/.test(body.state || "")) return json({ error: "Invalid GitHub OAuth state" }, 400);
    const pending = await this.state.storage.get(`github-pending:${body.state}`);
    if (!pending || pending.expiresAt <= Date.now()) return json({ error: "GitHub OAuth state expired" }, 400);
    return json({ ok: true, challenge: pending.challenge });
  }

  async _cleanupExpired() {
    const now = Date.now();
    let nextExpiry = Infinity;
    for (const prefix of ["pending:", "completion:", "session:", "rate:", "github-pending:"]) {
      const entries = await this.state.storage.list({ prefix });
      for (const [key, value] of entries) {
        if (!value || value.expiresAt <= now) {
          if (prefix === "completion:" && value && value.sessionId) {
            await this.state.storage.delete(`session:${value.sessionId}`);
          }
          await this.state.storage.delete(key);
        } else nextExpiry = Math.min(nextExpiry, value.expiresAt);
      }
    }
    if (Number.isFinite(nextExpiry) && typeof this.state.storage.setAlarm === "function") {
      await this.state.storage.setAlarm(nextExpiry);
    } else if (typeof this.state.storage.deleteAlarm === "function") {
      await this.state.storage.deleteAlarm();
    }
  }

  async alarm() {
    await this._cleanupExpired();
  }

  async _begin(request) {
    const body = await request.json().catch(() => null);
    if (!body || !CLIENT_STATE_PATTERN.test(body.clientState || "")) return json({ error: "Invalid client state" }, 400);
    const now = Date.now();
    const state = randomHex();
    const sessionId = randomHex();
    const created = await this._atomic(async (storage) => {
      if (body.rateKey) {
        if (!/^[a-f0-9]{64}$/.test(body.rateKey)) return { error: "Invalid rate key", status: 400 };
        const rateKey = `rate:${body.rateKey}`;
        const rate = await storage.get(rateKey);
        if (rate && rate.nextAllowedAt > now) {
          return { error: "Please wait before starting another authorization", status: 429, retryAfter: Math.ceil((rate.nextAllowedAt - now) / 1000) };
        }
        await storage.put(rateKey, { nextAllowedAt: now + 5000, expiresAt: now + 60000 });
      }
      await storage.put(`pending:${state}`, { state, sessionId, clientState: body.clientState, expiresAt: now + STATE_TTL_MS });
      return { state };
    });
    if (created.error) return json({ error: created.error }, created.status, created.retryAfter ? { "Retry-After": String(created.retryAfter) } : {});
    if (typeof this.state.storage.setAlarm === "function") await this.state.storage.setAlarm(now + STATE_TTL_MS);
    return json({ state: created.state });
  }

  async _check(request) {
    const body = await request.json().catch(() => null);
    if (!body || !SESSION_ID_PATTERN.test(body.state || "")) return json({ error: "Invalid OAuth state" }, 400);
    const pending = await this.state.storage.get(`pending:${body.state}`);
    if (!pending || pending.expiresAt <= Date.now()) return json({ error: "OAuth state expired" }, 400);
    return json({ ok: true });
  }

  async _complete(request) {
    const body = await request.json().catch(() => null);
    if (!body || !SESSION_ID_PATTERN.test(body.state || "") || typeof body.code !== "string" || !body.code || body.code.length > 2048) {
      return json({ error: "Invalid OAuth callback" }, 400);
    }
    const pending = await this._atomic(async (storage) => {
      const key = `pending:${body.state}`;
      const value = await storage.get(key);
      if (!value || value.expiresAt <= Date.now()) {
        if (value) await storage.delete(key);
        return null;
      }
      // Consume state atomically, before making upstream requests.
      await storage.delete(key);
      return value;
    });
    if (!pending) return json({ error: "OAuth state expired or already used" }, 400);

    try {
      const tokens = await this._tokenRequest({
        grant_type: "authorization_code",
        code: body.code,
        redirect_uri: String(body.redirectUri || ""),
      });
      const user = await this._verifyUser(tokens.access_token);
      const completionCode = randomHex();
      const encrypted = await this._encryptTokens({
        access: tokens.access_token,
        refresh: tokens.refresh_token || "",
        expiresAt: Date.now() + (Number(tokens.expires_in) || 86400) * 1000 - 60000,
      });
      await this._atomic(async (storage) => {
        await storage.put(`session:${pending.sessionId}`, {
          encrypted,
          username: user.username,
          lastRequestAt: 0,
          createdAt: Date.now(),
          expiresAt: Date.now() + SESSION_TTL_MS,
        });
        await storage.put(`completion:${completionCode}`, {
          sessionId: pending.sessionId,
          username: user.username,
          clientState: pending.clientState,
          expiresAt: Date.now() + 60 * 1000,
        });
      });
      if (typeof this.state.storage.setAlarm === "function") await this.state.storage.setAlarm(Date.now() + 60 * 1000);
      return json({ completionCode });
    } catch (error) {
      return json({ error: String(error.message || "osu! authorization failed").slice(0, 180) }, 400);
    }
  }

  async _finalize(request) {
    const body = await request.json().catch(() => null);
    if (!body || !SESSION_ID_PATTERN.test(body.completionCode || "") || !CLIENT_STATE_PATTERN.test(body.clientState || "")) {
      return json({ error: "Invalid OAuth completion" }, 400);
    }
    const completion = await this._atomic(async (storage) => {
      const key = `completion:${body.completionCode}`;
      const value = await storage.get(key);
      if (!value || value.expiresAt <= Date.now() || value.clientState !== body.clientState) {
        if (value && value.expiresAt <= Date.now()) await storage.delete(key);
        return null;
      }
      await storage.delete(key);
      return value;
    });
    if (!completion) return json({ error: "OAuth completion expired or invalid" }, 400);
    if (typeof this.state.storage.setAlarm === "function") await this.state.storage.setAlarm(Date.now() + 60 * 1000);
    return json({ sessionId: completion.sessionId, username: completion.username });
  }

  async _deny(request) {
    const body = await request.json().catch(() => null);
    if (!body || !SESSION_ID_PATTERN.test(body.state || "")) return json({ error: "Invalid OAuth state" }, 400);
    const pending = await this._atomic(async (storage) => {
      const key = `pending:${body.state}`;
      const value = await storage.get(key);
      if (!value || value.expiresAt <= Date.now()) {
        if (value) await storage.delete(key);
        return null;
      }
      await storage.delete(key);
      return value;
    });
    if (!pending) return json({ error: "OAuth state expired or already used" }, 400);
    return json({ clientState: pending.clientState });
  }

  async _revoke(request) {
    const sessionId = bearer(request);
    if (!sessionId) return json({ error: "Invalid session" }, 401);
    return this._withSessionQueue(sessionId, async () => {
      await this._atomic((storage) => storage.delete(`session:${sessionId}`));
      return json({ ok: true });
    });
  }

  async _proxyBeatmapset(request, beatmapsetId) {
    const sessionId = bearer(request);
    if (!sessionId) return json({ error: "Invalid session" }, 401);
    return this._withSessionQueue(sessionId, () => this._proxyBeatmapsetOnce(sessionId, beatmapsetId));
  }

  async _refreshSession(sessionId, force = false) {
    if (this.refreshes.has(sessionId)) return this.refreshes.get(sessionId);
    const operation = (async () => {
      const key = `session:${sessionId}`;
      const session = await this.state.storage.get(key);
      if (!session || session.expiresAt <= Date.now()) throw Object.assign(new Error("Session expired"), { invalid: true });
      let tokens;
      try { tokens = await this._decryptTokens(session.encrypted); }
      catch (_) { throw Object.assign(new Error("Session could not be decrypted"), { invalid: true }); }
      if (!force && tokens.access && Date.now() < tokens.expiresAt) return tokens.access;
      if (!tokens.refresh) throw Object.assign(new Error("osu! session expired; reconnect required"), { invalid: true });
      try {
        const renewed = await this._tokenRequest({ grant_type: "refresh_token", refresh_token: tokens.refresh, scope: "public identify" });
        const rotated = {
          access: renewed.access_token,
          refresh: renewed.refresh_token || tokens.refresh,
          expiresAt: Date.now() + (Number(renewed.expires_in) || 86400) * 1000 - 60000,
        };
        session.encrypted = await this._encryptTokens(rotated);
        await this.state.storage.put(key, session);
        return rotated.access;
      } catch (error) {
        if ([400, 401, 403].includes(error.status)) error.invalid = true;
        throw error;
      }
    })();
    this.refreshes.set(sessionId, operation);
    try { return await operation; }
    finally { this.refreshes.delete(sessionId); }
  }

  async _proxyBeatmapsetOnce(sessionId, beatmapsetId) {
    const key = `session:${sessionId}`;
    const session = await this.state.storage.get(key);
    if (!session || session.expiresAt <= Date.now()) {
      if (session) await this.state.storage.delete(key);
      return json({ error: "Session expired or revoked" }, 401);
    }
    if (session.lastRequestAt && Date.now() - session.lastRequestAt < 1000) {
      return json({ error: "Rate limited" }, 429, { "Retry-After": "1" });
    }
    let accessToken;
    try {
      const tokens = await this._decryptTokens(session.encrypted);
      accessToken = tokens.access && Date.now() < tokens.expiresAt
        ? tokens.access
        : await this._refreshSession(sessionId);
    } catch (error) {
      if (error.invalid) await this.state.storage.delete(key);
      return json({ error: error.invalid ? "osu! session expired or revoked" : "osu! token refresh failed" }, error.invalid ? 401 : 502);
    }

    const latestSession = await this.state.storage.get(key);
    if (!latestSession || latestSession.expiresAt <= Date.now()) return json({ error: "Session expired or revoked" }, 401);
    latestSession.lastRequestAt = Date.now();
    await this.state.storage.put(key, latestSession);
    const fetcher = this.env.fetchForTest || fetch;
    try {
      let upstream = await fetcher(`${OSU_API_BASE}/beatmapsets/${beatmapsetId}`, {
        headers: { Authorization: `Bearer ${accessToken}`, Accept: "application/json" },
        cache: "no-store",
      });
      if (upstream.status === 401) {
        accessToken = await this._refreshSession(sessionId, true);
        upstream = await fetcher(`${OSU_API_BASE}/beatmapsets/${beatmapsetId}`, {
          headers: { Authorization: `Bearer ${accessToken}`, Accept: "application/json" },
          cache: "no-store",
        });
        if (upstream.status === 401) {
          await this.state.storage.delete(key);
          return json({ error: "osu! session expired or revoked" }, 401);
        }
      }
      const headers = new Headers({ "Cache-Control": "no-store" });
      const retryAfter = upstream.headers.get("Retry-After");
      if (retryAfter) headers.set("Retry-After", retryAfter);
      headers.set("Content-Type", upstream.headers.get("Content-Type") || "application/json; charset=utf-8");
      return new Response(upstream.body, { status: upstream.status, headers });
    } catch (error) {
      if (error.invalid) await this.state.storage.delete(key);
      return json({ error: error.invalid ? "osu! session expired or revoked" : "osu! API request failed" }, error.invalid ? 401 : 502);
    }
  }
}
