import { scheduleAutoBackup } from "../api/osu-api.js";
import { getBeatmapDataFromCard } from "../data/beatmap-extraction.js";
import { addManyToEnrichQueue, ensureEnrichDrainerRunning } from "../data/enrichment.js";
import { getFavorites, setFavorites } from "../data/storage.js";
import { el } from "./dom.js";
import { updateFloatingHeart } from "./floating-heart.js";

// ═══ Copy-all button ("Favourite Beatmaps" + "Most Played Beatmaps") ═══
export function addFavoriteAllButtons() {
  if (!/\/users\//.test(location.pathname)) return;
  addFavoriteAllButton({
    pageId: "beatmaps",
    headingMatch: (t) => t.includes("Favourite") || t.includes("Favorite"),
    gridSelector: ".page-extra__beatmapsets.js-audio--group",
    rowSelector: ".beatmapset-panel, .beatmapsets__item",
  });
  addFavoriteAllButton({
    pageId: "historical",
    headingMatch: (t) => t.includes("Most Played"),
    gridSelector: null,
    rowSelector: ".beatmap-playcount",
  });
}

function addFavoriteAllButton({ pageId, headingMatch, gridSelector, rowSelector }) {
  const container = document.querySelector(`.js-sortable--page[data-page-id="${pageId}"]`);
  const heading = container && [...container.querySelectorAll("h3.title--page-extra-small")].find((h) => headingMatch(h.textContent || ""));
  if (!heading || heading.querySelector(".osu-fav-all-btn")) return;

  const scope = (gridSelector && container.querySelector(gridSelector)) || container;
  const btn = el("button", {
    cls: "osu-fav-all-btn",
    text: "Favorite all",
    css: "margin-left:10px;padding:2px 10px;font-size:11px;background:var(--osu-fav-accent);color:#fff;border:none;border-radius:3px;cursor:pointer;font-weight:600;transform:scale(1);transition:transform 0.1s",
  });

  function clickShowMoreOnce() {
    return new Promise((resolve, reject) => {
      const showMore = scope.querySelector(".show-more-link--profile-page");
      if (!showMore || showMore.offsetParent === null) return resolve();
      const before = scope.querySelectorAll(rowSelector).length;
      let clicked = false, attempts = 0;
      if (!showMore.disabled) { showMore.click(); clicked = true; }

      function check() {
        attempts++;
        const after = scope.querySelectorAll(rowSelector).length;
        const sm = scope.querySelector(".show-more-link--profile-page");
        if (!sm || sm.offsetParent === null || (after > before && !sm.disabled)) return resolve();
        if (attempts > 30) return reject(new Error("Timed out waiting for more beatmaps to load"));
        if (!clicked && !sm.disabled) { sm.click(); clicked = true; }
        setTimeout(check, 400);
      }
      setTimeout(check, 500);
    });
  }

  function loadAllRows() {
    return clickShowMoreOnce().then(() => {
      const sm = scope.querySelector(".show-more-link--profile-page");
      if (sm && sm.offsetParent !== null && !sm.disabled) return loadAllRows();
    });
  }

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    btn.textContent = "Loading all...";
    btn.disabled = true;

    loadAllRows()
      .then(() => {
        const favs = getFavorites(), baseTime = Date.now(), newIds = [];
        let count = 0, alreadyHad = 0;
        scope.querySelectorAll(rowSelector).forEach((row, i) => {
          const data = getBeatmapDataFromCard(row);
          if (!data) return;
          if (favs[data.id]) {
            alreadyHad++;
          } else {
            data.favourited_at = new Date(baseTime - i * 1000).toISOString();
            favs[data.id] = data;
            newIds.push(data.id);
            count++;
          }
        });
        setFavorites(favs);
        updateFloatingHeart();
        scheduleAutoBackup();
        addManyToEnrichQueue(newIds);
        if (newIds.length) ensureEnrichDrainerRunning();
        btn.textContent = `Added ${count}${alreadyHad > 0 ? ", skipped " + alreadyHad : ""}, enriching...`;
      })
      .catch((err) => {
        btn.textContent = "Loading failed";
        btn.title = err?.message || "Unable to load all beatmaps";
      })
      .then(() => {
        setTimeout(() => {
          btn.textContent = "Favorite all";
          btn.title = "";
          btn.disabled = false;
        }, 3500);
      });
  });

  heading.appendChild(btn);
}
