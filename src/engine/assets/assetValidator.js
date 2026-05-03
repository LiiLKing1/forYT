import { ASSET_CATEGORIES } from "../../utils/constants.js";
import { hasAcceptedModelExtension } from "../../utils/file.js";

const MAX_RECOMMENDED_MODEL_BYTES = 20 * 1024 * 1024;

export function validateAssetMetadata(asset) {
  const errors = [];
  const warnings = [];
  const validCategories = ASSET_CATEGORIES.map((category) => category.id);

  if (!asset?.name?.trim()) errors.push("Asset name is required.");
  if (!validCategories.includes(asset?.category)) errors.push("Choose a valid asset category.");
  if (!asset?.license?.trim()) errors.push("License metadata is required.");
  if (!asset?.sourceName?.trim()) errors.push("Source name is required.");

  if (asset?.format !== "primitive") {
    const source = asset?.sourceUrl || asset?.localPath || asset?.objectUrl;
    if (!source) errors.push("Asset must include a URL, local path, or uploaded file source.");
    if (source && !hasAcceptedModelExtension(source) && !String(source).startsWith("data:")) {
      errors.push("Only direct .glb or .gltf model sources are supported.");
    }
  }

  if (asset?.size && asset.size > MAX_RECOMMENDED_MODEL_BYTES) {
    warnings.push("This model is larger than 20 MB. Preview and export may be slower.");
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

export function validateModelFile(file) {
  const errors = [];
  const warnings = [];

  if (!file) {
    errors.push("Choose a .glb or .gltf file.");
  } else {
    if (!hasAcceptedModelExtension(file.name)) {
      errors.push("Only .glb and .gltf files are supported.");
    }
    if (file.size > MAX_RECOMMENDED_MODEL_BYTES) {
      warnings.push("This model is larger than 20 MB. It can still be used, but may slow preview/export.");
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

export function validateAssetUrl(url) {
  const errors = [];
  let parsed;

  try {
    parsed = new URL(url);
  } catch {
    errors.push("Enter a valid URL.");
  }

  if (parsed && !["http:", "https:"].includes(parsed.protocol)) {
    errors.push("Only http and https model URLs are supported.");
  }

  if (parsed && !hasAcceptedModelExtension(parsed.pathname)) {
    errors.push("URL must point directly to a .glb or .gltf file.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

