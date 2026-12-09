import { createFavoriteRecord } from "./favorite-schema.js";

// ═══ Beatmap data extraction ═══
export function normalizeBeatmapset(bm, featuredFallback) {
  const id = String(bm.id);
  const named = (v) => (typeof v === "string" ? v : (v && v.name) || "");
  return createFavoriteRecord({
    id,
    artist: bm.artist || "",
    artist_unicode: bm.artist_unicode || bm.artist || "",
    title: bm.title || "",
    title_unicode: bm.title_unicode || bm.title || "",
    creator: bm.creator || "",
    user_id: String(bm.user_id || ""),
    covers: bm.covers || {},
    status: bm.status || "",
    favourite_count: bm.favourite_count || 0,
    play_count: bm.play_count || 0,
    bpm: bm.bpm || 0,
    source: bm.source || "",
    tags: bm.tags || "",
    genre: named(bm.genre),
    language: named(bm.language),
    url: "https://osu.ppy.sh/beatmapsets/" + id,
    favourited_at: new Date().toISOString(),
    is_artist_featured: typeof bm.is_artist_featured === "boolean"
      ? bm.is_artist_featured
      : (bm.track_id != null ? !!bm.track_id : featuredFallback),
    nsfw: !!bm.nsfw,
    preview: "https://b.ppy.sh/preview/" + id + ".mp3",
  });
}

export function mergeFavoriteRecord(existing, beatmapset) {
  const norm = normalizeBeatmapset(beatmapset, null);
  const patch = { ...existing, ...norm };
  for (const k of ["artist", "title", "creator", "user_id", "status", "source", "tags", "genre", "language"]) {
    patch[k] = norm[k] || existing[k] || "";
  }
  for (const k of ["favourite_count", "play_count", "bpm"]) {
    patch[k] = beatmapset[k] ?? existing[k] ?? 0;
  }
  patch.artist_unicode = beatmapset.artist_unicode || existing.artist_unicode || norm.artist_unicode || existing.artist || "";
  patch.title_unicode = beatmapset.title_unicode || existing.title_unicode || norm.title_unicode || existing.title || "";
  patch.covers = Object.keys(norm.covers).length ? norm.covers : (existing.covers || {});
  patch.favourited_at = existing.favourited_at || norm.favourited_at;
  patch.is_artist_featured = norm.is_artist_featured === null ? !!existing.is_artist_featured : norm.is_artist_featured;
  patch.nsfw = typeof beatmapset.nsfw === "boolean" ? beatmapset.nsfw : !!existing.nsfw;
  patch.preview = existing.preview || norm.preview;
  patch.metadata_enriched = true;
  return createFavoriteRecord(patch);
}

export function getBeatmapDataFromJSON() {
  try {
    const el = document.getElementById("json-beatmapset");
    if (!el) return null;
    const raw = JSON.parse(el.textContent);
    return normalizeBeatmapset(raw.beatmapset || raw, false);
  } catch (_) { return null; }
}

const INFO_ROW_STRIP = '.beatmapset-badge, [class*="badge"], i, svg, [class*="stat"], [class*="count"], [class*="play"], [class*="fav"]';

function firstSelectorText(root, selectors, transform) {
  for (const sel of selectors) {
    const el = root.querySelector(sel);
    if (el) return transform ? transform(el.textContent) : el.textContent.trim();
  }
  return "";
}

function findInfoRowByPrefix(card, prefixRe, suffixRe) {
  for (const row of card.querySelectorAll('.beatmapset-panel__info-row, [class*="info-row"]')) {
    const clone = row.cloneNode(true);
    clone.querySelectorAll(INFO_ROW_STRIP).forEach((n) => n.remove());
    const txt = clone.textContent.trim();
    if (prefixRe.test(txt)) {
      let out = txt.replace(prefixRe, "");
      if (suffixRe) out = out.replace(suffixRe, "");
      return out.trim();
    }
  }
  return "";
}

