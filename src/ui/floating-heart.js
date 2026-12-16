import { reportError } from "../core/errors.js";
import { GM_getValue, GM_setValue } from "../core/gm-shim.js";
import { getBeatmapId, resolveBeatmapContext } from "../data/beatmap-extraction.js";
import { isFavButton } from "../data/favorite-detection.js";
import { isFavorited } from "../data/storage.js";
import { toggleFavorite } from "../data/toggle-favorite.js";
import { showFavoritesPanel } from "./main-panel.js";
import { heartIcon } from "./theme.js";

// ═══ Floating heart, native heart visuals & click interception ═══
const IND_POS_KEY = "osu_fav_ind_pos";

export function updateHeartVisual(node, isFav) {
  const heart = node.querySelector(".fa-heart");
  if (heart) {
    heart.classList.toggle("fa-regular", !isFav);
    heart.classList.toggle("fa-solid", isFav);
  }
  if (heart) {
    heart.style.color = "var(--osu-fav-heart-color)";
    heart.setAttribute("data-osu-fav-active", isFav ? "1" : "0");
  }
  node.setAttribute("aria-pressed", isFav ? "true" : "false");
  node.setAttribute("data-osu-fav-active", isFav ? "1" : "0");

  if ((node.className || "").toString().includes("beatmapset-panel__menu-item")) {
    node.classList.toggle("beatmapset-panel__menu-item--disabled", false);
    node.style.color = isFav ? "var(--osu-fav-heart-color)" : "";
    node.style.cursor = "pointer";
    if (isFav) node.removeAttribute("data-orig-title");
    node.title = isFav ? "Remove from local favorites" : "Add to local favorites";
  }
}

export function setGuestButtonState(btn, fav) {
  const heart = btn.querySelector(".fa-heart");
  if (heart) {
    heart.classList.toggle("fa-regular", !fav);
    heart.classList.toggle("fa-solid", fav);
    heart.style.color = "var(--osu-fav-heart-color)";
  }
  btn.setAttribute("data-orig-title", fav ? "remove from local favorites" : "save to local favorites");
}

function indApplyVisual(ind, fav, dragging) {
  ind.style.setProperty("background-color", "var(--osu-fav-floating-button-bg, var(--osu-fav-panel-bg))", "important");
  if (ind._lastFav === fav && ind._lastDragging === dragging) return;
  ind._lastFav = fav;
  ind._lastDragging = dragging;
  ind.innerHTML = heartIcon(fav);
  ind.style.border = `1px solid var(${fav ? "--osu-fav-accent" : "--osu-fav-border"})`;
  ["box-shadow", "filter", "text-shadow"].forEach((p) => ind.style.setProperty(p, "none", "important"));
  ind.style.opacity = dragging ? "0.85" : "";
}

export function ensureHeartIndicator() {
  if (document.getElementById("osu-local-fav-ind")) return;
  // The floating indicator exists before the panel is opened, so it cannot
  // depend on the panel stylesheet's lazy Font Awesome @import.
  if (!document.getElementById("osu-fav-font-awesome")) {
    const fontAwesome = document.createElement("link");
    fontAwesome.id = "osu-fav-font-awesome";
    fontAwesome.rel = "stylesheet";
    fontAwesome.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css";
    document.head.appendChild(fontAwesome);
  }
  const ind = document.createElement("div");
  ind.id = "osu-local-fav-ind";
  ind.title = "View local favorites (hold + drag to move)";
  Object.assign(ind.style, {
    position: "fixed", bottom: "40px", right: "100px", zIndex: "99999", width: "42px", height: "42px",
    borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
    transition: "border-color 0.15s ease, opacity 0.15s ease", userSelect: "none", touchAction: "none",
  });

  try {
    const saved = GM_getValue(IND_POS_KEY, null);
    if (saved && typeof saved.right === "number" && typeof saved.bottom === "number") {
      ind.style.right = Math.min(Math.max(0, saved.right), Math.max(0, window.innerWidth - 46)) + "px";
      ind.style.bottom = Math.min(Math.max(0, saved.bottom), Math.max(0, window.innerHeight - 46)) + "px";
    }
  } catch (_) {}

  let pressTimer = null, dragging = false, dragMoved = false, suppressClick = false;
  let startX = 0, startY = 0, startRight = 0, startBottom = 0;

  ind.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    dragging = dragMoved = suppressClick = false;
    startX = e.clientX;
    startY = e.clientY;
    startRight = parseFloat(ind.style.right) || 100;
    startBottom = parseFloat(ind.style.bottom) || 40;
    pressTimer = setTimeout(() => {
      dragging = suppressClick = true;
      ind.setPointerCapture(e.pointerId);
      indApplyVisual(ind, isFavorited(getBeatmapId()), true);
    }, 250);
    e.preventDefault();
  });

  ind.addEventListener("pointermove", (e) => {
    if (!dragging) {
      if (pressTimer && Math.hypot(e.clientX - startX, e.clientY - startY) > 6) {
        clearTimeout(pressTimer);
        pressTimer = null;
      }
      return;
    }
    dragMoved = true;
    ind.style.right = Math.min(Math.max(0, startRight - (e.clientX - startX)), Math.max(0, window.innerWidth - ind.offsetWidth)) + "px";
    ind.style.bottom = Math.min(Math.max(0, startBottom - (e.clientY - startY)), Math.max(0, window.innerHeight - ind.offsetHeight)) + "px";
  });

  const endPress = () => {
    if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; }
    if (!dragging) return;
    dragging = false;
    indApplyVisual(ind, isFavorited(getBeatmapId()), false);
    if (dragMoved) {
      GM_setValue(IND_POS_KEY, { right: parseFloat(ind.style.right) || 0, bottom: parseFloat(ind.style.bottom) || 0 });
      suppressClick = true;
    }
  };
  ind.addEventListener("pointerup", endPress);
  ind.addEventListener("pointercancel", endPress);
  ind.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (suppressClick) { suppressClick = false; return; }
    showFavoritesPanel();
  });

  document.body.appendChild(ind);
  indApplyVisual(ind, (() => { const b = getBeatmapId(); return b ? isFavorited(b) : false; })(), false);
}

