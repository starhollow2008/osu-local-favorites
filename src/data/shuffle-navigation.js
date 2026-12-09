export function nextQueueIndex(entries, currentId, direction, shuffle, history, random = Math.random) {
  const count = entries.length;
  if (!count) return -1;

  const currentIndex = entries.findIndex(([id]) => id === currentId);
  if (count === 1) {
    if (history) history.previousId = null;
    return 0;
  }

  if (shuffle) {
    if (direction < 0) {
      const previousIndex = history && history.previousId != null
        ? entries.findIndex(([id]) => id === history.previousId)
        : -1;
      if (previousIndex >= 0 && previousIndex !== currentIndex) {
        history.previousId = null;
        return previousIndex;
      }

      // With no recorded shuffle predecessor, Previous remains predictable
      // instead of unexpectedly choosing another random track.
      return currentIndex < 0 ? count - 1 : (currentIndex - 1 + count) % count;
    }

    const slot = Math.min(count - 1, Math.max(0, Math.floor(random() * (currentIndex < 0 ? count : count - 1))));
    const nextIndex = currentIndex < 0 || slot < currentIndex ? slot : slot + 1;
    if (history) history.previousId = currentId == null ? null : currentId;
    return nextIndex;
  }

  if (history) history.previousId = null;
  if (currentIndex < 0) return direction > 0 ? 0 : count - 1;
  return (currentIndex + direction + count) % count;
}
