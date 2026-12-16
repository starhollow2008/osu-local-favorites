import { hinaiDurationSec, isFirefoxAndroid } from "../api/previews.js";
import { forgetCachedMedia, getKnownCachedBlob, getOrCreateBlobUrl, prewarmCachedPreview } from "../data/media-cache-db.js";
import { clearPlaybackState, flushOnPageHide, savePlaybackState } from "../data/session-state.js";
import { musicAutoNextEnabled, musicLoopEnabled, musicVolumePct } from "../data/playback-settings.js";
import {
  bindMediaSessionActions,
  clearMediaSession,
  refreshMediaSessionQueueActions,
  setMediaSessionMetadata,
  setMediaSessionPlaybackState,
  updateMediaSessionPosition,
} from "./media-session.js";
import { pauseIcon, playIcon } from "./theme.js";

const PLAYBACK_SAVE_INTERVAL_MS = 5000;
const SHORT_CLIP_MAX_SECONDS = 35;
let _lastPlaybackSaveAt = 0;

function persistPlaybackState(audio, force = false) {
  const now = Date.now();
  if (!force && now - _lastPlaybackSaveAt < PLAYBACK_SAVE_INTERVAL_MS) return;
  _lastPlaybackSaveAt = now;
  savePlaybackState(audio._npCurrentId, audio.currentTime, !audio.paused);
}

export function setCardPlayVisual(btn, dim, barWrap, playing) {
  if (btn) {
    if (btn._playing !== playing) btn.innerHTML = playing ? pauseIcon() : playIcon();
    btn._playing = playing;
    btn.style.opacity = playing ? "var(--osu-fav-active-opacity, 0.8)" : "var(--osu-fav-idle-opacity, 0.15)";
    btn.style.borderColor = playing ? "var(--osu-fav-accent)" : "var(--osu-fav-border)";
    btn.style.color = playing ? "var(--osu-fav-accent)" : "var(--osu-fav-secondary)";
  }
  if (barWrap) barWrap.style.display = playing ? "block" : "none";
  if (dim) dim.style.background = playing ? "rgba(51,51,51,var(--osu-fav-hover-dim, 0.65))" : "rgba(51,51,51,var(--osu-fav-idle-dim, 0))";
}

export function resetActiveCardUI(audio) {
  setCardPlayVisual(audio._activeBtn, audio._activeDim, audio._activeBar?.parentElement, false);
  if (audio._activeBar) audio._activeBar.style.width = "0%";
  audio._activeBtn = audio._activeBar = audio._activeDim = null;
  if (audio._npProgressBar) audio._npProgressBar.style.width = "0%";
}

function handleTrackEnded(audio, advance) {
  if (musicLoopEnabled()) {
    try { audio.currentTime = 0; } catch {}
    audio.play()?.catch?.(() => {
      setMediaSessionPlaybackState("paused");
      if (audio._npPlayBtn) audio._npPlayBtn.innerHTML = playIcon();
    });
  } else if (musicAutoNextEnabled() && advance) {
    advance(1, {});
  } else {
    stopPlayback(audio);
  }
}

