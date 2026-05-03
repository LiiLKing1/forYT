import { getThemePack } from "../../three/themes/index.js";
import { DIFFICULTY_LABELS } from "../../utils/constants.js";
import { formatMeters } from "../../utils/meters.js";
import { formatDurationLabel } from "../../utils/time.js";

function SummaryMetric({ label, value }) {
  return (
    <div className="summary-metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export function TimelineSummary({ config, timeline, obstacleSummary }) {
  const theme = getThemePack(config.theme);
  const enabledEnemies = Object.entries(config.enabledEnemies)
    .filter(([, enabled]) => enabled)
    .map(([enemy]) => enemy)
    .join(", ");

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Timeline Summary</span>
          <h2>{theme.label}</h2>
        </div>
      </div>

      {timeline ? (
        <>
          <div className="summary-grid">
            <SummaryMetric label="Total duration" value={formatDurationLabel(timeline.totalDuration)} />
            <SummaryMetric label="Fixed scenes" value={formatDurationLabel(timeline.fixedDuration)} />
            <SummaryMetric label="Gameplay" value={formatDurationLabel(timeline.gameplayDuration)} />
            <SummaryMetric label="Total distance" value={formatMeters(timeline.distances.total)} />
          </div>

          <div className="timeline-list">
            {timeline.gameplaySegments.map((segment) => (
              <div key={segment.id} className="timeline-row">
                <span>{DIFFICULTY_LABELS[segment.difficulty] || segment.label}</span>
                <strong>{formatDurationLabel(segment.duration)}</strong>
              </div>
            ))}
          </div>

          <div className="summary-grid">
            <SummaryMetric label="Easy distance" value={formatMeters(timeline.distances.easy)} />
            <SummaryMetric label="Normal distance" value={formatMeters(timeline.distances.normal)} />
            <SummaryMetric label="Hard distance" value={formatMeters(timeline.distances.hard)} />
            <SummaryMetric label="Obstacles" value={String(obstacleSummary?.total || 0)} />
          </div>
        </>
      ) : (
        <p className="panel-empty">Generate a preview to calculate timeline, distances, and obstacle counts.</p>
      )}

      <div className="summary-note">
        <span>Enabled enemies</span>
        <strong>{enabledEnemies || "None"}</strong>
      </div>
      <div className="summary-note">
        <span>Audio mood</span>
        <strong>{theme.audioMood}</strong>
      </div>
    </section>
  );
}

