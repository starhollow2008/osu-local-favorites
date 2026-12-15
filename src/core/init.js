import { _GM_CROSS_TAB_CHANNEL, _GM_CROSS_TAB_SYNC_KEY } from "./gm-shim.js";
import { injectInterceptor } from "./interceptor.js";
import { COLLECTIONS_KEY, getCollections, invalidateCollectionsCache } from "../data/collections.js";
import { addManyToEnrichQueue, ensureEnrichDrainerRunning, getEnrichQueue } from "../data/enrichment.js";
import { wasPanelOpen } from "../data/session-state.js";
import { invalidateLoginCache } from "../data/mirrors.js";
import { STORAGE_KEY, favoritesFingerprint, getFavorites, invalidateFavoritesCache, onFavoritesChanged, reloadFavoritesQuietly } from "../data/storage.js";
import { autoUpdateChecksEnabled, checkVersionUpdate, getCurrentVersion, isNewerVersion } from "../data/version-check.js";
import { setMediaSessionMetadata, setMediaSessionPlaybackState } from "../ui/media-session.js";
import { addFavoriteAllButtons } from "../ui/copy-all-button.js";
import { refreshFavoritesPanel, showFavoritesPanel } from "../ui/main-panel.js";
import {
  ensureHeartIndicator,
  invalidateButtonMarkers,
  refreshButtons,
  resyncFavoriteButtons,
  updateFloatingHeart,
} from "../ui/floating-heart.js";
import { enableGuestDownloads, injectMirrorButtons } from "../ui/guest-downloads.js";
import { addGuestFavoriteButton } from "../ui/guest-fallback.js";
import {
  THEME_ACCENT_KEY,
  THEME_ACTIVE_OPACITY_KEY,
  THEME_HEART_KEY,
  THEME_HOVER_DIM_KEY,
  THEME_IDLE_DIM_KEY,
  THEME_IDLE_OPACITY_KEY,
  THEME_STYLE_KEY,
  applyTheme,
} from "../ui/theme.js";
import { showUpdatePrompt } from "../ui/update-prompt.js";

