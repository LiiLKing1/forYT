import { THEME_OPTIONS } from "../../utils/constants.js";

export function ThemeSelector({ value, onChange }) {
  return (
    <section className="form-section">
      <div className="section-heading">
        <h2>Theme / Location</h2>
      </div>
      <div className="option-grid">
        {THEME_OPTIONS.map((theme) => (
          <button
            key={theme.id}
            type="button"
            className={`choice-button ${value === theme.id ? "choice-button-active" : ""}`}
            onClick={() => onChange(theme.id)}
          >
            {theme.label}
          </button>
        ))}
      </div>
      <p className="fine-print">
        Themes use generic, brand-safe environments and avoid copyrighted franchise assets.
      </p>
    </section>
  );
}

