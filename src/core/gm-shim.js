// ═══ GM storage compatibility shim ═══
const _nativeGM_getValue = typeof globalThis.GM_getValue === "function" ? globalThis.GM_getValue : null;
const _nativeGM_setValue = typeof globalThis.GM_setValue === "function" ? globalThis.GM_setValue : null;
const _nativeGM_addElement = typeof globalThis.GM_addElement === "function" ? globalThis.GM_addElement : null;
export const _GM_FALLBACK_LS_KEY = "__osu_local_favorites_gm_fallback__";
export const _GM_CROSS_TAB_SYNC_KEY = "__osu_local_favorites_cross_tab_sync__";
export const _GM_CROSS_TAB_CHANNEL = "osu-local-favorites-cross-tab";

let _crossTabChannel = null;
function emitGMChange(key) {
  try {
    if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("osu-local-favorites:gm-change", { detail: { key: key == null ? null : String(key) } }));
  } catch (_) {}
}
try {
  if (typeof BroadcastChannel === "function") {
    _crossTabChannel = new BroadcastChannel(_GM_CROSS_TAB_CHANNEL);
    if (typeof _crossTabChannel.unref === "function") _crossTabChannel.unref();
    _crossTabChannel.addEventListener("message", (event) => emitGMChange(event?.data?.key));
  }
} catch (_) {}

let _lsCache = null;
if (typeof window !== "undefined" && window.addEventListener) {
  window.addEventListener("storage", (e) => {
    if (e.key === _GM_FALLBACK_LS_KEY) {
      _lsCache = null;
      emitGMChange(null);
    }
  });
}

function _lsCacheGet() {
  if (_lsCache === null) {
    try {
      const raw = localStorage.getItem(_GM_FALLBACK_LS_KEY);
      _lsCache = raw ? JSON.parse(raw) : {};
    } catch (_) {
      _lsCache = {};
    }
  }
  return _lsCache;
}

const _gmStorageWorks = (() => {
  if (!_nativeGM_getValue || !_nativeGM_setValue) return false;
  try {
    const k = "__osu_local_favorites_probe__", v = "ok-" + Date.now();
    _nativeGM_setValue(k, v);
    return _nativeGM_getValue(k, null) === v;
  } catch (_) {
    return false;
  }
})();

export const gmStorageIsNative = () => _gmStorageWorks;
export const gmSandboxIsIsolated = () => {
  const info = globalThis.GM_info;
  if (!info) return false;
  const mode = String(info.sandboxMode || "").toLowerCase();
  const handler = String(info.scriptHandler || "").toLowerCase();
  // Tampermonkey defaults to the page world when @sandbox is omitted or
  // unsupported. Require its explicit DOM sandbox instead of guessing.
  if (handler === "tampermonkey") return mode === "dom";
  // Violentmonkey executes granted userscripts in an isolated content world
  // by default. Greasemonkey 4 uses a different async GM API/storage model and
  // is not supported by this synchronous-storage application.
  if (handler === "violentmonkey") return mode !== "raw";
  return false;
};

export function GM_addElement(tagName, attributes = {}) {
  if (_nativeGM_addElement) {
    try {
      const injected = _nativeGM_addElement(tagName, attributes);
      if (injected) return injected;
    } catch (_) {}
  }
  const element = document.createElement(tagName);
  for (const [key, value] of Object.entries(attributes || {})) {
    if (key === "textContent") element.textContent = String(value);
    else if (key in element) element[key] = value;
    else element.setAttribute(key, String(value));
  }
  (document.head || document.documentElement || document.body).appendChild(element);
  return element;
}

export function GM_getValue(key, defaultValue) {
  if (_gmStorageWorks) {
    const v = _nativeGM_getValue(key, defaultValue);
    return v === undefined ? defaultValue : v;
  }
  const all = _lsCacheGet();
  return key in all ? all[key] : defaultValue;
}

export function GM_setValue(key, value) {
  if (_gmStorageWorks) {
    _nativeGM_setValue(key, value);
    signalGMChange(key);
    emitGMChange(key);
    return;
  }
  const all = _lsCacheGet();
  all[key] = value;
  try { localStorage.setItem(_GM_FALLBACK_LS_KEY, JSON.stringify(all)); } catch (_) {}
  emitGMChange(key);
}

export function signalGMChange(key) {
  if (!_gmStorageWorks) return;
  const msg = { key: String(key), ts: Date.now(), nonce: Math.random().toString(36).slice(2) };
  try { if (_crossTabChannel) _crossTabChannel.postMessage(msg); } catch (_) {}
  try { localStorage.setItem(_GM_CROSS_TAB_SYNC_KEY, `${msg.key}|${msg.ts}|${msg.nonce}`); } catch (_) {}
}

if (!_gmStorageWorks) {
  console.warn("[osu-local-favorites] GM storage unavailable - falling back to localStorage");
}