function updateGuestButtonVisual() {
  const btn = document.getElementById("osu-local-guest-fav-btn");
  const bmid = btn && getBeatmapId();
  if (bmid) setGuestButtonState(btn, isFavorited(bmid));
}

export function updateFloatingHeart() {
  const ind = document.getElementById("osu-local-fav-ind");
  if (!ind) return;
  const bmid = getBeatmapId();
  indApplyVisual(ind, bmid ? isFavorited(bmid) : false, false);
  updateGuestButtonVisual();
}

const isLocalProfilesHost = typeof location !== "undefined" && location.protocol === "http:" && ["localhost", "127.0.0.1"].includes(location.hostname);
if (!isLocalProfilesHost) document.addEventListener("click", (e) => {
  if (e.target.closest("#osu-local-fav-panel, #osu-fav-dl-menu")) return;
  const button = e.target.closest("button, a, span.beatmapset-panel__menu-item");
  if (!button || !isFavButton(button)) return;

  e.preventDefault();
  e.stopPropagation();
  e.stopImmediatePropagation();

  try {
    const ctx = resolveBeatmapContext(button);
    if (!ctx.beatmapId) return;
    updateHeartVisual(button, toggleFavorite(ctx.beatmapId, ctx.card));
    button.style.transform = "scale(1.2)";
    button.style.transition = "transform 0.1s ease";
    setTimeout(() => { button.style.transform = "scale(1)"; }, 120);
  } catch (err) {
    reportError("Toggle favorite", err);
  }
}, true);

export function refreshButtons() {
  if (!getBeatmapId() && !document.querySelector(".beatmapset-panel, .beatmapset-panel__menu-item")) return;
  document.querySelectorAll("button, span.beatmapset-panel__menu-item").forEach((btn) => {
    if (btn.dataset.osuFavChecked) return;
    if (btn.closest("#osu-local-fav-panel, #osu-fav-dl-menu, #osu-local-fav-ind")) return;
    if (!isFavButton(btn)) return;
    const ctx = resolveBeatmapContext(btn);
    if (!ctx.beatmapId) return;
    btn.dataset.osuFavChecked = "1";
    btn.dataset.osuFavId = String(ctx.beatmapId);
    updateHeartVisual(btn, isFavorited(ctx.beatmapId));
    if (btn.tagName === "SPAN") {
      btn.style.cursor = "pointer";
      btn.style.opacity = "1";
      btn.style.pointerEvents = "auto";
    }
  });
}

export function clearFavoritesPanelAudio() {
  const audio = window._osuFavAudio;
  if (!audio) return;
  Object.assign(audio, {
    _activeBtn: null, _activeBar: null, _activeDim: null,
    _npBar: null, _npTitle: null, _npArtist: null, _npPlayBtn: null, _npProgressBar: null, _queueAdvance: null,
  });
}

export function resyncFavoriteButtons() {
  document.querySelectorAll("[data-osu-fav-id]").forEach((btn) => {
    if (btn.dataset.osuFavId) updateHeartVisual(btn, isFavorited(btn.dataset.osuFavId));
  });
  updateFloatingHeart();
  updateGuestButtonVisual();
}

export function invalidateButtonMarkers() {
  document.querySelectorAll("[data-osu-fav-checked]").forEach((btn) => {
    btn.removeAttribute("data-osu-fav-checked");
    btn.removeAttribute("data-osu-fav-id");
  });
}
