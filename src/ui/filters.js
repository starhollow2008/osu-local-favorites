import { getFavorites } from "../data/storage.js";

// ═══ Toolbar filter categories & genre/tag extraction ═══
const DAY_MS = 86400000;
const TAG_TRIM_PUNCT_RE = /^[\s"'.,;:!?()\[\]「」『』【】]+|[\s"'.,;:!?()\[\]「」『』【】]+$/g;
const normalizeTagText = (raw) => raw.normalize("NFKC").replace(TAG_TRIM_PUNCT_RE, "");

const DATE_RANGES = [
  { key: "today", display: "Today", maxDays: 1 },
  { key: "7d", display: "Last 7 days", maxDays: 7 },
  { key: "30d", display: "Last 30 days", maxDays: 30 },
  { key: "90d", display: "Last 90 days", maxDays: 90 },
  { key: "365d", display: "Last year", maxDays: 365 },
  { key: "older", display: "Older than a year", maxDays: Infinity },
  { key: "undated", display: "No date recorded", maxDays: Infinity },
];

function dateMatches(f, key) {
  const t = Date.parse(f?.favourited_at || "");
  if (!isFinite(t)) return key === "undated";
  if (key === "undated") return false;
  const age = (Date.now() - t) / DAY_MS;
  if (key === "older") return age > 365;
  const range = DATE_RANGES.find((r) => r.key === key);
  return !!range && age <= range.maxDays;
}

function collectDateTerms(favs) {
  const counts = Object.create(null);
  DATE_RANGES.forEach((r) => (counts[r.key] = 0));
  Object.values(favs).forEach((f) => DATE_RANGES.forEach((r) => { if (dateMatches(f, r.key)) counts[r.key]++; }));
  return [{
    label: "Favorited",
    terms: DATE_RANGES.filter((r) => counts[r.key] > 0).map((r) => ({ key: r.key, display: r.display, count: counts[r.key] })),
    cap: false,
  }];
}

function countBuckets(favs, keyFn, displayFn) {
  const counts = new Map();
  Object.values(favs).forEach((f) => {
    const key = keyFn(f);
    const prev = counts.get(key);
    counts.set(key, { display: prev ? prev.display : displayFn(key, f), count: (prev ? prev.count : 0) + 1 });
  });
  return Array.from(counts, ([key, v]) => ({ key, display: v.display, count: v.count }));
}

function titleBucketKey(f) {
  const raw = (f?.title || "").trim();
  if (!raw) return "untitled";
  const c = raw.normalize("NFKC").charAt(0).toUpperCase();
  if (c >= "A" && c <= "Z") return c.toLowerCase();
  return c >= "0" && c <= "9" ? "0-9" : "other";
}

function collectTitleTerms(favs) {
  const display = (k) => (k === "0-9" ? "0-9" : k === "other" ? "Other / non-Latin" : k === "untitled" ? "No title yet" : k.toUpperCase());
  const terms = countBuckets(favs, titleBucketKey, display);
  const letters = terms.filter((t) => t.key.length === 1 && t.key >= "a" && t.key <= "z").sort((a, b) => a.key.localeCompare(b.key));
  const order = { "0-9": 0, other: 1, untitled: 2 };
  const extras = terms.filter((t) => !(t.key.length === 1 && t.key >= "a" && t.key <= "z")).sort((a, b) => (order[a.key] || 0) - (order[b.key] || 0));
  return [{ label: "Starts with", terms: letters.concat(extras), cap: false }];
}

const artistKey = (f) => ((f?.artist || "").trim() ? f.artist.trim().toLowerCase() : "__unknown__");
const collectArtistTerms = (favs) => [{
  label: "Artists",
  terms: countBuckets(favs, artistKey, (k, f) => (k === "__unknown__" ? "Unknown artist" : f.artist.trim()))
    .sort((a, b) => b.count - a.count || a.display.localeCompare(b.display)),
}];

const STATUS_ORDER = ["ranked", "approved", "qualified", "loved", "pending", "wip", "graveyard"];
const statusKey = (f) => ((f?.status || "").trim() ? f.status.trim().toLowerCase() : "__unknown__");
const collectStatusTerms = (favs) => [{
  label: "Ranking status",
  terms: countBuckets(favs, statusKey, (k) => (k === "__unknown__" ? "Unknown" : k === "wip" ? "WIP" : k[0].toUpperCase() + k.slice(1)))
    .sort((a, b) => {
      const ra = STATUS_ORDER.indexOf(a.key), rb = STATUS_ORDER.indexOf(b.key);
      return (ra === -1 ? 99 : ra) - (rb === -1 ? 99 : rb) || a.display.localeCompare(b.display);
    }),
  cap: false,
}];

function collectGenreSections(favs) {
  const genreCounts = new Map(), tagCounts = new Map();
  Object.values(favs).forEach((f) => {
    const genre = (f.genre && f.genre.trim()) || "Unspecified";
    const gKey = genre.toLowerCase();
    const ge = genreCounts.get(gKey) || { display: genre, count: 0 };
    ge.count++;
    genreCounts.set(gKey, ge);

    const seen = new Set();
    (f.tags || "").split(/\s+/).forEach((raw) => {
      const tag = normalizeTagText(raw.trim());
      if (!tag) return;
      const tKey = tag.toLowerCase();
      if (seen.has(tKey)) return;
      seen.add(tKey);
      const te = tagCounts.get(tKey) || { display: tag, count: 0 };
      te.count++;
      tagCounts.set(tKey, te);
    });
  });
  genreCounts.forEach((_, key) => tagCounts.delete(key));
  return [
    { label: "Genres", terms: Array.from(genreCounts, ([key, v]) => ({ key, ...v })).sort((a, b) => a.display.localeCompare(b.display)), cap: false },
    { label: "Tags", terms: Array.from(tagCounts, ([key, v]) => ({ key, ...v })).sort((a, b) => b.count - a.count || a.display.localeCompare(b.display)) },
  ];
}

function favMatchesGenreTerm(f, key) {
  const genre = ((f.genre && f.genre.trim()) || "Unspecified").toLowerCase();
  if (genre === key) return true;
  return (f.tags || "").split(/\s+/).some((t) => normalizeTagText(t.trim()).toLowerCase() === key);
}

export const FILTER_CATEGORIES = [
  { id: "date", label: "Date", title: "Filter or sort by when it was favorited", searchable: false, emptyText: "No favorites to filter yet.", collect: collectDateTerms, matches: dateMatches, sortField: "date", sortOptions: [{ asc: false, label: "Newest" }, { asc: true, label: "Oldest" }] },
  { id: "title", label: "Title", title: "Filter or sort by title", searchable: false, emptyText: "No favorites to filter yet.", collect: collectTitleTerms, matches: (f, k) => titleBucketKey(f) === k, sortField: "title", sortOptions: [{ asc: true, label: "A-Z" }, { asc: false, label: "Z-A" }] },
  { id: "artist", label: "Artist", title: "Filter or sort by artist", searchable: true, placeholder: "Filter artists...", emptyText: "No artists yet - metadata is still filling in.", collect: collectArtistTerms, matches: (f, k) => artistKey(f) === k, sortField: "artist", sortOptions: [{ asc: true, label: "A-Z" }, { asc: false, label: "Z-A" }] },
  { id: "status", label: "Status", title: "Filter by ranking status", searchable: false, emptyText: "No statuses yet - metadata is still filling in.", collect: collectStatusTerms, matches: (f, k) => statusKey(f) === k },
  { id: "genre", label: "Genre", title: "Filter or sort by genre or tag", searchable: true, placeholder: "Filter genres & tags...", emptyText: "No favorites to filter yet.", collect: collectGenreSections, matches: favMatchesGenreTerm, sortField: "genre", sortOptions: [{ asc: true, label: "A-Z" }, { asc: false, label: "Z-A" }] },
];

export function makeEmptyFilterState() {
  const state = {};
  FILTER_CATEGORIES.forEach((c) => (state[c.id] = {}));
  return state;
}

export function countActiveFilterTerms(state, categoryId) {
  if (categoryId) return Object.keys(state?.[categoryId] || {}).length;
  return FILTER_CATEGORIES.reduce((n, c) => n + Object.keys(state?.[c.id] || {}).length, 0);
}

export function buildFilterPlan(state) {
  const plan = [];
  FILTER_CATEGORIES.forEach((cat) => {
    const cs = state?.[cat.id] || {};
    const include = [], exclude = [];
    for (const k in cs) (cs[k] === "exclude" ? exclude : include).push(k);
    if (include.length || exclude.length) plan.push({ cat, include, exclude });
  });
  return plan;
}

export function favMatchesPlan(f, plan) {
  return plan.every(({ cat, include, exclude }) =>
    (!exclude.length || !exclude.some((k) => cat.matches(f, k))) &&
    (!include.length || include.some((k) => cat.matches(f, k))),
  );
}

export const collectSectionsFor = (cat) => cat.collect(getFavorites());
