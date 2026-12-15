import { el, ensurePanelStyles } from "./dom.js";

// ═══ Shared floating popover shell ═══
export function createPopupMenu(anchorEl, id, css) {
  const existing = document.getElementById(id);
  const reopening = existing && existing._anchor === anchorEl;
  if (existing && existing._cleanup) existing._cleanup();
  if (reopening) return null;
  ensurePanelStyles();

  const menu = el("div", { id, cls: "olf-popup", css });
  menu._anchor = anchorEl;

  // Let the anchor's click handler run: it decides whether this same menu
  // should toggle closed or another menu should replace it.
  const dismiss = (e) => { if (!menu.contains(e.target) && !anchorEl.contains(e.target)) cleanup(); };
  const onKey = (e) => { if (e.key === "Escape") cleanup(); };
  function cleanup() {
    menu.remove();
    document.removeEventListener("click", dismiss, true);
    document.removeEventListener("keydown", onKey, true);
    window.removeEventListener("scroll", dismiss, true);
  }
  menu._cleanup = cleanup;

  function show({ alignLeft = false } = {}) {
    document.body.appendChild(menu);
    const rect = anchorEl.getBoundingClientRect();
    const menuRect = menu.getBoundingClientRect();
    let top = rect.bottom + 4;
    if (top + menuRect.height > window.innerHeight) top = Math.max(8, rect.top - menuRect.height - 4);
    const left = alignLeft ? rect.left : rect.right - menuRect.width;
    menu.style.top = top + "px";
    menu.style.left = Math.max(8, Math.min(left, window.innerWidth - menuRect.width - 8)) + "px";
    setTimeout(() => document.addEventListener("click", dismiss, true), 0);
    document.addEventListener("keydown", onKey, true);
    window.addEventListener("scroll", dismiss, true);
  }
  return { menu, cleanup, show };
}
