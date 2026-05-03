import { FIXED_SCENE_DURATIONS, REST_DURATION_SECONDS } from "../utils/constants.js";
import { roundTo } from "../utils/time.js";

function sumFixedDurations() {
  return Object.values(FIXED_SCENE_DURATIONS).reduce((sum, seconds) => sum + seconds, 0);
}

function normalizePercent(value, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(80, Math.max(5, number));
}

export function allocateDifficultySegments({
  totalDurationSeconds,
  mode = "auto",
  customSplit = {},
}) {
  const fixedDuration = sumFixedDurations();
  const gameplayDuration = roundTo(totalDurationSeconds - fixedDuration, 2);
  const restTotal = REST_DURATION_SECONDS * 2;

  if (gameplayDuration <= restTotal + 1) {
    throw new Error("Gameplay duration is too short for Easy, Rest, Normal, Rest, and Hard sections.");
  }

  const easyPercent =
    mode === "custom" ? normalizePercent(customSplit.easyPercent, 30) / 100 : 0.3;
  const normalPercent =
    mode === "custom" ? normalizePercent(customSplit.normalPercent, 33) / 100 : 0.33;

  let easyDuration = roundTo(gameplayDuration * easyPercent, 2);
  let normalDuration = roundTo(gameplayDuration * normalPercent, 2);
  let hardDuration = roundTo(
    gameplayDuration - easyDuration - normalDuration - restTotal,
    2,
  );

  if (hardDuration < 3) {
    const available = gameplayDuration - restTotal;
    easyDuration = roundTo(available * 0.32, 2);
    normalDuration = roundTo(available * 0.34, 2);
    hardDuration = roundTo(available - easyDuration - normalDuration, 2);
  }

  const segments = [
    { id: "easy", label: "Easy", type: "gameplay", difficulty: "easy", duration: easyDuration },
    { id: "rest-1", label: "Rest", type: "rest", difficulty: "rest", duration: REST_DURATION_SECONDS },
    {
      id: "normal",
      label: "Normal",
      type: "gameplay",
      difficulty: "normal",
      duration: normalDuration,
    },
    { id: "rest-2", label: "Rest", type: "rest", difficulty: "rest", duration: REST_DURATION_SECONDS },
    { id: "hard", label: "Hard", type: "gameplay", difficulty: "hard", duration: hardDuration },
  ];

  const segmentTotal = roundTo(
    segments.reduce((sum, segment) => sum + segment.duration, 0),
    2,
  );
  const correction = roundTo(gameplayDuration - segmentTotal, 2);
  segments[segments.length - 1].duration = roundTo(
    segments[segments.length - 1].duration + correction,
    2,
  );

  return {
    fixedDuration,
    gameplayDuration,
    segments,
  };
}

