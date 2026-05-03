export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const ACCEPTED_MODEL_EXTENSIONS = [".glb", ".gltf"];

export function hasAcceptedModelExtension(value = "") {
  const normalized = value.toLowerCase().split("?")[0].split("#")[0];
  return ACCEPTED_MODEL_EXTENSIONS.some((extension) => normalized.endsWith(extension));
}

export function validateMissionImageFile(file) {
  if (!file) return { valid: false, error: "Choose a mission image file." };
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return { valid: false, error: "Mission image must be PNG, JPG, or WEBP." };
  }
  return { valid: true, error: "" };
}

export function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read the selected file."));
    reader.readAsDataURL(file);
  });
}

export function formatFileSize(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

