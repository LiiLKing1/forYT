import { getGameplayProgress } from "../../engine/distanceCalculator.js";
import { formatMeters } from "../../utils/meters.js";
import { formatSeconds } from "../../utils/time.js";

export function ProgressHUD({ timeline, currentTime }) {
  const progress = getGameplayProgress(timeline, currentTime);
  const timeProgress = timeline?.totalDuration
    ? Math.min(1, Math.max(0, currentTime / timeline.totalDuration))
    : 0;

  return (
    <div className="preview-hud">
      <div className="hud-progress">
        <span style={{ width: `${timeProgress * 100}%` }} />
      </div>
      <div className="hud-meta">
        <span>{timeline ? formatSeconds(currentTime) : "0:00"}</span>
        <span>{timeline ? `${formatMeters(progress.remainingDistance)} left` : "0m left"}</span>
      </div>
    </div>
  );
}

