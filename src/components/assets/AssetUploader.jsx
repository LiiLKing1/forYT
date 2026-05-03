import { UploadCloud } from "lucide-react";
import { useState } from "react";
import { validateModelFile } from "../../engine/assets/assetValidator.js";
import { ASSET_CATEGORIES } from "../../utils/constants.js";
import { formatFileSize, readFileAsDataUrl } from "../../utils/file.js";

const DATA_URL_LIMIT_BYTES = 4 * 1024 * 1024;

export function AssetUploader({ onAddAsset, setStatus }) {
  const [category, setCategory] = useState("obstacles");
  const [message, setMessage] = useState("");

  async function handleFile(file) {
    const validation = validateModelFile(file);
    if (!validation.valid) {
      setMessage(validation.errors.join(" "));
      return;
    }

    const extension = file.name.toLowerCase().endsWith(".gltf") ? "gltf" : "glb";
    const objectUrl = URL.createObjectURL(file);
    let sourceUrl = "";

    if (file.size <= DATA_URL_LIMIT_BYTES) {
      try {
        sourceUrl = await readFileAsDataUrl(file);
      } catch {
        sourceUrl = "";
      }
    }

    const asset = {
      id: `upload-${Date.now()}-${file.name.replace(/[^a-z0-9]/gi, "-").toLowerCase()}`,
      name: file.name.replace(/\.(glb|gltf)$/i, ""),
      category,
      sourceName: "Local upload",
      sourceUrl,
      objectUrl,
      license: "User provided. Confirm commercial usage rights before publishing.",
      format: extension,
      localPath: null,
      size: file.size,
      tags: ["local-upload", category],
      active: true,
      storageNote:
        file.size <= DATA_URL_LIMIT_BYTES
          ? "Small model was stored as browser metadata."
          : "Large local model is available in this session and may need re-upload after reload.",
    };

    onAddAsset(asset);
    const warnings = validation.warnings || [];
    setMessage(`Added ${file.name} (${formatFileSize(file.size)}).`);
    setStatus({
      type: warnings.length ? "warning" : "success",
      message: "Local model added to the asset library.",
      errors: [],
      warnings,
    });
  }

  return (
    <div
      className="asset-uploader"
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        handleFile(event.dataTransfer.files?.[0]);
      }}
    >
      <div className="asset-import-row">
        <label className="field-label" htmlFor="upload-category">
          Upload category
        </label>
        <select
          id="upload-category"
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
      <label className="dropzone">
        <input
          type="file"
          accept=".glb,.gltf,model/gltf-binary,model/gltf+json"
          onChange={(event) => handleFile(event.target.files?.[0])}
        />
        <UploadCloud size={18} />
        Drop or choose .glb / .gltf
      </label>
      {message ? <p className="fine-print">{message}</p> : null}
    </div>
  );
}

