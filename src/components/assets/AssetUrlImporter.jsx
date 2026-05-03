import { Link2 } from "lucide-react";
import { useState } from "react";
import {
  validateAssetMetadata,
  validateAssetUrl,
} from "../../engine/assets/assetValidator.js";
import { ASSET_CATEGORIES } from "../../utils/constants.js";

export function AssetUrlImporter({ onAddAsset, setStatus }) {
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState("obstacles");
  const [sourceName, setSourceName] = useState("");
  const [license, setLicense] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const urlValidation = validateAssetUrl(url);
    if (!urlValidation.valid) {
      setError(urlValidation.errors.join(" "));
      return;
    }

    const name = new URL(url).pathname.split("/").pop()?.replace(/\.(glb|gltf)$/i, "") || "Imported model";
    const format = url.toLowerCase().includes(".gltf") ? "gltf" : "glb";
    const asset = {
      id: `url-${Date.now()}-${name.replace(/[^a-z0-9]/gi, "-").toLowerCase()}`,
      name,
      category,
      sourceName: sourceName.trim() || "User-provided URL",
      sourceUrl: url.trim(),
      license: license.trim(),
      format,
      localPath: null,
      tags: ["url-import", category],
      active: true,
    };

    const metadataValidation = validateAssetMetadata(asset);
    if (!metadataValidation.valid) {
      setError(metadataValidation.errors.join(" "));
      return;
    }

    onAddAsset(asset);
    setStatus({
      type: metadataValidation.warnings.length ? "warning" : "success",
      message: "URL model metadata added to the asset library.",
      errors: [],
      warnings: metadataValidation.warnings,
    });
    setUrl("");
    setSourceName("");
    setLicense("");
    setError("");
  }

  return (
    <form className="asset-url-form" onSubmit={handleSubmit}>
      <div className="asset-import-row">
        <label className="field-label" htmlFor="url-category">
          URL category
        </label>
        <select
          id="url-category"
          className="select-input"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {ASSET_CATEGORIES.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </div>
      <input
        className="text-input"
        value={url}
        onChange={(event) => setUrl(event.target.value)}
        placeholder="Direct https://.../model.glb URL"
      />
      <input
        className="text-input"
        value={sourceName}
        onChange={(event) => setSourceName(event.target.value)}
        placeholder="Source name"
      />
      <input
        className="text-input"
        value={license}
        onChange={(event) => setLicense(event.target.value)}
        placeholder="License metadata"
      />
      {error ? <p className="error-text">{error}</p> : null}
      <button type="submit" className="secondary-button">
        <Link2 size={16} /> Import URL
      </button>
    </form>
  );
}

