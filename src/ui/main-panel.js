import { GH_AUTO_BACKUP_KEY, GH_LAST_SYNC_KEY, GH_TOKEN_KEY } from "../api/gist-backup.js";
import { githubOAuthStorageIsSafe } from "../api/github-oauth.js";
import { scheduleAutoBackup } from "../api/osu-api.js";
import { fetchHinaiSong, hinaiDurationSec, previewSourceUrl, storeHinaiSongMetadata } from "../api/previews.js";
import { GM_getValue, GM_setValue } from "../core/gm-shim.js";
import { buildCollectionCountIndex, collectionsContainingMap, getCollections } from "../data/collections.js";
import { _blobUrlCache, cacheDurationMode, getKnownCachedBlob, getOrCreateBlobUrl, hasFreshCachedCopy, lookupCachedBlob, prewarmCachedPreview, resolveCachedMediaUrl, startStreamingCacheWrite } from "../data/media-cache-db.js";
import { resolveDefaultMirror } from "../data/mirrors.js";
import { MUSIC_LOOP_KEY, MUSIC_SHUFFLE_KEY, musicLoopEnabled, musicShuffleEnabled } from "../data/playback-settings.js";
import { flushOnPageHide, loadPanelState, loadPlaybackState, savePanelState } from "../data/session-state.js";
import { favoriteCoverUrl, getFavorites, setFavorites } from "../data/storage.js";
import { autoUpdateChecksEnabled, checkVersionUpdate, getCurrentVersion, isNewerVersion } from "../data/version-check.js";
import { ensureAudio, resetActiveCardUI, setCardPlayVisual, swapAudioSourceToCached } from "./audio-player.js";
import { showAddToCollectionMenu, showCollectionsMenu } from "./collections-menu.js";
import { el, ensurePanelStyles, hover, pinToVisualViewport, styledInput } from "./dom.js";
import { buildDownloadOptions, showDownloadMenu } from "./download-menu.js";
import { closeFilterMenu, showFilterMenu } from "./filter-menu.js";
import { FILTER_CATEGORIES, buildFilterPlan, collectSectionsFor, countActiveFilterTerms, favMatchesPlan, makeEmptyFilterState } from "./filters.js";
import { clearFavoritesPanelAudio, updateFloatingHeart } from "./floating-heart.js";
import { clearMediaSession, setMediaSessionMetadata } from "./media-session.js";
import { createSettingsView } from "./settings.js";
import { loopSVG, nextSVG, pauseSVG, playSVG, prevSVG, shuffleSVG } from "./theme.js";
import { createUpdateCard } from "./update-prompt.js";
import { nextQueueIndex } from "../data/shuffle-navigation.js";

// ═══ Favorites panel ═══
const STATUS_COLORS = {
  ranked: "#4caf50", loved: "var(--osu-fav-accent)", qualified: "#4fc3f7",
  approved: "#4caf50", pending: "#ff9800", wip: "#f44336",
  graveyard: "var(--osu-fav-muted)", vip: "#f6c243",
};

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso), diff = Date.now() - d;
  if (diff < 60000) return "just now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  if (diff < 604800000) return `${Math.floor(diff / 86400000)}d ago`;
  return d.toLocaleDateString();
}