// ═══ Init ═══
function init() {
  applyTheme();

  const isMobileViewport = () => window.matchMedia?.("(max-width: 600px)").matches === true;

  if (!document.getElementById("osu-fav-qtip-style")) {
    const qtipStyle = document.createElement("style");
    qtipStyle.id = "osu-fav-qtip-style";
    qtipStyle.textContent = ".qtip{z-index:100003!important}";
    document.head.appendChild(qtipStyle);
  }

  let metadataRefreshTimer = null;
  onFavoritesChanged((detail) => {
    if (detail && detail.membershipChanged === false) {
      if (metadataRefreshTimer) return;
      metadataRefreshTimer = setTimeout(() => {
        metadataRefreshTimer = null;
        refreshFavoritesPanel();
      }, 1500);
      return;
    }
    resyncFavoriteButtons();
    refreshFavoritesPanel();
  });

  injectInterceptor();

  const migrateEnrichmentQueue = () => {
    try {
      const favs = getFavorites();
      addManyToEnrichQueue(Object.keys(favs).filter((id) => !favs[id].metadata_enriched));
      if (getEnrichQueue().length) ensureEnrichDrainerRunning();
    } catch (_) {}
  };
  if (typeof requestIdleCallback === "function") requestIdleCallback(migrateEnrichmentQueue, { timeout: 2500 });
  else setTimeout(migrateEnrichmentQueue, 1500);

  function syncPageUI(withHeart = false) {
    refreshButtons();
    if (!document.getElementById("osu-local-fav-ind")) ensureHeartIndicator();
    addFavoriteAllButtons();
    addGuestFavoriteButton();
    if (withHeart) updateFloatingHeart();
    enableGuestDownloads();
    injectMirrorButtons();
  }

  // ═══ Cross-tab sync ═══
  function listenGM(key, handler) {
    if (typeof GM_addValueChangeListener !== "function") return false;
    try {
      GM_addValueChangeListener(key, (_k, _old, newVal, remote) => {
        if (remote) handler(newVal);
      });
      return true;
    } catch (e) {
      console.warn("[osu-local-favorites] cross-tab sync unavailable:", e);
      return false;
    }
  }

  if (!listenGM(STORAGE_KEY, (newVal) => {
    invalidateFavoritesCache(newVal);
    invalidateCollectionsCache();
    updateFloatingHeart();
    refreshFavoritesPanel(true);
    invalidateButtonMarkers();
    refreshButtons();
  })) {
    console.warn("[osu-local-favorites] GM_addValueChangeListener unavailable - cross-tab sync limited");
  }
  listenGM(COLLECTIONS_KEY, () => {
    invalidateCollectionsCache();
    refreshFavoritesPanel(true);
  });
  [
    THEME_ACCENT_KEY, THEME_HEART_KEY, THEME_IDLE_OPACITY_KEY,
    THEME_IDLE_DIM_KEY, THEME_HOVER_DIM_KEY, THEME_ACTIVE_OPACITY_KEY, THEME_STYLE_KEY,
  ].forEach((k) => listenGM(k, applyTheme));

  let crossTabTimer1 = null;
  let crossTabTimer2 = null;
  function handleCrossTabSignal(changedKey) {
    const apply = () => {
      if (changedKey === STORAGE_KEY) invalidateFavoritesCache();
      else if (changedKey === COLLECTIONS_KEY) invalidateCollectionsCache();
      else return;
      refreshFavoritesPanel(true);
    };
    if (changedKey === STORAGE_KEY) {
      clearTimeout(crossTabTimer1);
      clearTimeout(crossTabTimer2);
      crossTabTimer1 = setTimeout(() => {
        apply();
        crossTabTimer2 = setTimeout(apply, 350);
      }, 75);
    } else if (changedKey === COLLECTIONS_KEY) {
      apply();
    }
  }

  window.addEventListener("storage", (e) => {
    if (e.key === _GM_CROSS_TAB_SYNC_KEY && e.newValue) {
      handleCrossTabSignal(String(e.newValue).split("|", 1)[0]);
    }
  });
  try {
    if (typeof BroadcastChannel === "function") {
      const ch = new BroadcastChannel(_GM_CROSS_TAB_CHANNEL);
      if (typeof ch.unref === "function") ch.unref();
      ch.addEventListener("message", (e) => handleCrossTabSignal(e && e.data ? String(e.data.key || "") : ""));
    }
  } catch (_) {}

  // Visibility: track store changes across tab switches + keep Android MediaSession alive + catch up UI.
  let fingerprintWhenHidden = null;
  let collectionsSnapshotWhenHidden = null;
  const collectionsSnapshot = () => {
    try {
      const cols = getCollections();
      return JSON.stringify(Object.keys(cols).sort().map((id) => {
        const c = cols[id] || {};
        return [id, c.name || "", Array.isArray(c.ids) ? c.ids : []];
      }));
    } catch (_) { return null; }
  };

  document.addEventListener("visibilitychange", () => {
    const audio = window._osuFavAudio;
    if (audio && !audio.paused && !audio.ended && audio._npCurrentId) {
      setMediaSessionMetadata(audio);
      setMediaSessionPlaybackState("playing");
      if (typeof audio._updateMediaSessionPositionState === "function") audio._updateMediaSessionPositionState();
    }

    if (document.hidden) {
      fingerprintWhenHidden = favoritesFingerprint();
      collectionsSnapshotWhenHidden = collectionsSnapshot();
      return;
    }

    const favsBefore = fingerprintWhenHidden;
    const colsBefore = collectionsSnapshotWhenHidden;
    fingerprintWhenHidden = null;
    collectionsSnapshotWhenHidden = null;

    reloadFavoritesQuietly();
    invalidateCollectionsCache();

    if (favsBefore === null || favsBefore !== favoritesFingerprint() || colsBefore !== collectionsSnapshot()) {
      refreshFavoritesPanel(true);
      updateFloatingHeart();
    }
    syncPageUI(true);
  });

  syncPageUI(false);

  if (autoUpdateChecksEnabled()) {
    checkVersionUpdate().then((latest) => {
      if (latest && isNewerVersion(getCurrentVersion(), latest)) showUpdatePrompt(latest);
    });
  }

  let timer = null;
  let themeObserver = null;
  let themeObservedBody = null;
  function observeCurrentBodyTheme() {
    if (!themeObserver || themeObservedBody === document.body || !document.body) return;
    if (themeObservedBody) themeObserver.disconnect();
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    themeObserver.observe(document.body, { attributes: true, attributeFilter: ["class", "style"] });
    themeObservedBody = document.body;
  }
  const debouncedRefresh = () => {
    if (timer) return;
    timer = setTimeout(() => {
      timer = null;
      if (!document.hidden) {
        observeCurrentBodyTheme();
        syncPageUI(true);
      }
    }, 600);
  };

  let mainObserver = null;
  function attachMainObserver() {
    if (mainObserver) mainObserver.disconnect();
    if (!document.body) return;
    mainObserver = new MutationObserver(debouncedRefresh);
    // Observe the document root so osu!'s body replacement during SPA navigation
    // cannot leave the userscript watching a detached body forever.
    mainObserver.observe(document.documentElement, { childList: true, subtree: true });
  }
  attachMainObserver();

  // ═══ Turbolinks / SPA resiliency ═══
  let restorePanelAfterNavigation = false;
  const rememberPanelBeforeNavigation = () => {
    restorePanelAfterNavigation = !!document.getElementById("osu-local-fav-panel");
  };

  function hardResync() {
    const panelWasOpen = !isMobileViewport() && (restorePanelAfterNavigation || !!document.getElementById("osu-local-fav-panel"));
    restorePanelAfterNavigation = false;

    const existingPanel = document.getElementById("osu-local-fav-panel");
    if (existingPanel && typeof existingPanel._osuFavRefresh !== "function") existingPanel.remove();

    ["osu-local-fav-ind", "osu-local-guest-fav-btn", "osu-fav-mirror-row", "osu-fav-dl-menu"]
      .forEach((id) => document.getElementById(id)?.remove());
    document.querySelectorAll(".osu-fav-all-btn").forEach((node) => node.remove());
    invalidateButtonMarkers();
    invalidateLoginCache();
    applyTheme();
    attachMainObserver();
    syncPageUI(true);
    [180, 650].forEach((delay) => setTimeout(() => { if (!document.hidden) syncPageUI(true); }, delay));
    if (panelWasOpen && !document.getElementById("osu-local-fav-panel")) showFavoritesPanel();
    refreshFavoritesPanel(true);
  }

  window.addEventListener("popstate", () => {
    rememberPanelBeforeNavigation();
    setTimeout(hardResync, 0);
  });
  document.addEventListener("turbolinks:before-cache", rememberPanelBeforeNavigation);
  document.addEventListener("turbo:before-cache", rememberPanelBeforeNavigation);
  document.addEventListener("turbolinks:load", hardResync);
  document.addEventListener("turbo:load", hardResync);
  window.addEventListener("pageshow", (e) => { if (e.persisted) hardResync(); });

  // osu! can change its hue/theme without a full navigation. Watch only body
  // theme attributes (not root style, which applyTheme itself updates).
  let themeRefreshTimer = null;
  themeObserver = new MutationObserver(() => {
    if (themeRefreshTimer) clearTimeout(themeRefreshTimer);
    themeRefreshTimer = setTimeout(() => {
      themeRefreshTimer = null;
      applyTheme();
      updateFloatingHeart();
    }, 80);
  });
  observeCurrentBodyTheme();

  // Combined SPA URL poll (800ms) + change-gated fallback DOM scan (~1.6s)
  let lastUrl = location.href;
  let panelWasOpenAtLastUrl = !!document.getElementById("osu-local-fav-panel");
  let scanSig = "";
  let scanTick = 0;
  setInterval(() => {
    const currentUrl = location.href;
    if (currentUrl !== lastUrl) {
      lastUrl = currentUrl;
      restorePanelAfterNavigation = panelWasOpenAtLastUrl || restorePanelAfterNavigation;
      hardResync();
    }
    panelWasOpenAtLastUrl = !!document.getElementById("osu-local-fav-panel");

    if (document.hidden || ++scanTick % 2 !== 0) return;
    const sig = location.pathname + "#" + document.querySelectorAll("button, span.beatmapset-panel__menu-item").length;
    const changed = sig !== scanSig;
    scanSig = sig;
    if (changed || scanTick % 16 === 0) syncPageUI(false);
  }, 800);

  [1000, 2200].forEach((ms) => setTimeout(() => syncPageUI(false), ms));

  if (!isMobileViewport() && wasPanelOpen() && !document.getElementById("osu-local-fav-panel")) showFavoritesPanel();
}

