// ═══ Toast helper ═══
export function showOsuFavToast(msg, rightOffset = "20px", options = {}) {
  if (!document.body) return;
  const isError = options.variant === "error";
  const duration = Number.isFinite(options.duration) ? options.duration : (isError ? 4000 : 2500);
  const t = document.createElement("div");
  Object.assign(t.style, {
    position: "fixed",
    bottom: "20px",
    right: rightOffset,
    zIndex: isError ? "100002" : "100001",
    maxWidth: isError ? "320px" : "none",
    background: isError ? "#2a1414" : "var(--osu-fav-divider)",
    border: isError ? "1px solid #6b2222" : "1px solid var(--osu-fav-border-strong)",
    borderRadius: "4px",
    padding: isError ? "8px 14px" : "7px 14px",
    fontSize: "12px",
    lineHeight: isError ? "1.4" : "normal",
    color: isError ? "#f5b8b8" : "var(--osu-fav-text)",
    boxShadow: "0 2px 8px rgba(0,0,0,.5)",
    pointerEvents: "none",
    transition: "opacity 0.2s ease",
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  });
  t.textContent = isError ? "⚠ Error: " + msg : msg;
  document.body.appendChild(t);
  setTimeout(() => {
    t.style.opacity = "0";
    setTimeout(() => t.remove(), 200);
  }, duration);
}

