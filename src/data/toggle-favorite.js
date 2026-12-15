import { scheduleAutoBackup } from "../api/osu-api.js";
import { localProfilesQueueFavoriteChange } from "../api/local-profiles.js";
import { getBeatmapDataFromCard, getBeatmapDataFromJSON } from "./beatmap-extraction.js";
import { addToEnrichQueue, enrichBeatmapData, ensureEnrichDrainerRunning, removeFromEnrichQueue } from "./enrichment.js";
import { createFavoriteRecord } from "./favorite-schema.js";
import { getFavorites, setFavorites } from "./storage.js";
import { updateFloatingHeart } from "../ui/floating-heart.js";

// ═══ Toggle favorite ═══
export function toggleFavorite(beatmapId, card) {
  if (!beatmapId) return null;
  const favs = getFavorites();
  const wasFav = !!favs[beatmapId];
  let needsEnrich = false;

  if (wasFav) {
    delete favs[beatmapId];
    removeFromEnrichQueue(beatmapId);
  } else {
    const jsonData = getBeatmapDataFromJSON();
    if (jsonData) {
      favs[beatmapId] = jsonData;
    } else {
      needsEnrich = true;
      favs[beatmapId] = (card && getBeatmapDataFromCard(card)) || createFavoriteRecord({
        id: String(beatmapId),
        url: "https://osu.ppy.sh/beatmapsets/" + beatmapId,
        preview: "https://b.ppy.sh/preview/" + beatmapId + ".mp3",
        favourited_at: new Date().toISOString(),
      });
    }
  }

  setFavorites(favs);
  updateFloatingHeart();
  scheduleAutoBackup();
  localProfilesQueueFavoriteChange(beatmapId, wasFav ? "remove" : "add")
    .catch((error) => console.warn("[osu-local-favorites] Local Profiles sync failed:", error));
  if (needsEnrich) {
    addToEnrichQueue(beatmapId);
    // The Local Profiles page is an integration surface, not an osu! page. Keep the
    // enrichment job persisted here, but let the normal osu! page drain it later.
    if (location.hostname === "osu.ppy.sh") {
      enrichBeatmapData(beatmapId);
      ensureEnrichDrainerRunning();
    }
  }
  return !wasFav;
}