async function initLocalProfilesPage() {
  // The userscript also runs on loopback so its actual panel can be opened from Local Profiles.
  // Verify the served app before touching the page; other localhost sites are left alone.
  try {
    const response = await fetch(new URL("/api/app", location.origin), { cache: "no-store", credentials: "omit" });
    if (!response.ok || (await response.json()).app !== "osu-local-profiles") return;
  } catch (_) { return; }

  applyTheme();
  ensureHeartIndicator();
  onFavoritesChanged(() => refreshFavoritesPanel(true));

  // Modern reads the same osu-web HSL tokens as Local Profiles. A profile hue is
  // previewed by changing --base-hue-override on <html>, without a page reload.
  const profileThemeSignature = () => {
    const rootStyle = getComputedStyle(document.documentElement);
    const bodyStyle = getComputedStyle(document.body || document.documentElement);
    return ["--base-hue", "--base-hue-override", "--hsl-h1", "--hsl-h2", "--hsl-l1", "--hsl-l2", "--hsl-b3", "--hsl-b4", "--hsl-b5", "--hsl-c1", "--hsl-c2", "--hsl-d4", "--hsl-d5", "--hsl-f1"]
      .map((token) => `${rootStyle.getPropertyValue(token).trim()}|${bodyStyle.getPropertyValue(token).trim()}`).join(";");
  };
  let lastProfileTheme = profileThemeSignature();
  const profileThemeObserver = new MutationObserver(() => {
    const next = profileThemeSignature();
    if (next === lastProfileTheme) return;
    lastProfileTheme = next;
    applyTheme();
    updateFloatingHeart();
  });
  profileThemeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["style", "class"] });
  if (document.body) profileThemeObserver.observe(document.body, { attributes: true, attributeFilter: ["style", "class"] });
}

const localProfilesHost = typeof location !== "undefined" && location.protocol === "http:" && ["localhost", "127.0.0.1"].includes(location.hostname);
if (localProfilesHost) {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => { void initLocalProfilesPage(); }, { once: true });
  else void initLocalProfilesPage();
} else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
