import { OBSTACLE_INTENSITIES } from "../../utils/constants.js";

export function DifficultyForm({ config, updateConfig, updateNestedConfig }) {
  return (
    <section className="form-section">
      <div className="section-heading">
        <h2>Difficulty</h2>
      </div>

      <div className="segmented-control" role="group" aria-label="Difficulty split mode">
        {["auto", "custom"].map((mode) => (
          <button
            key={mode}
            type="button"
            className={config.difficultySplitMode === mode ? "active" : ""}
            onClick={() => updateConfig({ difficultySplitMode: mode })}
          >
            {mode === "auto" ? "Auto" : "Custom"}
          </button>
        ))}
      </div>

      {config.difficultySplitMode === "custom" ? (
        <div className="split-grid">
          <label className="inline-field">
            <span>Easy %</span>
            <input
              className="number-input"
              type="number"
              min="5"
              max="80"
              value={config.customSplit.easyPercent}
              onChange={(event) =>
                updateNestedConfig("customSplit", { easyPercent: Number(event.target.value) })
              }
            />
          </label>
          <label className="inline-field">
            <span>Normal %</span>
            <input
              className="number-input"
              type="number"
              min="5"
              max="80"
              value={config.customSplit.normalPercent}
              onChange={(event) =>
                updateNestedConfig("customSplit", { normalPercent: Number(event.target.value) })
              }
            />
          </label>
        </div>
      ) : null}

      <label className="field-label">Obstacle Intensity</label>
      <div className="segmented-control" role="group" aria-label="Obstacle intensity">
        {OBSTACLE_INTENSITIES.map((intensity) => (
          <button
            key={intensity.id}
            type="button"
            className={config.obstacleIntensity === intensity.id ? "active" : ""}
            onClick={() => updateConfig({ obstacleIntensity: intensity.id })}
          >
            {intensity.label}
          </button>
        ))}
      </div>
    </section>
  );
}

