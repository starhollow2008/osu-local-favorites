let _manualEnrichmentRunning = false;

export function isReenrichRunning() {
  return _manualEnrichmentRunning;
}

export function setReenrichRunning(running) {
  _manualEnrichmentRunning = !!running;
}
