import { showOsuFavToast } from "./toast.js";

// ═══ Error reporting ═══
const ERROR_TOAST_MIN_GAP_MS = 4000;
let _lastErrorToastAt = 0;

export function reportError(context, err, extra = {}) {
  const name = (err && err.name) || "Error";
  const message = (err && err.message) || String(err);
  const status = extra.status != null ? extra.status : (err && err.status) || null;
  const statusText = extra.statusText != null ? extra.statusText : (err && err.statusText) || null;
  const statusPart = status ? ` (status ${status}${statusText ? " " + statusText : ""})` : "";

  console.error(
    `[osu! Local Favorites] ${context} - ${name}: ${message}${statusPart}`,
    { context, name, message, status, statusText, stack: (err && err.stack) || null, time: new Date().toISOString(), ...extra },
  );

  const now = Date.now();
  if (now - _lastErrorToastAt < ERROR_TOAST_MIN_GAP_MS) return;
  _lastErrorToastAt = now;
  showOsuFavToast(`${context}: ${message}${statusPart} - see console for details`, "20px", { variant: "error", duration: 4000 });
}

const OWN_STACK_MARKERS = [
  "toggleFavorite", "ghApiRequest", "osuApiGetToken", "osuApiTokenRequest",
  "enrichBeatmapData", "showFavoritesPanel", "refreshButtons", "performGistBackup",
];
const looksLikeOwnError = (err) => OWN_STACK_MARKERS.some((n) => ((err && err.stack) || "").includes(n));

window.addEventListener("error", (e) => {
  if (looksLikeOwnError(e.error)) reportError("Uncaught error", e.error || new Error(e.message));
});
window.addEventListener("unhandledrejection", (e) => {
  if (looksLikeOwnError(e.reason)) reportError("Unhandled rejection", e.reason instanceof Error ? e.reason : new Error(String(e.reason)));
});
