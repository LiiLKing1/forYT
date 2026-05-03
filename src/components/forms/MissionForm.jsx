import { ImagePlus, X } from "lucide-react";
import { readFileAsDataUrl, validateMissionImageFile } from "../../utils/file.js";

export function MissionForm({ config, updateConfig, setMissionImage, setStatus }) {
  async function handleImageChange(file) {
    const validation = validateMissionImageFile(file);
    if (!validation.valid) {
      setStatus({ type: "error", errors: [validation.error], message: "Mission image rejected." });
      return;
    }

    try {
      const url = await readFileAsDataUrl(file);
      setMissionImage({
        name: file.name,
        type: file.type,
        size: file.size,
        url,
      });
      setStatus({
        type: "idle",
        message: "Mission image loaded.",
        errors: [],
        warnings: [],
      });
    } catch (error) {
      setStatus({ type: "error", errors: [error.message], message: "Image upload failed." });
    }
  }

  return (
    <section className="form-section">
      <div className="section-heading">
        <h2>Mission</h2>
      </div>

      <label className="field-label" htmlFor="mission-title">
        Mission Title
      </label>
      <input
        id="mission-title"
        className="text-input"
        value={config.missionTitle}
        onChange={(event) => updateConfig({ missionTitle: event.target.value })}
        placeholder="Escape the Prison"
      />

      <label className="field-label" htmlFor="mission-description">
        Mission Description
      </label>
      <textarea
        id="mission-description"
        className="text-input textarea"
        value={config.missionDescription}
        onChange={(event) => updateConfig({ missionDescription: event.target.value })}
        placeholder="Optional mission setup for the mission card scene."
      />

      <div className="upload-row">
        <label className="upload-tile">
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(event) => handleImageChange(event.target.files?.[0])}
          />
          <ImagePlus size={18} />
          Upload 1920x1080 image
        </label>

        {config.missionImage ? (
          <div className="image-preview">
            <img src={config.missionImage.url} alt="Mission preview" />
            <button
              type="button"
              className="icon-button"
              onClick={() => setMissionImage(null)}
              aria-label="Remove mission image"
            >
              <X size={16} />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