export function ensureAudio() {
  if (window._osuFavAudio) return window._osuFavAudio;
  const audio = document.createElement("audio");
  audio.preload = isFirefoxAndroid() ? "none" : "metadata";
  audio.setAttribute("playsinline", "");
  audio.setAttribute("aria-hidden", "true");
  audio.tabIndex = -1;
  audio.style.cssText = "position:fixed;width:1px;height:1px;left:-9999px;top:-9999px;opacity:0;pointer-events:none";
  audio.volume = musicVolumePct() / 100;
  (document.body || document.documentElement).appendChild(audio);
  window._osuFavAudio = audio;
  flushOnPageHide(() => persistPlaybackState(audio, true));

  Object.assign(audio, {
    _activeBtn: null, _activeBar: null, _activeDim: null,
    _npBar: null, _npTitle: null, _npArtist: null, _npPlayBtn: null, _npProgressBar: null, _npThumb: null, _npBg: null,
    _npCurrentId: null, _npCurrentTitle: "", _npCurrentArtist: "",
    _queueNavigated: false, _queueDirection: 1, _queueSkipAttempt: 0, _queueAdvance: null,
    _shufflePreviousId: null,
    _fallbackPreviewUrl: null, _usingFullSongSource: false, _sourceFallbackAttempted: false, _hinaiDurationSec: null,
    _activeCacheKey: null, _usingBlobCache: false, _playRequestSeq: 0, _pendingSourceId: null, _mediaSessionSignature: null,
    _updateMediaSessionPositionState: () => updateMediaSessionPosition(audio),
  });
  bindMediaSessionActions(audio);

  audio.addEventListener("timeupdate", () => {
    const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    if (audio._activeBar) audio._activeBar.style.width = pct + "%";
    if (audio._npProgressBar) audio._npProgressBar.style.width = pct + "%";
    persistPlaybackState(audio);
  });

  audio.addEventListener("play", () => {
    if (audio._npPlayBtn) audio._npPlayBtn.innerHTML = pauseIcon();
    setMediaSessionMetadata(audio);
    refreshMediaSessionQueueActions(audio);
    setMediaSessionPlaybackState("playing");
    updateMediaSessionPosition(audio);
    persistPlaybackState(audio, true);
  });
  audio.addEventListener("pause", () => {
    if (audio._npPlayBtn) audio._npPlayBtn.innerHTML = playIcon();
    if (!audio.ended) setMediaSessionPlaybackState("paused");
    updateMediaSessionPosition(audio);
    persistPlaybackState(audio, true);
  });

  const syncPosition = () => updateMediaSessionPosition(audio);
  ["seeked", "durationchange", "ratechange"].forEach((ev) => audio.addEventListener(ev, syncPosition));

  function fallbackToOfficialPreview(sourceAtEvent) {
    const currentSource = audio.currentSrc || audio.src;
    const fallbackUrl = audio._fallbackPreviewUrl;
    if (!audio._usingFullSongSource || audio._sourceFallbackAttempted || !fallbackUrl || !audio._activePreviewUrl || (sourceAtEvent && currentSource !== sourceAtEvent)) {
      return false;
    }
    audio._sourceFallbackAttempted = true;
    audio._usingFullSongSource = false;
    audio._hinaiDurationSec = null;
    audio._usingBlobCache = false;
    audio._activeCacheKey = fallbackUrl;

    let fallbackSource = fallbackUrl;
    const cachedFallback = getKnownCachedBlob(fallbackUrl);
    if (cachedFallback) {
      fallbackSource = getOrCreateBlobUrl(fallbackUrl, cachedFallback);
      audio._usingBlobCache = true;
    } else {
      prewarmCachedPreview(fallbackUrl);
    }
    audio._activePreviewUrl = fallbackSource;
    audio.src = fallbackSource;
    audio.load();

    const fallbackTrackId = audio._npCurrentId;
    const keepMiniPlayer = () => {
      if (audio._npCurrentId !== fallbackTrackId || audio._activePreviewUrl !== fallbackSource || audio.ended || !audio._npBar) return;
      const bottomBar = audio._npBar.closest("#osu-fav-bottom-bar");
      if (!bottomBar || bottomBar.dataset.view !== "settings") audio._npBar.style.display = "flex";
    };
    keepMiniPlayer();
    setTimeout(keepMiniPlayer, 0);
    setTimeout(keepMiniPlayer, 300);

    audio.play()?.catch?.(keepMiniPlayer);
    return true;
  }

  audio._maybeFallbackToOfficial = () => {
    if (!audio._usingFullSongSource || !Number.isFinite(audio.duration)) return false;
    const expected = hinaiDurationSec(audio._hinaiDurationSec);
    const isShort = expected !== null ? audio.duration + Math.max(2, expected * 0.01) < expected : audio.duration <= SHORT_CLIP_MAX_SECONDS;
    return isShort ? fallbackToOfficialPreview(audio.currentSrc || audio.src) : false;
  };

  audio.addEventListener("loadedmetadata", () => {
    if (audio._maybeFallbackToOfficial()) return;
    setMediaSessionMetadata(audio);
    updateMediaSessionPosition(audio);
  });

  audio.addEventListener("error", () => {
    const currentSource = audio.currentSrc || audio.src;
    if (audio._usingBlobCache && audio._activeCacheKey) {
      const failedKey = audio._activeCacheKey;
      const resumeAt = audio.currentTime;
      forgetCachedMedia(failedKey);
      audio._usingBlobCache = false;
      audio._activePreviewUrl = failedKey;
      audio.src = failedKey;
      audio.load();
      try { audio.currentTime = resumeAt; } catch (_) {}
      audio.play()?.catch?.(() => stopPlayback(audio));
      return;
    }
    if (audio._usingFullSongSource) fallbackToOfficialPreview(currentSource);
    else if (audio._sourceFallbackAttempted && audio._fallbackPreviewUrl && (audio._activePreviewUrl || audio._fallbackPreviewUrl) === currentSource) {
      stopPlayback(audio);
    }
  });

  audio.addEventListener("ended", () => {
    if (audio.ended) handleTrackEnded(audio, audio._queueAdvance);
  });

  return audio;
}