export function getBeatmapDataFromCard(card) {
  if (!card || card.closest('[data-page-id="pinnedScores"], .js-sortable--page .title--page-extra-small')) return null;
  try {
    const link = card.querySelector('a[href*="/beatmapsets/"]');
    const m = link && link.href.match(/\/beatmapsets\/(\d+)/);
    if (!m) return null;
    const id = m[1];

    let title = "";
    const titleEl = card.querySelector(
      '.beatmapset-panel__main-link, a[class*="main-link"], .beatmapset-panel__title, [class*="beatmapset-panel__title"], .beatmap-playcount__title',
    );
    if (titleEl) {
      const clone = titleEl.cloneNode(true);
      clone.querySelectorAll('.beatmapset-badge, [class*="badge"], i, svg, [class*="title-artist"]').forEach((n) => n.remove());
      title = clone.textContent.trim().replace(/\s*\[[^[\]]+\]\s*$/, "").trim();
    }
    if (!title) title = link.textContent.trim();

    const artist =
      firstSelectorText(card, [
        ".beatmapset-panel__artist", '[class*="beatmapset-panel__artist"]',
        ".beatmapset-panel__info-row--artist", '[class*="info-row--artist"]', ".beatmap-playcount__artist",
      ], (t) => t.replace(/^\s*by\s+/i, "").trim()) ||
      findInfoRowByPrefix(card, /^by\s+/, /Featured\s*Artist$/i);

    let creator =
      firstSelectorText(card, [
        ".beatmapset-panel__mapper", '[class*="beatmapset-panel__mapper"]',
        ".beatmapset-panel__info-row--mapper", '[class*="info-row--mapper"]', ".beatmap-playcount__mapper-link",
      ]) ||
      findInfoRowByPrefix(card, /^mapped by\s+/);
    if (!creator) {
      const mapperLink = card.querySelector('a[href*="/users/"], .beatmapset-panel__mapper a, [class*="mapper"] a');
      if (mapperLink) creator = mapperLink.textContent.trim();
    }

    let coverUrl = "";
    const coverEl = card.querySelector('[class*="beatmapset-cover"]');
    if (coverEl) {
      const cs = getComputedStyle(coverEl);
      const bg = cs.getPropertyValue("--bg") || cs.backgroundImage || "";
      const m2 = bg.match(/url\("([^"]+)"\)/) || bg.match(/url\(([^)]+)\)/);
      if (m2) coverUrl = m2[1];
    }
    if (!coverUrl) {
      const coverImg = card.querySelector('img[src*="cover"], [class*="cover"] img, .beatmapset-cover img');
      if (coverImg) coverUrl = coverImg.src || coverImg.getAttribute("data-src") || "";
    }
    if (!coverUrl) {
      const imgs = [...card.querySelectorAll("img")];
      const matchImg = imgs.find((img) => (img.src || "").includes("cover") || (img.src || "").includes("thumb"))
        || imgs.find((img) => img.width > 40);
      if (matchImg) coverUrl = matchImg.src;
    }
    if (coverUrl && !coverUrl.startsWith("http")) {
      if (coverUrl.startsWith("//")) coverUrl = "https:" + coverUrl;
      else if (coverUrl.startsWith("/")) coverUrl = "https://osu.ppy.sh" + coverUrl;
    }

    return createFavoriteRecord({
      id,
      artist,
      artist_unicode: artist,
      title,
      title_unicode: title,
      creator,
      covers: coverUrl ? { list: coverUrl, card: coverUrl, cover: coverUrl } : {},
      url: "https://osu.ppy.sh/beatmapsets/" + id,
      favourited_at: new Date().toISOString(),
      is_artist_featured: !!card.querySelector(".beatmapset-badge--featured_artist"),
      nsfw: !!card.querySelector(".beatmapset-badge--nsfw"),
      preview: "https://b.ppy.sh/preview/" + id + ".mp3",
    });
  } catch (_) { return null; }
}

export function getBeatmapId() {
  const m = location.pathname.match(/\/beatmapsets\/(\d+)/);
  return m ? m[1] : null;
}

export function resolveBeatmapContext(button) {
  const urlId = getBeatmapId();
  if (urlId) return { beatmapId: urlId, card: null, pageType: "detail" };

  let el = button.parentElement;
  while (el && el !== document.body && el !== document.documentElement) {
    if (!(el.className || "").toString().includes("beatmapset-panel__menu")) {
      const ids = new Set();
      el.querySelectorAll('a[href*="/beatmapsets/"]').forEach((a) => {
        const m = a.href.match(/\/beatmapsets\/(\d+)/);
        if (m) ids.add(m[1]);
      });
      if (ids.size === 1) return { beatmapId: [...ids][0], card: el, pageType: "listing" };
      if (ids.size > 1) break;
    }
    el = el.parentElement;
  }
  return { beatmapId: null, card: null, pageType: "unknown" };
}
