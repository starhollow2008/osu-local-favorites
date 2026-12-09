import { getBeatmapId } from "./beatmap-extraction.js";

// ═══ Favorite button detection ═══
const FAV_WORD_RE = /favou?rite/i;

export function isFavButton(node) {
  if (node.id === "osu-local-guest-fav-btn") return false;
  const tag = node.tagName;
  if (tag !== "BUTTON" && tag !== "A" && tag !== "SPAN") return false;

  const cls = (node.className || "").toString();
  const title = (node.getAttribute("title") || node.getAttribute("data-orig-title") || node.getAttribute("aria-label") || "").toLowerCase();
  const text = (node.textContent || "").toLowerCase().trim();

  if (cls.includes("download") || title.includes("download") || text.includes("download") || node.querySelector(".fa-file-download, .fa-download")) {
    return false;
  }

  if (cls.includes("beatmapset-panel__menu-item") && (cls.includes("disabled") || FAV_WORD_RE.test(cls) || node.querySelector(".fa-heart"))) {
    return true;
  }
  if (tag === "SPAN") {
    return FAV_WORD_RE.test(title) || !!(node.querySelector(".fa-heart") && node.closest(".beatmapset-panel"));
  }
  if (!getBeatmapId() && !node.closest(".beatmapset-panel")) return false;
  if (node.querySelector(".fa-heart") || FAV_WORD_RE.test(title) || FAV_WORD_RE.test(text) || FAV_WORD_RE.test(cls)) return true;

  const svg = node.querySelector("svg");
  const d = svg?.querySelector("path")?.getAttribute("d") || "";
  if (d.startsWith("M") && d.includes("C") && d.length > 20 && (svg.getAttribute("class") || "").toLowerCase().includes("heart")) {
    return true;
  }

  if (node.closest(".beatmapset-panel__menu-container")) {
    const ic = (node.querySelector('i, span[class*="icon"], span[class*="heart"]')?.className || "").toLowerCase();
    if (ic.includes("heart") || ic.includes("fa-")) return true;
    if (node.getAttribute("data-action") === "favourite" || node.getAttribute("data-method") === "favourite") return true;
    if (/[\u{2764}\u{1F493}-\u{1F49C}\u{1F5A4}\u{1F90D}\u{1F90E}\u{2661}\u{2665}]/u.test(node.textContent || "")) return true;
  }
  return false;
}
