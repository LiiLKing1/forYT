import { EXPORT_QUALITIES } from "../../utils/constants.js";

export function ExportOptions({ config, updateConfig }) {
  return (
    <section className="form-section">
      <div className="section-heading">
        <h2>Export</h2>
      </div>
      <label className="field-label" htmlFor="accent-color">
        Theme Accent Color
      </label>
      <div className="color-row">
        <input
          id="accent-color"
          className="color-input"
          type="color"
          value={config.accentColor}
          onChange={(event) => updateConfig({ accentColor: event.target.value })}
        />
        <input
          className="text-input"
          value={config.accentColor}
          onChange={(event) => updateConfig({ accentColor: event.target.value })}
          placeholder="#38d6b4"
        />
      </div>

      <label className="field-label">Export Quality</label>
      <div className="segmented-control" role="group" aria-label="Export quality">
        {EXPORT_QUALITIES.map((quality) => (
          <button
            key={quality.id}
            type="button"
            className={config.exportQuality === quality.id ? "active" : ""}
            onClick={() => updateConfig({ exportQuality: quality.id })}
          >
            {quality.label}
          </button>
        ))}
      </div>
    </section>
  );
}

