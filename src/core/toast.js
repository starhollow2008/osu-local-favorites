import { el, ensurePanelStyles } from "../ui/dom.js";

// ═══ Toast helper ═══
export function showOsuFavToast(msg, rightOffset = "20px", options = {}) {
  if (!document.body) return;
  ensurePanelStyles();
  const isError = options.variant === "error";
  const duration = Number.isFinite(options.duration) ? options.duration : (isError ? 4000 : 2500);
  const t = el("div", {
    cls: isError ? "olf-toast olf-toast--err" : "olf-toast",
    css: `right:${rightOffset}`,
    text: isError ? "⚠ Error: " + msg : msg,
  });
  document.body.appendChild(t);
  setTimeout(() => {
    t.style.opacity = "0";
    setTimeout(() => t.remove(), 200);
  }, duration);
}
