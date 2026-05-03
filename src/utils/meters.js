export function formatMeters(value) {
  const meters = Math.max(0, Math.round(Number(value) || 0));
  return `${meters.toLocaleString("en-US")}m`;
}

export function formatSpeed(value) {
  return `${Number(value || 0).toFixed(1)} m/s`;
}

