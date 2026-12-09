import { scheduleAutoBackup } from "../api/osu-api.js";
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
  if (needsEnrich) {
    addToEnrichQueue(beatmapId);
    enrichBeatmapData(beatmapId);
    ensureEnrichDrainerRunning();
  }
  return !wasFav;
}
