const STORAGE_KEY = "foryt.runner.assets.v1";

function sanitizeAssetForStorage(asset) {
  const { objectUrl, ...rest } = asset;
  return {
    ...rest,
    storageNote:
      rest.storageNote ||
      "Metadata is stored in the browser. Large local uploads may need to be selected again after reload.",
  };
}

function canUseStorage() {
  return typeof window !== "undefined" && "localStorage" in window;
}

export function loadUserAssets() {
  if (!canUseStorage()) return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveUserAssets(assets) {
  if (!canUseStorage()) return false;

  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(assets.map((asset) => sanitizeAssetForStorage(asset))),
    );
    return true;
  } catch {
    return false;
  }
}

export function upsertUserAsset(asset) {
  const assets = loadUserAssets();
  const next = assets.some((item) => item.id === asset.id)
    ? assets.map((item) => (item.id === asset.id ? asset : item))
    : [asset, ...assets];
  saveUserAssets(next);
  return next;
}

export function removeUserAsset(id) {
  const next = loadUserAssets().filter((asset) => asset.id !== id);
  saveUserAssets(next);
  return next;
}
