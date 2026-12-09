import { getBeatmapId, resolveBeatmapContext } from "../data/beatmap-extraction.js";
import { MIRRORS, isMirrorEnabled } from "../data/mirrors.js";

// ═══ Guest downloads & mirror buttons ═══
function makeBeatmapBigLink(href, top, bottom, extraClass = "", newTab = false) {
  const a = document.createElement("a");
  a.className = "btn-osu-big btn-osu-big--beatmapset-header " + extraClass;
  a.href = href;
  if (newTab) {
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("data-turbolinks", "false");
  }
  a.innerHTML =
    `<span class="btn-osu-big__content"><span class="btn-osu-big__left">` +
    `<span class="btn-osu-big__text-top">${top}</span>` +
    (bottom ? `<span class="btn-osu-big__text-bottom">${bottom}</span>` : "") +
    `</span><span class="btn-osu-big__icon"><span class="fa fa-fw"><span class="fas fa-download"></span></span></span></span>`;
  return a;
}

export function enableGuestDownloads() {
  document.querySelectorAll("span.beatmapset-panel__menu-item").forEach((span) => {
    if (span.dataset.osuDlFixed) return;
    const title = (span.getAttribute("data-orig-title") || span.getAttribute("title") || "").toLowerCase();
    if (!span.querySelector(".fa-file-download, .fa-download") && !title.includes("download") && !title.includes("sign in before downloading")) return;
    const ctx = resolveBeatmapContext(span);
    if (!ctx.beatmapId) return;

    const a = document.createElement("a");
    a.className = "beatmapset-panel__menu-item";
    a.href = `https://osu.ppy.sh/beatmapsets/${ctx.beatmapId}/download`;
    a.setAttribute("data-orig-title", "download with video");
    a.title = "download with video";
    ["data-hasqtip", "aria-describedby"].forEach((attr) => {
      const v = span.getAttribute(attr);
      if (v) a.setAttribute(attr, v);
    });
    a.innerHTML = span.innerHTML;
    span.replaceWith(a);
  });

  const bmid = getBeatmapId();
  if (!bmid || document.querySelector('.beatmapset-header__buttons a[href*="/download"]')) return;
  const signInBtn = [...document.querySelectorAll("button.btn-osu-big")].find((btn) => {
    const t = (btn.textContent || "").toLowerCase();
    return t.includes("sign in") && t.includes("access more features");
  });
  if (!signInBtn) return;

  signInBtn.replaceWith(
    makeBeatmapBigLink(`https://osu.ppy.sh/beatmapsets/${bmid}/download`, "Download", "with Video"),
    makeBeatmapBigLink(`https://osu.ppy.sh/beatmapsets/${bmid}/download?noVideo=1`, "Download", "without Video"),
  );
}

export function injectMirrorButtons() {
  const bmid = getBeatmapId();
  if (!bmid) return;
  const existing = document.getElementById("osu-fav-mirror-row");
  if (document.querySelector(".js-beatmapset-download-link")) return existing?.remove();

  const enabledMirrors = MIRRORS.filter(isMirrorEnabled);
  if (!enabledMirrors.length) return existing?.remove();
  if (existing && existing.dataset.beatmapsetId === String(bmid)) return;
  existing?.remove();

  const moreContainer = document.querySelector(".beatmapset-header__more");
  const buttonsContainer = document.querySelector(".beatmapset-header__buttons");
  if (!moreContainer && !buttonsContainer) return;

  const row = document.createElement("div");
  row.id = "osu-fav-mirror-row";
  row.dataset.beatmapsetId = String(bmid);
  row.style.cssText = "display:contents";
  enabledMirrors.forEach((m) =>
    m.variants(bmid).forEach((v) => row.appendChild(makeBeatmapBigLink(v.url, v.top, v.bottom, "osu-fav-mirror-link", true))),
  );
  if (moreContainer) moreContainer.before(row);
  else buttonsContainer.appendChild(row);
}
