import { VIDEO_DURATION_OPTIONS } from "../../utils/constants.js";

export function DurationForm({ config, updateConfig }) {
  return (
    <section className="form-section">
      <div className="section-heading">
        <h2>Total Video Duration</h2>
      </div>
      <div className="option-grid option-grid-two">
        {VIDEO_DURATION_OPTIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            className={`choice-button ${config.durationPreset === option.id ? "choice-button-active" : ""}`}
            onClick={() => updateConfig({ durationPreset: option.id })}
          >
            {option.label}
          </button>
        ))}
      </div>
      {config.durationPreset === "custom" ? (
        <label className="inline-field">
          <span>Custom seconds</span>
          <input
            className="number-input"
            type="number"
            min="45"
            step="1"
            value={config.customDurationSeconds}
            onChange={(event) =>
              updateConfig({ customDurationSeconds: Number(event.target.value) })
            }
          />
        </label>
      ) : null}
    </section>
  );
}

