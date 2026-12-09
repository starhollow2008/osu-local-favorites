import { getBeatmapId } from "../data/beatmap-extraction.js";
import { isFavorited } from "../data/storage.js";
import { toggleFavorite } from "../data/toggle-favorite.js";
import { setGuestButtonState } from "./floating-heart.js";

// ═══ Guest-mode fallback heart button ═══
export function addGuestFavoriteButton() {
  if (!/^\/beatmapsets\/\d+/.test(location.pathname)) return;
  if (document.getElementById("osu-local-guest-fav-btn")) return;
  const bmid = getBeatmapId();
  if (!bmid) return;
  if (document.querySelector(
    '[class*="-square-favourite"], [class*="-square-unfavourite"], ' +
    "button[data-orig-title='favourite this beatmap'], button[data-orig-title='unfavourite this beatmap'], " +
    "button[title='favourite this beatmap'], button[title='unfavourite this beatmap']",
  )) return;

  const anchor = document.querySelector(
    ".beatmapset-header__buttons, .beatmapset-header__actions, [class*='beatmapset-header__actions'], " +
    ".beatmapset__header .beatmapset-header__details, .beatmapset__header, .beatmapset-info",
  );
  if (!anchor) return;

  const fav = isFavorited(bmid);
  const btn = document.createElement("button");
  btn.id = "osu-local-guest-fav-btn";
  btn.type = "button";
  btn.className = "btn-osu-big btn-osu-big--beatmapset-header-square btn-osu-big--beatmapset-header-square-favourite";
  btn.innerHTML =
    '<span class="btn-osu-big__content btn-osu-big__content--center"><span class="btn-osu-big__icon">' +
    '<span class="fa fa-fw"><span class="fa-heart"></span></span></span></span>';
  setGuestButtonState(btn, fav);

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    setGuestButtonState(btn, toggleFavorite(bmid, null));
    btn.style.transform = "scale(1.15)";
    btn.style.transition = "transform 0.1s";
    setTimeout(() => { btn.style.transform = "scale(1)"; }, 120);
  });

  anchor.insertBefore(btn, anchor.firstChild);
}
