import { ENEMY_TYPES } from "../../utils/constants.js";

export function EnemyToggles({ enabledEnemies, onToggle }) {
  return (
    <section className="form-section">
      <div className="section-heading">
        <h2>Enemy Types</h2>
      </div>
      <div className="toggle-grid">
        {ENEMY_TYPES.map((enemy) => (
          <label key={enemy.id} className="toggle-row">
            <input
              type="checkbox"
              checked={Boolean(enabledEnemies[enemy.id])}
              onChange={() => onToggle(enemy.id)}
            />
            <span>{enemy.label}</span>
          </label>
        ))}
      </div>
    </section>
  );
}

