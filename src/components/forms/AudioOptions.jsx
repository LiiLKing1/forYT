import { Music2, Volume2 } from "lucide-react";

export function AudioOptions({ config, updateConfig }) {
  return (
    <section className="form-section">
      <div className="section-heading">
        <h2>Audio</h2>
      </div>
      <label className="toggle-row toggle-row-wide">
        <input
          type="checkbox"
          checked={config.generateMusic}
          onChange={(event) => updateConfig({ generateMusic: event.target.checked })}
        />
        <Music2 size={16} />
        <span>Generate Music</span>
      </label>
      <label className="toggle-row toggle-row-wide">
        <input
          type="checkbox"
          checked={config.generateSfx}
          onChange={(event) => updateConfig({ generateSfx: event.target.checked })}
        />
        <Volume2 size={16} />
        <span>Generate Sound Effects</span>
      </label>
    </section>
  );
}