export function showFavoritesPanel() {
  const existing = document.getElementById("osu-local-fav-panel");
  if (existing) {
    if (typeof existing._closePanel === "function") existing._closePanel();
    else {
      closeFilterMenu();
      clearFavoritesPanelAudio();
      existing.remove();
    }
    return;
  }

  ensurePanelStyles();

  let currentSort = "date",
    sortAsc = false,
    searchQuery = "",
    settingsOpen = false,
    filterState = makeEmptyFilterState(),
    activeCollectionId = "",
    panelClosed = false,
    _persistScrollTimer = null,
    lastListScrollTop = 0,
    searchBarCollapsed = false;
  let unpinPanelViewport = () => {};

  const _session = loadPanelState();
  if (_session) {
    if (typeof _session.sort === "string" && _session.sort) currentSort = _session.sort;
    sortAsc = !!_session.sortAsc;
    if (typeof _session.search === "string") searchQuery = _session.search;
    if (_session.filters && typeof _session.filters === "object") {
      FILTER_CATEGORIES.forEach((cat) => {
        const savedCat = _session.filters[cat.id];
        if (!savedCat || typeof savedCat !== "object") return;
        for (const [term, mode] of Object.entries(savedCat)) {
          if (mode === "include" || mode === "exclude") filterState[cat.id][term] = mode;
        }
      });
    }
    if (typeof _session.collectionId === "string") activeCollectionId = _session.collectionId;
    settingsOpen = !!_session.settingsOpen;
  }
  const _sessionScrollTop = _session && Number(_session.scrollTop) > 0 ? Number(_session.scrollTop) : 0;

  const panel = el("div", { id: "osu-local-fav-panel" });
  document.documentElement.classList.add("osu-fav-panel-open");

  function persistPanelState() {
    if (panelClosed) return;
    savePanelState({
      sort: currentSort, sortAsc, search: searchQuery, filters: filterState,
      collectionId: activeCollectionId, settingsOpen,
      scrollTop: listEl ? listEl.scrollTop : 0, panelOpen: true,
    });
  }

  function throttledPersistPanelState() {
    if (_persistScrollTimer || panelClosed) return;
    _persistScrollTimer = setTimeout(() => { _persistScrollTimer = null; persistPanelState(); }, 1000);
  }

  function closePanel() {
    if (panelClosed) return;
    panelClosed = true;
    if (_persistScrollTimer) { clearTimeout(_persistScrollTimer); _persistScrollTimer = null; }
    window.removeEventListener("resize", updateMobileSearchBar);
    unpinPanelViewport();
    document.documentElement.classList.remove("osu-fav-panel-open");
    flushOnPageHide(null);
    closeFilterMenu();
    clearFavoritesPanelAudio();
    settings?.destroy?.();
    panel.remove();
    savePanelState({ ...(loadPanelState() || {}), panelOpen: false, at: Date.now() });
  }
  panel._closePanel = closePanel;

  function showPanelUpdateOverlay(latestVersion) {
    if (document.getElementById("osu-fav-update-overlay")) return;
    if (GM_getValue("osu_dismissed_version", "") === latestVersion) return;
    const backdrop = el("div", {
      id: "osu-fav-update-overlay",
      css: "position:absolute;inset:0;z-index:10;background:rgba(0,0,0,0.55);display:flex;align-items:center;justify-content:center;padding:20px",
    });
    backdrop.appendChild(createUpdateCard(latestVersion, { onDismiss: () => backdrop.remove(), onUpdate: () => backdrop.remove() }));
    panel.appendChild(backdrop);
  }

  // ── Header ──
  const logoImg = el("img", {
    css: "width:28px;height:28px;border-radius:50%;flex-shrink:0",
    on: { error: () => (logoImg.style.display = "none") },
  });
  logoImg.src = "https://raw.githubusercontent.com/starhollow2008/osu-local-favorites/main/icons/icon48.png";

  const countBadge = el("span", {
    id: "osu-fav-count",
    css: "color:var(--osu-fav-accent);background:rgba(255,145,187,.12);padding:2px 8px;border-radius:10px;font-size:11px;margin-left:6px",
  });
  const settingsBtn = hover.accent(
    el("button", {
      cls: "olf-icon-btn",
      text: "⚙",
      title: "Settings",
      attrs: { "aria-label": "Settings" },
      on: { click: () => setView(!settingsOpen) },
    }),
    () => !settingsOpen,
  );
  const closeBtn = el("button", {
    cls: "olf-icon-btn",
    text: "✕",
    title: "Close",
    attrs: { "aria-label": "Close" },
    on: { click: closePanel },
  });
  const headerTop = el(
    "div",
    { cls: "olf-hdr-top" },
    logoImg,
    el("span", { css: "font-weight:600;font-size:14px;flex:1" }, "Local Favorites", countBadge),
    settingsBtn,
    closeBtn,
  );

  let searchRenderTimer = null;
  const searchInput = el("input", {
    type: "text",
    cls: "olf-search",
    placeholder: "Search title, artist, mapper...",
    on: {
      input: () => {
        searchQuery = searchInput.value;
        if (searchRenderTimer) clearTimeout(searchRenderTimer);
        searchRenderTimer = setTimeout(() => {
          searchRenderTimer = null;
          renderList();
          persistPanelState();
        }, 150);
      },
    },
  });
  const header = el("div", { cls: "olf-hdr" }, headerTop, searchInput);

  let githubBanner = null;
  if (!GM_getValue("osu_fav_github_star_shown", false)) {
    GM_setValue("osu_fav_github_star_shown", true);
    githubBanner = el(
      "div",
      { css: "display:flex;align-items:center;gap:8px;padding:8px 14px;background:rgba(255,145,187,.1);border-bottom:1px solid var(--osu-fav-accent);flex-shrink:0;animation:osuFavSlideDown 0.3s ease-out" },
      el("span", { css: "font-size:13px;flex-shrink:0", text: "⭐" }),
      hover.props(
        el("a", {
          href: "https://github.com/starhollow2008/osu-local-favorites",
          target: "_blank",
          rel: "noopener",
          text: "Enjoying Local Favorites? Star it on GitHub",
          css: "flex:1;color:var(--osu-fav-text);text-decoration:none;font-size:11px;line-height:1.4",
        }),
        { color: "var(--osu-fav-accent)" },
        { color: "var(--osu-fav-text)" },
      ),
      hover.props(
        el("button", {
          text: "✕",
          title: "Dismiss",
          css: "background:none;border:none;color:var(--osu-fav-muted-soft);cursor:pointer;font-size:12px;padding:2px 4px;flex-shrink:0;line-height:1",
          on: { click: () => githubBanner.remove() },
        }),
        { color: "var(--osu-fav-accent)" },
        { color: "var(--osu-fav-muted-soft)" },
      ),
    );
  }

  // ── Toolbar ──
  const filterRow = el("div", { cls: "olf-chip-grid" });
  const filterBtns = {};

  function paintChip(btn, mode, text) {
    btn.textContent = text;
    btn.style.background = mode === "active" ? "var(--osu-fav-accent)" : "transparent";
    btn.style.color = mode === "active" ? "#fff" : mode === "sort" ? "var(--osu-fav-accent)" : "var(--osu-fav-secondary)";
    btn.style.borderColor = mode === "idle" ? "var(--osu-fav-border)" : "var(--osu-fav-accent)";
  }

  function updateFilterBtn(id) {
    const cat = FILTER_CATEGORIES.find((c) => c.id === id);
    const btn = filterBtns[id];
    if (!cat || !btn) return;
    const active = countActiveFilterTerms(filterState, id);
    const isSort = !!cat.sortField && currentSort === cat.sortField;
    const arrow = isSort ? (sortAsc ? " ↑" : " ↓") : "";
    paintChip(btn, active ? "active" : isSort ? "sort" : "idle", `${cat.label}${arrow}${active ? ` (${active})` : ""} ▾`);
  }
  const updateFilterBtns = () => FILTER_CATEGORIES.forEach((c) => updateFilterBtn(c.id));

  FILTER_CATEGORIES.forEach((cat) => {
    const btn = el("button", {
      type: "button",
      cls: "olf-chip",
      title: cat.title,
      on: {
        click: () => showFilterMenu(
          btn,
          {
            collect: () => collectSectionsFor(cat),
            searchable: cat.searchable,
            placeholder: cat.placeholder,
            emptyText: cat.emptyText,
            sortOptions: cat.sortOptions,
            isSortActive: !!cat.sortField && currentSort === cat.sortField,
            sortAsc,
            onSortSelect: cat.sortField
              ? (asc) => { currentSort = cat.sortField; sortAsc = asc; updateFilterBtns(); renderList(); persistPanelState(); }
              : undefined,
          },
          filterState[cat.id],
          (newState) => {
            filterState[cat.id] = newState;
            updateFilterBtn(cat.id);
            updateClearAllRow();
            renderList();
            persistPanelState();
          },
        ),
      },
    });
    filterRow.appendChild(btn);
    filterBtns[cat.id] = btn;
  });
  updateFilterBtns();

  const collectionsBtn = el("button", {
    type: "button",
    cls: "olf-chip",
    title: "Filter by collection",
    on: {
      click: () => showCollectionsMenu(collectionsBtn, activeCollectionId, (newId) => {
        activeCollectionId = newId;
        updateCollectionsBtn();
        updateClearAllRow();
        renderList();
        persistPanelState();
      }),
    },
  });
  function updateCollectionsBtn() {
    if (!activeCollectionId) return paintChip(collectionsBtn, "idle", "📁 All ▾");
    const col = getCollections()[activeCollectionId];
    if (!col) { activeCollectionId = ""; return paintChip(collectionsBtn, "idle", "📁 All ▾"); }
    paintChip(collectionsBtn, "active", `📁 ${col.name} ▾`);
  }
  updateCollectionsBtn();
  filterRow.appendChild(collectionsBtn);

  const clearAllRow = el("div", { css: "display:none" }, hover.props(
    el("button", {
      type: "button",
      text: "Clear all filters",
      css: "width:100%;box-sizing:border-box;font-size:10px;padding:3px 6px;border:1px solid var(--osu-fav-border);border-radius:3px;background:transparent;color:var(--osu-fav-muted-soft);cursor:pointer",
      on: {
        click: () => {
          closeFilterMenu();
          filterState = makeEmptyFilterState();
          activeCollectionId = "";
          updateFilterBtns();
          updateCollectionsBtn();
          updateClearAllRow();
          renderList();
          persistPanelState();
        },
      },
    }),
    { color: "var(--osu-fav-accent)" },
    { color: "var(--osu-fav-muted-soft)" },
  ));
  function updateClearAllRow() {
    clearAllRow.style.display = countActiveFilterTerms(filterState) > 0 || !!activeCollectionId ? "block" : "none";
  }
  updateClearAllRow();
  const toolbar = el("div", { id: "osu-fav-toolbar", cls: "olf-toolbar" }, filterRow, clearAllRow);

  const makeBtn = (label, extraStyle = "", onClick) =>
    el("button", { type: "button", cls: "olf-btn", css: extraStyle, text: label, on: onClick ? { click: onClick } : undefined });

  const listEl = el("div", { id: "osu-fav-list" });
  const settings = createSettingsView({ makeBtn, formatDate, renderList, updateCollectionsBtn, updateFooterStatus, setView });
  const settingsView = settings.element;
  const contentArea = el("div", { cls: "olf-content" }, listEl, settingsView);

  const footer = el("div", { id: "osu-fav-footer-status", on: { click: () => setView(true) } });
  function updateFooterStatus() {
    const token = GM_getValue(GH_TOKEN_KEY, "");
    const safeGitHubAuth = githubOAuthStorageIsSafe();
    const auto = safeGitHubAuth && GM_getValue(GH_AUTO_BACKUP_KEY, false);
    const lastSync = GM_getValue(GH_LAST_SYNC_KEY, 0);
    if (token && !safeGitHubAuth) footer.textContent = "GitHub backup disabled in this userscript manager";
    else if (!token) footer.textContent = "⚙ Set up Gist backup in Settings";
    else footer.textContent = `${auto ? "Auto-backup on" : "Manual backup"} · ${lastSync ? "synced " + formatDate(new Date(lastSync).toISOString()) : "not yet synced"}`;
  }
  footer._refresh = updateFooterStatus;

  // ── Now Playing bar ──
  const npBg = el("div", { css: "position:absolute;inset:-14px;background-position:center;background-size:cover;background-repeat:no-repeat;filter:blur(12px);transform:scale(1.08);opacity:.24;pointer-events:none" });
  const npBgShade = el("div", { css: "position:absolute;inset:0;background:rgba(17,17,17,.64);pointer-events:none;z-index:1" });
  const npThumb = el("img", { cls: "osu-fav-np-thumb", attrs: { alt: "" }, on: { error: () => { npThumb.removeAttribute("src"); npThumb.style.visibility = "hidden"; } } });
  const npTitle = el("div", { cls: "osu-fav-np-title" });
  const npArtist = el("div", { cls: "osu-fav-np-artist" });
  const npInfo = el("div", { cls: "osu-fav-np-info", css: "position:relative;z-index:2;flex:1;min-width:0;overflow:hidden" }, npTitle, npArtist);
  const npProgressBar = el("div", { css: "height:100%;width:0%;background:var(--osu-fav-accent);transition:width .05s linear" });
  const npProgressWrap = el("div", { css: "position:absolute;left:0;right:0;bottom:0;height:2px;background:var(--osu-fav-panel-bg);overflow:hidden;z-index:4" }, npProgressBar);

  const npIconBtn = (svgFn, title, onClick) => {
    const b = el("button", { type: "button", cls: "osu-fav-np-btn", title, html: svgFn(), on: onClick ? { click: onClick } : undefined });
    return hover.accent(b, () => !b._active);
  };
  const setNpToggleActive = (btn, active) => {
    btn._active = active;
    btn.style.borderColor = active ? "var(--osu-fav-accent)" : "var(--osu-fav-border)";
    btn.style.color = active ? "var(--osu-fav-accent)" : "var(--osu-fav-secondary)";
  };

  const npShuffleBtn = npIconBtn(shuffleSVG, "Shuffle", () => {
    const on = !musicShuffleEnabled();
    GM_setValue(MUSIC_SHUFFLE_KEY, on);
    if (!on) npAudio._shufflePreviousId = null;
    setNpToggleActive(npShuffleBtn, on);
  });
  const npLoopBtn = npIconBtn(loopSVG, "Loop", () => {
    const on = !musicLoopEnabled();
    GM_setValue(MUSIC_LOOP_KEY, on);
    setNpToggleActive(npLoopBtn, on);
  });
  setNpToggleActive(npShuffleBtn, musicShuffleEnabled());
  setNpToggleActive(npLoopBtn, musicLoopEnabled());

  const npBackBtn = npIconBtn(prevSVG, "Previous", () => queueAdvance(-1));
  const npNextBtn = npIconBtn(nextSVG, "Next", () => queueAdvance(1));
  const npPlayBtn = npIconBtn(playSVG, "Play/Pause", () => {
    const audio = window._osuFavAudio;
    if (!audio) return;
    if (audio._npCurrentId && !audio.src) {
      const fav = getFavorites()[audio._npCurrentId];
      if (fav) return startPlayback(audio._npCurrentId, fav, {});
    }
    if (!audio.src || audio._pendingSourceId) return;
    if (audio.paused) audio.play();
    else audio.pause();
  });

  const nowPlayingBar = el(
    "div",
    { id: "osu-fav-nowplaying" },
    npBg, npBgShade, npThumb, npInfo,
    el("div", { cls: "osu-fav-np-controls" }, npShuffleBtn, npBackBtn, npPlayBtn, npNextBtn, npLoopBtn),
    npProgressWrap,
  );

  const setNpArtwork = (url) => {
    if (url) {
      npThumb.src = url;
      npThumb.style.visibility = "visible";
      npBg.style.backgroundImage = `url("${url.replace(/"/g, '\\"')}")`;
    } else {
      npThumb.removeAttribute("src");
      npThumb.style.visibility = "hidden";
      npBg.style.backgroundImage = "none";
    }
  };

  function startPlayback(id, f, opts = {}) {
    const { navigated = false, direction = 1, skipAttempt = 0 } = opts;
    const audio = ensureAudio();
    if (!navigated) audio._shufflePreviousId = null;
    resetActiveCardUI(audio);
    audio.pause();

    const fallbackPreviewUrl = f.preview || `https://b.ppy.sh/preview/${id}.mp3`;
    const previewUrl = previewSourceUrl(id, fallbackPreviewUrl);
    Object.assign(audio, {
      _fallbackPreviewUrl: fallbackPreviewUrl,
      _usingFullSongSource: previewUrl !== fallbackPreviewUrl,
      _sourceFallbackAttempted: false,
      _usingBlobCache: false,
      _hinaiDurationSec: hinaiDurationSec(f.duration_sec),
      _queueNavigated: navigated,
      _queueDirection: direction,
      _queueSkipAttempt: skipAttempt,
      _npCurrentId: id,
      _npCurrentTitle: f.title || f.title_unicode || "Unknown",
      _npCurrentArtist: f.artist || f.artist_unicode || "",
    });

    const playbackCover = favoriteCoverUrl(f, id);
    setMediaSessionMetadata(audio);
    setNpArtwork(playbackCover);

    const cardEl = listEl.querySelector(`[data-fav-id="${id}"]`);
    if (cardEl) {
      const btn = cardEl.querySelector(".osu-fav-preview-btn");
      const barWrap = cardEl.querySelector(".osu-fav-progress-wrap");
      const bar = cardEl.querySelector(".osu-fav-progress-bar");
      const dim = cardEl.querySelector(".osu-fav-dim-overlay");
      audio._activeBtn = btn;
      audio._activeBar = bar;
      audio._activeDim = dim;
      setCardPlayVisual(btn, dim, barWrap, true);
      if (bar) bar.style.width = "0%";
    }

    if (playbackCover && cacheDurationMode() !== "never") {
      resolveCachedMediaUrl(playbackCover).then((resolved) => {
        if (audio._npCurrentId === id && resolved && resolved !== playbackCover) setNpArtwork(resolved);
      });
    }

    if (audio._npBar) {
      audio._npBar.style.display = !settingsOpen ? "flex" : "none";
      if (audio._npTitle) audio._npTitle.textContent = audio._npCurrentTitle;
      if (audio._npArtist) audio._npArtist.textContent = audio._npCurrentArtist;
      if (audio._npProgressBar) audio._npProgressBar.style.width = "0%";
    }

    if (audio._activeCacheKey && audio._activeCacheKey !== previewUrl) {
      const prevBlobUrl = _blobUrlCache.get(audio._activeCacheKey);
      if (prevBlobUrl) {
        URL.revokeObjectURL(prevBlobUrl);
        _blobUrlCache.delete(audio._activeCacheKey);
      }
    }
    audio._activeCacheKey = previewUrl;

    const cacheAllowed = cacheDurationMode() !== "never";
    const requestSeq = (audio._playRequestSeq || 0) + 1;
    audio._playRequestSeq = requestSeq;
    audio._pendingSourceId = id;

    function beginWithSource(cachedBlob) {
      if (requestSeq !== audio._playRequestSeq || audio._npCurrentId !== id) return;
      audio._pendingSourceId = null;

      const localSourceUrl = cachedBlob ? getOrCreateBlobUrl(previewUrl, cachedBlob) : null;
      audio._usingBlobCache = !!localSourceUrl;
      audio._activePreviewUrl = localSourceUrl || previewUrl;
      audio.src = audio._activePreviewUrl;
      audio.load();

      if (audio._sessionResumeAt > 0) {
        const seekTo = audio._sessionResumeAt;
        audio._sessionResumeAt = null;
        audio.addEventListener("loadedmetadata", () => {
          try { if (Number.isFinite(seekTo) && seekTo < (audio.duration || Infinity)) audio.currentTime = seekTo; } catch (_) {}
        }, { once: true });
      }

      if (audio._usingFullSongSource) {
        fetchHinaiSong(id).then((song) => {
          if (!song) return;
          storeHinaiSongMetadata(id, song);
          if (!audio._usingFullSongSource || audio._npCurrentId !== id) return;
          audio._hinaiDurationSec = hinaiDurationSec(song.duration_sec);
          audio._updateMediaSessionPositionState();
          audio._maybeFallbackToOfficial();
        });
      }

      const sourceAtPlayRequest = audio._activePreviewUrl;
      const wasFullSongRequest = audio._usingFullSongSource;
      audio.play()?.catch?.(() => {
        if (audio._npCurrentId !== id || audio._activePreviewUrl !== sourceAtPlayRequest || wasFullSongRequest) return;
        resetActiveCardUI(audio);
        if (audio._npBar) audio._npBar.style.display = "none";
        clearMediaSession(audio);
      });

      if (cacheAllowed && !audio._usingBlobCache) {
        const stillWanted = () => audio._npCurrentId === id && !audio._sourceFallbackAttempted && !audio._usingBlobCache;
        const startStreamCache = () => {
          hasFreshCachedCopy(previewUrl).then((alreadyCached) => {
            if (alreadyCached || !stillWanted()) return;
            startStreamingCacheWrite(previewUrl, { isStillWanted: stillWanted })
              .then((stored) => {
                if (!stored || audio._npCurrentId !== id || audio._usingBlobCache || audio._sourceFallbackAttempted || audio.ended) return;
                swapAudioSourceToCached(audio, previewUrl);
              })
              .catch(() => {});
          });
        };
        if (audio.paused) audio.addEventListener("play", startStreamCache, { once: true });
        else startStreamCache();
      }
    }

    const knownCachedBlob = cacheAllowed ? getKnownCachedBlob(previewUrl) : null;
    (knownCachedBlob ? Promise.resolve(knownCachedBlob) : cacheAllowed ? lookupCachedBlob(previewUrl) : Promise.resolve(null))
      .then(beginWithSource)
      .catch(() => {
        if (requestSeq !== audio._playRequestSeq || audio._npCurrentId !== id) return;
        audio._pendingSourceId = null;
        resetActiveCardUI(audio);
        if (audio._npBar) audio._npBar.style.display = "none";
        clearMediaSession(audio);
      });
  }

  function queueAdvance(direction, opts = {}) {
    const entries = renderList._entries || [];
    const skipAttempt = opts.skipAttempt || 0;
    if (!entries.length || skipAttempt > entries.length) return;
    const audio = ensureAudio();
    const history = { get previousId() { return audio._shufflePreviousId; }, set previousId(value) { audio._shufflePreviousId = value; } };
    const nextIdx = nextQueueIndex(entries, audio._npCurrentId, direction, musicShuffleEnabled(), history);
    if (nextIdx < 0) return;
    const [id, f] = entries[nextIdx];
    startPlayback(id, f, { navigated: true, direction, skipAttempt });
  }

  const npAudio = ensureAudio();
  Object.assign(npAudio, { _npBar: nowPlayingBar, _npTitle: npTitle, _npArtist: npArtist, _npPlayBtn: npPlayBtn, _npProgressBar: npProgressBar, _npThumb: npThumb, _npBg: npBg, _queueAdvance: queueAdvance });

  if (!npAudio._npCurrentId) {
    const saved = loadPlaybackState();
    const savedFav = saved && getFavorites()[saved.id];
    if (saved && savedFav) {
      npAudio._npCurrentId = saved.id;
      npAudio._npCurrentTitle = savedFav.title || savedFav.title_unicode || "Unknown";
      npAudio._npCurrentArtist = savedFav.artist || savedFav.artist_unicode || "";
      npAudio._sessionResumeAt = saved.position;
      npTitle.textContent = npAudio._npCurrentTitle;
      npArtist.textContent = npAudio._npCurrentArtist;
      npPlayBtn.innerHTML = playSVG();
      nowPlayingBar.style.display = "flex";
    }
  }

  function syncCurrentCardUI() {
    const audio = window._osuFavAudio;
    if (!audio?._npCurrentId) return;
    const cardEl = listEl.querySelector(`[data-fav-id="${audio._npCurrentId}"]`);
    if (!cardEl) return;
    const btn = cardEl.querySelector(".osu-fav-preview-btn");
    const barWrap = cardEl.querySelector(".osu-fav-progress-wrap");
    const bar = cardEl.querySelector(".osu-fav-progress-bar");
    const dim = cardEl.querySelector(".osu-fav-dim-overlay");
    audio._activeBtn = btn || null;
    audio._activeBar = bar || null;
    audio._activeDim = dim || null;
    setCardPlayVisual(btn, dim, barWrap, !audio.paused);
    if (bar) bar.style.width = (audio.duration ? (audio.currentTime / audio.duration) * 100 : 0) + "%";
  }

  if (npAudio.src && npAudio._npCurrentId) {
    nowPlayingBar.style.display = !settingsOpen ? "flex" : "none";
    npTitle.textContent = npAudio._npCurrentTitle || "";
    npArtist.textContent = npAudio._npCurrentArtist || "";
    setNpArtwork(favoriteCoverUrl(getFavorites()[npAudio._npCurrentId], npAudio._npCurrentId));
    npPlayBtn.innerHTML = npAudio.paused ? playSVG() : pauseSVG();
    npProgressBar.style.width = npAudio.duration ? (npAudio.currentTime / npAudio.duration) * 100 + "%" : "0%";
    syncCurrentCardUI();
  }

  function setView(showSettings) {
    settingsOpen = showSettings;
    persistPanelState();
    toolbar.style.display = showSettings ? "none" : "flex";
    if (showSettings) closeFilterMenu();
    listEl.style.display = showSettings ? "none" : "block";
    settingsView.style.display = showSettings ? "block" : "none";
    searchInput.style.display = showSettings ? "none" : "block";
    if (showSettings) {
      header.style.height = "54px";
      header.style.maxHeight = "54px";
    }
    footer.style.display = showSettings ? "block" : "none";
    nowPlayingBar.style.display = !showSettings && npAudio.src && npAudio._npCurrentId ? "flex" : "none";
    bottomBar.setAttribute("data-view", showSettings ? "settings" : "favorites");
    settingsBtn.style.color = showSettings ? "var(--osu-fav-accent)" : "var(--osu-fav-secondary)";
    settingsBtn.style.borderColor = showSettings ? "var(--osu-fav-accent)" : "var(--osu-fav-border)";
    settingsBtn.title = showSettings ? "Back to favorites" : "Settings";
    if (showSettings) settings.render();
    else {
      renderList();
      requestAnimationFrame(syncCurrentCardUI);
      updateMobileSearchBar();
    }
  }

  function applyViewFilters(entries) {
    let out = entries;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      out = out.filter(([, f]) =>
        [f.title, f.artist, f.creator, f.tags, f.source].some((v) => (v || "").toLowerCase().includes(q)) || (f.id || "").includes(q),
      );
    }
    const plan = buildFilterPlan(filterState);
    if (plan.length) out = out.filter(([, f]) => favMatchesPlan(f, plan));
    if (activeCollectionId) {
      const col = getCollections()[activeCollectionId];
      const idSet = new Set(Array.isArray(col?.ids) ? col.ids : []);
      out = out.filter(([id]) => idSet.has(id));
    }
    const sortKey = { date: "favourited_at", title: "title", artist: "artist", status: "status", genre: "genre" }[currentSort];
    out.sort(([idA, a], [idB, b]) => {
      const cmp = (sortKey ? (a[sortKey] || "").localeCompare(b[sortKey] || "") : 0) || idB.localeCompare(idA);
      return sortAsc ? cmp : -cmp;
    });
    return out;
  }

  function loadCoverInto(img, url) {
    img.dataset.coverUrl = url;
    delete img.dataset.src;
    const seq = (img._coverSeq = (img._coverSeq || 0) + 1);
    const stillCurrent = () => img._coverSeq === seq && img.dataset.coverUrl === url;
    resolveCachedMediaUrl(url)
      .then((resolved) => { if (stillCurrent()) img.src = resolved; })
      .catch(() => { if (stillCurrent()) img.src = url; });
  }

  function paintCollBtn(btn, n) {
    btn.textContent = n ? `✓ ${n}` : "+ Playlist";
    btn.title = n ? `In ${n} collection${n > 1 ? "s" : ""} - click to manage` : "Add to a collection";
    btn.style.borderColor = n ? "var(--osu-fav-accent)" : "var(--osu-fav-border)";
    btn.style.color = n ? "var(--osu-fav-accent)" : "var(--osu-fav-muted)";
  }

  function fillCardMeta(refs, f, collCount) {
    const { titleDiv, artistText, artistDiv, metaDiv, addToCollBtn } = refs;
    titleDiv.textContent = f.title || f.title_unicode || "Unknown";
    if (f.nsfw) titleDiv.appendChild(el("span", { cls: "olf-explicit", text: "EXPLICIT" }));

    artistText.textContent = f.artist || f.artist_unicode || "";
    artistDiv.querySelectorAll(".osu-fav-fa-badge").forEach((b) => b.remove());
    if (f.is_artist_featured) artistDiv.appendChild(el("span", { cls: "osu-fav-fa-badge", text: "FEATURED ARTIST" }));

    metaDiv.innerHTML = "";
    if (f.creator) metaDiv.appendChild(el("span", { cls: "olf-creator", text: f.creator }));
    if (f.status) metaDiv.appendChild(el("span", { css: `font-size:8px;font-weight:700;letter-spacing:.3px;color:${STATUS_COLORS[f.status] || "var(--osu-fav-muted-soft)"}`, text: f.status.toUpperCase() }));
    if (f.bpm) metaDiv.appendChild(el("span", { css: "font-size:9px;color:var(--osu-fav-muted-strong)", text: `${f.bpm} BPM` }));

    if (addToCollBtn) paintCollBtn(addToCollBtn, collCount);
  }

  function makeCoverImg(coverEl, lazyUrl) {
    const img = el("img", {
      on: {
        error: () => {
          img.remove();
          coverEl.style.fontSize = "16px";
          coverEl.style.color = "var(--osu-fav-border-strong)";
          coverEl.insertBefore(document.createTextNode("?"), coverEl.firstChild);
        },
      },
    });
    if (lazyUrl) img.dataset.src = lazyUrl;
    return img;
  }

  function patchVisibleCards(displayed) {
    const collCounts = buildCollectionCountIndex();
    displayed.forEach(([id, f]) => {
      const card = listEl.querySelector(`[data-fav-id="${id}"]`);
      if (!card) return;
      const infoDiv = card.children[1];
      const artistDiv = infoDiv?.children[1];
      fillCardMeta(
        {
          titleDiv: card.querySelector(".osu-fav-title") || infoDiv?.children[0],
          artistDiv,
          artistText: artistDiv?.children[0],
          metaDiv: infoDiv?.children[2],
          addToCollBtn: card.querySelector(".olf-coll-btn"),
        },
        f, collCounts.get(id) || 0,
      );

      const coverDiv = card.children[0];
      const img = coverDiv?.querySelector("img");
      const nextCover = favoriteCoverUrl(f, id);
      if (img) {
        const curCover = img.dataset.coverUrl || img.dataset.src || "";
        if (nextCover && curCover !== nextCover) {
          img.dataset.coverUrl = nextCover;
          if (img.dataset.src) img.dataset.src = nextCover;
          else loadCoverInto(img, nextCover);
        }
      } else if (coverDiv && nextCover) {
        const ph = [...coverDiv.childNodes].find((n) => n.nodeType === 3);
        if (ph) ph.remove();
        coverDiv.style.fontSize = coverDiv.style.color = "";
        const nimg = makeCoverImg(coverDiv, null);
        coverDiv.insertBefore(nimg, coverDiv.firstChild);
        loadCoverInto(nimg, nextCover);
      }
    });
  }

  function renderList() {
    panel._osuFavRenderCount = (panel._osuFavRenderCount || 0) + 1;
    const favs = getFavorites();
    let entries = Object.entries(favs);

    const viewKey = JSON.stringify([currentSort, sortAsc, searchQuery.trim().toLowerCase(), filterState, activeCollectionId]);
    const sameView = viewKey === renderList._viewKey;
    renderList._viewKey = viewKey;

    const liveScroll = listEl.scrollTop;
    if (!sameView) renderList._lastGoodScroll = 0;
    else if (!renderList._rebuilding) renderList._lastGoodScroll = liveScroll;
    const savedScroll = !sameView ? 0 : renderList._rebuilding ? Math.max(liveScroll, renderList._lastGoodScroll || 0) : liveScroll;

    if (sameView && renderList._builtOnce && Array.isArray(renderList._entries)) {
      const displayed = applyViewFilters(entries);
      if (renderList._entries.map(([id]) => String(id)).join("|") === displayed.map(([id]) => String(id)).join("|")) {
        patchVisibleCards(displayed);
        if (!renderList._rebuilding) renderList._lastGoodScroll = listEl.scrollTop;
        syncCurrentCardUI();
        return;
      }
    }
    renderList._builtOnce = true;
    renderList._rebuilding = true;

    const cBadge = panel.querySelector("#osu-fav-count");
    entries = applyViewFilters(entries);
    if (cBadge) cBadge.textContent = entries.length;
    renderList._entries = entries;
    const _collCounts = buildCollectionCountIndex();

    listEl.innerHTML = "";
    if (savedScroll <= 0) {
      listEl.scrollTop = 0;
      lastListScrollTop = 0;
    }
    renderList._token = (renderList._token || 0) + 1;
    if (renderList._imgObserver) renderList._imgObserver.disconnect();
    const imgObserver = new IntersectionObserver(
      (obsEntries, obs) => obsEntries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        obs.unobserve(entry.target);
        if (entry.target.dataset.src) loadCoverInto(entry.target, entry.target.dataset.src);
      }),
      { root: listEl, rootMargin: "100px 0px", threshold: 0 },
    );
    renderList._imgObserver = imgObserver;

    const settleEmpty = (msg) => {
      listEl.innerHTML = `<p style="text-align:center;color:var(--osu-fav-muted);padding:40px 20px;font-size:12px">${msg}</p>`;
      listEl.scrollTop = lastListScrollTop = renderList._lastGoodScroll = 0;
      renderList._rebuilding = false;
    };
    if (!Object.keys(favs).length) return settleEmpty("No favorites yet.");
    if (!entries.length) return settleEmpty("No matches.");

    const buildCard = ([id, f]) => {
      const coverUrl = favoriteCoverUrl(f, id);
      const coverEl = el("div", { cls: "olf-cover" });
      if (coverUrl) {
        const img = makeCoverImg(coverEl, coverUrl);
        img.dataset.coverUrl = coverUrl;
        coverEl.appendChild(img);
        imgObserver.observe(img);
      } else {
        coverEl.style.fontSize = "16px";
        coverEl.style.color = "var(--osu-fav-border-strong)";
        coverEl.textContent = "?";
      }

      const dimOverlay = el("div", { cls: "osu-fav-dim-overlay" });
      const titleDiv = el("div", { cls: "osu-fav-title" });
      const artistText = el("span", { css: "overflow:hidden;text-overflow:ellipsis;white-space:nowrap" });
      const artistDiv = el("div", { cls: "olf-artist-row" }, artistText);
      const metaDiv = el("div", { cls: "olf-meta" });
      const addToCollBtn = el("button", {
        type: "button",
        cls: "olf-coll-btn",
        on: {
          click: (e) => {
            e.stopPropagation();
            showAddToCollectionMenu(addToCollBtn, id, () => {
              paintCollBtn(addToCollBtn, collectionsContainingMap(id).length);
              if (activeCollectionId) renderList();
            });
          },
        },
      });
      fillCardMeta({ titleDiv, artistText, artistDiv, metaDiv, addToCollBtn }, f, _collCounts.get(id) || 0);

      const progressBar = el("div", { cls: "osu-fav-progress-bar" });
      const progressWrap = el("div", { cls: "osu-fav-progress-wrap" }, progressBar);
      const info = el(
        "div",
        { cls: "olf-info" },
        titleDiv, artistDiv, metaDiv,
        el("div", { cls: "olf-date-row" }, el("span", { cls: "olf-date", text: formatDate(f.favourited_at) }), addToCollBtn),
        progressWrap,
      );

      const defaultMirror = resolveDefaultMirror(id);
      const soleOption = !defaultMirror ? (() => { const opts = buildDownloadOptions(id); return opts.length === 1 ? opts[0] : null; })() : null;
      const dlTarget = defaultMirror || soleOption;
      const downloadLink = dlTarget
        ? el("a", {
            cls: "olf-act",
            href: dlTarget.url,
            target: "_blank",
            rel: "noopener",
            text: "Download",
            title: defaultMirror ? `Download via ${dlTarget.label} - change default in Settings` : `Download via ${dlTarget.label}`,
          })
        : el("button", {
            type: "button",
            cls: "olf-act",
            title: "Download map (official + mirrors)",
            text: "Download ▾",
            on: { click: (e) => { e.stopPropagation(); showDownloadMenu(downloadLink, id); } },
          });

      const actions = el(
        "div",
        { cls: "olf-actions" },
        el("a", { cls: "olf-act", href: `https://osu.ppy.sh/beatmapsets/${id}`, target: "_blank", text: "Open" }),
        downloadLink,
        el("button", {
          cls: "olf-act olf-act-del",
          text: "Remove",
          on: {
            click: () => {
              const all = getFavorites();
              delete all[id];
              setFavorites(all);
              updateFloatingHeart();
              scheduleAutoBackup();
              renderList();
            },
          },
        }),
      );

      ensureAudio();
      const previewUrl = previewSourceUrl(id, f.preview || `https://b.ppy.sh/preview/${id}.mp3`);
      const previewBtn = el("button", {
        cls: "osu-fav-preview-btn",
        html: playSVG(),
        title: "Preview audio",
        on: {
          click: (e) => {
            e.stopPropagation();
            const audio = window._osuFavAudio;
            if (audio._npCurrentId === id) {
              if (audio._pendingSourceId === id) return;
              if (!audio.paused) {
                audio.pause();
                setCardPlayVisual(previewBtn, dimOverlay, null, false);
              } else {
                audio._activeBtn = previewBtn;
                audio._activeBar = progressBar;
                audio._activeDim = dimOverlay;
                audio.play();
                setCardPlayVisual(previewBtn, dimOverlay, progressWrap, true);
              }
              return;
            }
            startPlayback(id, f, { navigated: false });
          },
        },
      });
      hover(
        coverEl,
        () => {
          previewBtn.style.opacity = "var(--osu-fav-active-opacity, 0.8)";
          dimOverlay.style.background = "rgba(51,51,51,var(--osu-fav-hover-dim, 0.65))";
          if (!previewBtn._playing) { previewBtn.style.borderColor = previewBtn.style.color = "var(--osu-fav-accent)"; }
        },
        () => { if (!previewBtn._playing) setCardPlayVisual(previewBtn, dimOverlay, null, false); },
      );

      coverEl.append(dimOverlay, previewBtn);

      const liveAudio = window._osuFavAudio;
      if (liveAudio && liveAudio._npCurrentId === String(id)) {
        liveAudio._activeBtn = previewBtn;
        liveAudio._activeBar = progressBar;
        liveAudio._activeDim = dimOverlay;
        const playing = !liveAudio.paused && !liveAudio.ended;
        setCardPlayVisual(previewBtn, playing ? dimOverlay : null, playing ? progressWrap : null, playing);
        if (playing) progressBar.style.width = (liveAudio.duration ? (liveAudio.currentTime / liveAudio.duration) * 100 : 0) + "%";
      }

      const card = el("div", { cls: "olf-card" }, coverEl, info, actions);
      card.dataset.favId = id;
      const prewarm = () => prewarmCachedPreview(previewUrl);
      ["mouseenter", "pointerdown", "focusin"].forEach((ev) => card.addEventListener(ev, prewarm, { once: true }));
      return card;
    };

    const CHUNK_SIZE = 25, renderToken = renderList._token;
    let cursor = 0, scrollRestored = savedScroll <= 0;
    const renderChunk = () => {
      if (renderList._token !== renderToken) return;
      const end = Math.min(cursor + CHUNK_SIZE, entries.length);
      const chunk = document.createDocumentFragment();
      for (; cursor < end; cursor++) chunk.appendChild(buildCard(entries[cursor]));
      listEl.appendChild(chunk);
      const finished = cursor >= entries.length;
      if (!scrollRestored) {
        const maxScroll = listEl.scrollHeight - listEl.clientHeight;
        if (maxScroll >= savedScroll || finished) {
          listEl.scrollTop = Math.min(savedScroll, Math.max(0, maxScroll));
          scrollRestored = true;
          lastListScrollTop = listEl.scrollTop;
        }
      }
      if (finished) {
        renderList._rebuilding = false;
        renderList._lastGoodScroll = listEl.scrollTop;
      } else requestAnimationFrame(renderChunk);
    };
    requestAnimationFrame(renderChunk);
  }

  function updateMobileSearchBar() {
    if (settingsOpen) return;
    const isMobile = window.matchMedia("(max-width: 600px)").matches;
    if (!isMobile) {
      searchBarCollapsed = false;
    } else {
      const scrollTop = listEl.scrollTop;
      if (scrollTop <= 4 || scrollTop < lastListScrollTop - 2) searchBarCollapsed = false;
      else if (scrollTop > lastListScrollTop + 2) searchBarCollapsed = true;
      lastListScrollTop = scrollTop;
    }
    const c = isMobile && searchBarCollapsed;
    Object.assign(searchInput.style, {
      maxHeight: c ? "0" : "40px", opacity: c ? "0" : "1", marginBottom: c ? "-1px" : "0",
      paddingTop: c ? "0" : "6px", paddingBottom: c ? "0" : "6px", borderWidth: c ? "0" : "1px",
      pointerEvents: c ? "none" : "auto",
    });
    const hh = c ? "54px" : "100px";
    Object.assign(header.style, { height: hh, maxHeight: hh, paddingTop: "10px", paddingBottom: "8px" });
    headerTop.style.marginBottom = c ? "0" : "8px";
  }
  listEl.addEventListener("scroll", updateMobileSearchBar, { passive: true });
  window.addEventListener("resize", updateMobileSearchBar);

  const bottomBar = el("div", { id: "osu-fav-bottom-bar" }, nowPlayingBar, footer);
  panel.append(header, ...(githubBanner ? [githubBanner] : []), toolbar, contentArea, bottomBar);
  document.body.appendChild(panel);
  unpinPanelViewport = pinToVisualViewport(panel);
  panel._osuFavRefresh = renderList;
  renderList();

  if (_session) {
    if (searchQuery) searchInput.value = searchQuery;
    if (settingsOpen) setView(true);
    if (_sessionScrollTop > 0) {
      const trySessionScroll = () => {
        if (panel._osuFavRenderCount && listEl.scrollHeight - listEl.clientHeight >= _sessionScrollTop) {
          listEl.scrollTop = _sessionScrollTop;
        } else if (panel._osuFavRenderCount < 20) requestAnimationFrame(trySessionScroll);
      };
      requestAnimationFrame(trySessionScroll);
    }
  }

  listEl.addEventListener("scroll", throttledPersistPanelState, { passive: true });
  flushOnPageHide(persistPanelState);
  persistPanelState();
  updateFooterStatus();
  updateMobileSearchBar();

  if (autoUpdateChecksEnabled()) {
    const currentVersion = getCurrentVersion();
    checkVersionUpdate(true).then((latest) => {
      if (latest && isNewerVersion(currentVersion, latest)) showPanelUpdateOverlay(latest);
    });
  }
}

let _panelRefreshQueued = false;
let _panelRefreshForced = false;

export function refreshFavoritesPanel(force = false) {
  if (_panelRefreshQueued) {
    _panelRefreshForced = _panelRefreshForced || force;
    return;
  }
  const panel = document.getElementById("osu-local-fav-panel");
  if (!panel || typeof panel._osuFavRefresh !== "function") return;
  const countAtQueueTime = panel._osuFavRenderCount || 0;
  const forceThisRender = force;
  _panelRefreshQueued = true;

  const run = () => {
    _panelRefreshQueued = false;
    const current = document.getElementById("osu-local-fav-panel");
    if (!current || typeof current._osuFavRefresh !== "function") {
      _panelRefreshForced = false;
      return;
    }
    if (!forceThisRender && current === panel && (current._osuFavRenderCount || 0) !== countAtQueueTime) return;
    try { current._osuFavRefresh(); } catch (e) { console.warn("[osu-local-favorites] panel refresh failed:", e); }
    const rerunForced = _panelRefreshForced;
    _panelRefreshForced = false;
    if (rerunForced) refreshFavoritesPanel(true);
  };

  if (typeof requestAnimationFrame === "function") requestAnimationFrame(run);
  else setTimeout(run, 0);
}
