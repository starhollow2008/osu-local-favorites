// ═══ Cross-page request gate (leader-elected) ═══
const POOL_CHANNEL_NAME = "osu-local-favorites-api-pool";
const POOL_LOCK_NAME = "osu-lof-api-leader";
const RPC_TIMEOUT_MS = 30000;
const RPC_TIMEOUT_RECENT_429_MS = 65000;
const RPC_PROBE_MS = 3000;

let _channel = null;
let _isLeader = false;
const _pending = new Map();
let _leaderExecute = null;
let _electionStarted = false;
const _pageId = Math.random().toString(36).slice(2) + Date.now().toString(36);
let _leaderSeenId = "";

function channel() {
  if (_channel || typeof BroadcastChannel !== "function") return _channel;
  try {
    _channel = new BroadcastChannel(POOL_CHANNEL_NAME);
    if (typeof _channel.unref === "function") _channel.unref();
    _channel.addEventListener("message", _onPoolMessage);
  } catch (_) {
    _channel = null;
  }
  return _channel;
}

function _onPoolMessage(e) {
  const msg = e && e.data;
  if (!msg || typeof msg !== "object") return;
  if (msg.kind === "req") {
    if (!_isLeader || !_leaderExecute) return;
    const reply = (payload) => {
      try { _channel.postMessage({ kind: "res", id: msg.id, to: msg.from, payload }); } catch (_) {}
    };
    Promise.resolve()
      .then(() => _leaderExecute(msg.path))
      .then(
        (data) => reply({ ok: true, data }),
        (err) => reply({ ok: false, error: String((err && err.message) || err), rateLimited: !!(err && err.rateLimited) }),
      );
  } else if (msg.kind === "res") {
    const entry = _pending.get(msg.id);
    if (!entry || msg.to !== _pageId) return;
    clearTimeout(entry.timer);
    _pending.delete(msg.id);
    if (msg.payload && msg.payload.ok) entry.resolve(msg.payload.data);
    else {
      const err = new Error((msg.payload && msg.payload.error) || "api pool rpc failed");
      if (msg.payload && msg.payload.rateLimited) err.rateLimited = true;
      entry.reject(err);
    }
  } else if (msg.kind === "hello") {
    if (!_isLeader && msg.from !== _pageId) _leaderSeenId = msg.from;
  }
}

function tryBecomeLeader(execute) {
  if (_electionStarted || !channel()) return;
  _electionStarted = true;
  if (typeof navigator === "undefined" || !navigator.locks || typeof navigator.locks.request !== "function") return;
  try {
    navigator.locks.request(POOL_LOCK_NAME, { ifAvailable: true }, (lock) => {
      if (!lock) return;
      _isLeader = true;
      _leaderSeenId = _pageId;
      _leaderExecute = execute;
      return new Promise(() => {});
    }).catch(() => {});
  } catch (_) {}
}

export function requestViaPool(path, execute, hint) {
  const ch = !_isLeader ? channel() : null;
  if (!ch) return Promise.resolve(null);
  const timeoutMs = !_leaderSeenId ? RPC_PROBE_MS : (hint && hint.rateLimited ? RPC_TIMEOUT_RECENT_429_MS : RPC_TIMEOUT_MS);
  const id = Math.random().toString(36).slice(2) + Date.now().toString(36);
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      if (!_pending.delete(id)) return;
      if (!_isLeader) {
        const prev = _leaderSeenId;
        _electionStarted = false;
        _leaderSeenId = "";
        tryBecomeLeader(execute);
        _leaderSeenId = _leaderSeenId || prev;
      }
      resolve(null);
    }, timeoutMs);
    _pending.set(id, {
      resolve,
      reject: (err) => resolve(err && err.rateLimited ? err : null),
      timer,
    });
    try {
      ch.postMessage({ kind: "req", id, from: _pageId, path });
    } catch (_) {
      clearTimeout(timer);
      _pending.delete(id);
      resolve(null);
    }
  });
}

export function announceLeadership() {
  const ch = channel();
  if (!_isLeader || !ch) return;
  try { ch.postMessage({ kind: "hello", from: _pageId }); } catch (_) {}
}

export function registerPool(execute) {
  tryBecomeLeader(execute);
}
