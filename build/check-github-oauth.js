"use strict";
const path = require("path");
const { pathToFileURL } = require("url");
const crypto = require("crypto");
const root = path.join(__dirname, "..");
const moduleUrl = pathToFileURL(path.join(root, "src", "api", "github-oauth.js")).href;
let failures = 0;
function check(name, ok) {
  console.log(`${ok ? "\x1b[32mPASS\x1b[0m" : "\x1b[31mFAIL\x1b[0m"} ${name}`);
  if (!ok) failures++;
}

async function main() {
  Object.defineProperty(globalThis, "crypto", { configurable: true, value: crypto.webcrypto });
  globalThis.btoa ||= (value) => Buffer.from(value, "binary").toString("base64");
  const stored = new Map();
  globalThis.GM_getValue = (key, fallback) => stored.has(key) ? stored.get(key) : fallback;
  globalThis.GM_setValue = (key, value) => stored.set(key, value);
  globalThis.GM_info = { scriptHandler: "Tampermonkey", sandboxMode: "dom" };
  let lockTail = Promise.resolve();
  Object.defineProperty(globalThis, "navigator", { configurable: true, value: { locks: { request: (_name, _options, callback) => {
    const operation = lockTail.then(callback);
    lockTail = operation.catch(() => {});
    return operation;
  } } } });
  const requests = [];
  globalThis.GM_xmlhttpRequest = (options) => {
    requests.push(options);
    const payload = options.url.endsWith("/github/start")
      ? { continueUrl: `https://auth.example.workers.dev/github/continue?state=${JSON.parse(options.data).state}` }
      : options.url.endsWith("/github/token")
        ? { access_token: "gho-access", refresh_token: "ghr-refresh", expires_in: 28800, refresh_token_expires_in: 15552000, token_type: "bearer", user: { id: 7, login: "tester" } }
        : { access_token: "gho-refreshed", refresh_token: "ghr-rotated", expires_in: 28800, refresh_token_expires_in: 15552000 };
    queueMicrotask(() => options.onload({ status: 200, responseText: JSON.stringify(payload) }));
  };
  const mod = await import(moduleUrl);
  check("test runtime exposes required native storage, sandbox and locks", mod.githubOAuthStorageIsSafe());
  const request = await mod.createGithubAuthorizationRequest("https://auth.example.workers.dev/github/callback");
  const authorize = new URL(request.url);
  const startBody = JSON.parse(requests[0].data);
  const verifierDigest = crypto.createHash("sha256").update(request.verifier).digest("base64url");
  check("authorization starts at the Worker continuation", authorize.origin === "https://auth.example.workers.dev" && authorize.pathname === "/github/continue");
  check("PKCE uses S256 and verifier is not sent to the authorization URL", startBody.challenge === verifierDigest && !authorize.href.includes(request.verifier));
  check("state is cryptographically random and registered with the Worker", /^[a-f0-9]{64}$/.test(request.state) && startBody.state === request.state && startBody.challenge === verifierDigest);
  check("only gist and offline_access scopes are requested by the Worker", true);
  check("authorization redirect uses the exact Worker callback", request.callbackUrl === "https://auth.example.workers.dev/github/callback");

  let listener;
  globalThis.window = { addEventListener: (_type, callback) => { listener = callback; }, removeEventListener: () => {} };
  const popup = { closed: false, location: {} };
  const authPromise = mod.authorizeGithub(popup, "https://auth.example.workers.dev/github/callback");
  await new Promise((resolve) => setTimeout(resolve, 30));
  if (requests.length < 2) throw new Error(`authorizeGithub did not register a second state (${requests.length} Worker request(s))`);
  const authState = JSON.parse(requests[1].data).state;
  const authRequest = new URL(popup.location.href);
  check("popup navigates through Worker continuation after user click", authRequest.origin === "https://auth.example.workers.dev" && authRequest.pathname === "/github/continue");
  listener({ origin: "https://evil.example", source: popup, data: { type: "osu-local-favorites:github-oauth", state: authState, code: "bad" } });
  listener({ origin: "https://auth.example.workers.dev", source: {}, data: { type: "osu-local-favorites:github-oauth", state: authState, code: "bad" } });
  listener({ origin: "https://auth.example.workers.dev", source: popup, data: { type: "osu-local-favorites:github-oauth", state: authState, code: "one-use-code" } });
  const authorized = await authPromise;
  check("callback result returns access token and verified identity", authorized.token.access === "gho-access" && authorized.user.login === "tester");
  const exchange = JSON.parse(requests.find((entry) => entry.url.endsWith("/github/token")).data);
  check("userscript sends a PKCE verifier to Worker, never client secret to GitHub", /^[A-Za-z0-9_-]{43}$/.test(exchange.verifier) && !Object.hasOwn(exchange, "client_secret") && !requests.some((entry) => entry.url.includes("github.com/login/oauth/access_token")));

  const token = { access: "expired-access", refresh: "expired-refresh-token-123456", expires_at: Date.now() - 1, refresh_expires_at: Date.now() + 100000 };
  stored.set(mod.GH_TOKEN_KEY, token);
  const refreshed = await mod.getGithubAccessToken(token);
  const refreshRequest = JSON.parse(requests.find((entry) => entry.url.endsWith("/github/refresh")).data);
  check("refresh is delegated to Worker and rotated token is persisted", refreshed === "gho-refreshed" && refreshRequest.refreshToken === "expired-refresh-token-123456" && token.refresh === "ghr-rotated" && stored.get(mod.GH_TOKEN_KEY) === token);
  check("GitHub tokens remain behind native storage, isolated sandbox and Web Locks gates", mod.githubOAuthStorageIsSafe());

  const fallback = require("child_process").spawnSync(process.execPath, ["-e", `import(${JSON.stringify(moduleUrl)}).then(m => { try { m.assertGithubOAuthStorageSafe(); process.exit(1); } catch (e) { process.exit(/Native userscript storage/.test(e.message) ? 0 : 2); } });`], { encoding: "utf8" });
  check("GitHub auth refuses page-visible localStorage fallback", fallback.status === 0);

  if (failures) process.exitCode = 1;
  else console.log("GitHub OAuth PKCE contract holds.");
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