function stopPlayback(audio) {
  resetActiveCardUI(audio);
  if (audio._npBar) audio._npBar.style.display = "none";
  audio._npCurrentId = null;
  audio._npCurrentTitle = "";
  audio._npCurrentArtist = "";
  audio._pendingSourceId = null;
  audio._queueAdvance = null;
  refreshMediaSessionQueueActions(audio);
  clearMediaSession(audio);
  clearPlaybackState();
}

export function swapAudioSourceToCached(audio, sourceUrl) {
  const cachedBlob = getKnownCachedBlob(sourceUrl);
  if (!cachedBlob) return Promise.resolve(false);
  const trackId = audio._npCurrentId;
  const requestSeq = audio._playRequestSeq;
  const ownsTrack = () => audio._npCurrentId === trackId && audio._playRequestSeq === requestSeq && audio._activeCacheKey === sourceUrl;
  if (!ownsTrack() || audio.ended) return Promise.resolve(false);

  const localUrl = getOrCreateBlobUrl(sourceUrl, cachedBlob);
  const applyState = () => { audio._usingBlobCache = true; audio._activePreviewUrl = localUrl; };

  if (audio.paused) {
    const resumeAt = audio.currentTime;
    try { audio.preload = "auto"; } catch {}
    applyState();
    const onMeta = () => {
      if (!ownsTrack() || audio._activePreviewUrl !== localUrl || (audio.currentSrc && audio.currentSrc !== localUrl) || audio.readyState < 1) return;
      audio.removeEventListener("loadedmetadata", onMeta);
      try { if (Number.isFinite(resumeAt) && resumeAt > 0 && resumeAt < (audio.duration || Infinity)) audio.currentTime = resumeAt; } catch (_) {}
    };
    audio.addEventListener("loadedmetadata", onMeta);
    audio.src = localUrl;
    try { audio.load(); } catch {}
    return Promise.resolve(true);
  }

  return new Promise((resolve) => {
    let settled = false, handoffStarted = false, shadow = null, shadowWatchdog = null, mainMetaWatchdog = null, shadowEndHandled = false;
    const startedActive = audio._activePreviewUrl;
    const superseded = () => !ownsTrack() || (handoffStarted ? audio._activePreviewUrl !== localUrl : audio._activePreviewUrl !== startedActive);
    const cleanupShadow = () => {
      if (!shadow) return;
      try { shadow.pause(); } catch {}
      try { shadow.src = ""; } catch {}
      shadow = null;
    };
    const finish = (ok) => {
      if (settled) return;
      settled = true;
      clearTimeout(shadowWatchdog);
      clearTimeout(mainMetaWatchdog);
      cleanupShadow();
      resolve(ok);
    };
    const handleShadowEnded = () => {
      if (settled || !handoffStarted || shadowEndHandled || superseded()) return;
      shadowEndHandled = true;
      const advance = audio._queueAdvance;
      finish(true);
      handleTrackEnded(audio, advance);
    };

    shadowWatchdog = setTimeout(() => finish(false), 5000);

    try {
      shadow = new Audio(localUrl);
      shadow.preload = "auto";
      shadow.addEventListener("ended", handleShadowEnded);
      shadow.addEventListener("error", () => { if (!handoffStarted) finish(false); }, { once: true });
      shadow.addEventListener("canplay", () => {
        if (settled || handoffStarted || superseded()) return finish(false);
        const sh = shadow;
        const shadowTarget = audio.currentTime;
        if (!Number.isFinite(shadowTarget) || shadowTarget < 0) return finish(false);

        const startShadow = () => {
          if (settled || handoffStarted || superseded()) return finish(false);
          if (!Number.isFinite(sh.currentTime) || Math.abs(sh.currentTime - shadowTarget) > 0.75) return finish(false);
          const sp = sh.play();
          const proceed = () => {
            if (settled || handoffStarted) return;
            clearTimeout(shadowWatchdog);
            if (superseded()) return finish(false);
            beginMainHandoff();
          };
          if (sp && typeof sp.then === "function") sp.then(proceed).catch(() => finish(false));
          else proceed();
        };

        if (Math.abs(sh.currentTime - shadowTarget) <= 0.15 && !sh.seeking) {
          startShadow();
        } else {
          const onShadowSeeked = () => startShadow();
          sh.addEventListener("seeked", onShadowSeeked, { once: true });
          try { sh.currentTime = shadowTarget; } catch (_) {
            sh.removeEventListener("seeked", onShadowSeeked);
            return finish(false);
          }
          if (!sh.seeking && Math.abs(sh.currentTime - shadowTarget) <= 0.15) {
            sh.removeEventListener("seeked", onShadowSeeked);
            startShadow();
          }
        }
      }, { once: true });
    } catch { return finish(false); }

    const beginMainHandoff = () => {
      if (settled || handoffStarted) return;
      handoffStarted = true;
      let resumeFrom = 0;
      try { resumeFrom = shadow ? shadow.currentTime : audio.currentTime; } catch {}
      try { audio.preload = "auto"; } catch {}
      applyState();

      let metaDone = false;
      const onMeta = () => {
        if (metaDone || settled || superseded()) return;
        if ((audio.currentSrc && audio.currentSrc !== localUrl) || audio.readyState < 1 || !Number.isFinite(audio.duration)) return;
        metaDone = true;
        audio.removeEventListener("loadedmetadata", onMeta);
        clearTimeout(mainMetaWatchdog);
        if (shadow?.ended) return handleShadowEnded();

        const startMainPlayback = (attempt = 0) => {
          if (settled || superseded()) return;
          if (shadow?.ended) return handleShadowEnded();
          let bridgeDone = false, bridgeFallback = null;
          const finishBridge = () => {
            if (bridgeDone || settled || superseded()) return;
            if (shadow?.ended) return handleShadowEnded();
            if (audio.paused || audio.readyState < 2) return;
            const finalDrift = shadow ? shadow.currentTime - audio.currentTime : 0;
            if (finalDrift > 0.10 && attempt < 5) {
              bridgeDone = true;
              clearTimeout(bridgeFallback);
              audio.removeEventListener("playing", finishBridge);
              alignMainToShadow(attempt + 1);
              return;
            }
            bridgeDone = true;
            clearTimeout(bridgeFallback);
            audio.removeEventListener("playing", finishBridge);
            finish(true);
          };

          audio.addEventListener("playing", finishBridge);
          const p = audio.play();
          if (p && typeof p.then === "function") {
            p.then(() => { if (!audio.paused && audio.readyState >= 2) finishBridge(); })
              .catch(() => audio.removeEventListener("playing", finishBridge));
            bridgeFallback = setTimeout(() => { if (!audio.paused && audio.readyState >= 2) finishBridge(); }, 1500);
          } else {
            bridgeFallback = setTimeout(() => { if (!audio.paused && audio.readyState >= 2) finishBridge(); }, 400);
          }
        };

        const alignMainToShadow = (attempt = 0) => {
          if (settled || superseded()) return;
          if (shadow?.ended) return handleShadowEnded();
          const shadowPosition = shadow ? shadow.currentTime : resumeFrom;
          if (!Number.isFinite(shadowPosition)) return startMainPlayback(attempt);
          const target = Math.max(0, Math.min(shadowPosition, Number.isFinite(audio.duration) ? audio.duration : Infinity));
          if (target <= audio.currentTime + 0.04) return startMainPlayback(attempt);

          let seekDone = false, seekWatchdog = null;
          const onSeeked = () => {
            if (seekDone) return;
            seekDone = true;
            clearTimeout(seekWatchdog);
            audio.removeEventListener("seeked", onSeeked);
            if (settled || superseded() || !Number.isFinite(audio.currentTime) || Math.abs(audio.currentTime - target) > 0.75) return;
            if ((shadow ? shadow.currentTime - audio.currentTime : 0) > 0.10 && attempt < 5) return alignMainToShadow(attempt + 1);
            startMainPlayback(attempt);
          };
          audio.addEventListener("seeked", onSeeked, { once: true });
          try { audio.currentTime = target; } catch (_) { audio.removeEventListener("seeked", onSeeked); return; }
          if (!audio.seeking && Math.abs(audio.currentTime - target) <= 0.15) return onSeeked();
          seekWatchdog = setTimeout(() => {
            if (seekDone) return;
            if (!audio.seeking && Math.abs(audio.currentTime - target) <= 0.75) onSeeked();
            else { seekDone = true; audio.removeEventListener("seeked", onSeeked); }
          }, 2000);
        };

        alignMainToShadow();
      };

      audio.addEventListener("loadedmetadata", onMeta);
      mainMetaWatchdog = setTimeout(() => {
        if (!metaDone && audio.readyState >= 1 && Number.isFinite(audio.duration) && (!audio.currentSrc || audio.currentSrc === localUrl)) onMeta();
      }, 2000);
      audio.src = localUrl;
      try { audio.load(); } catch {}
    };
  });
}
