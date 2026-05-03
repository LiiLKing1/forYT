import { FIXED_SCENE_DURATIONS } from "../utils/constants.js";
import { getSelectedDurationSeconds } from "../utils/validation.js";
import { roundTo } from "../utils/time.js";
import { allocateDifficultySegments } from "./difficultyAllocator.js";
import { calculateTimelineDistances } from "./distanceCalculator.js";

function withTiming(scene, startTime) {
  const endTime = roundTo(startTime + scene.duration, 2);
  return {
    ...scene,
    startTime: roundTo(startTime, 2),
    endTime,
  };
}

export function buildTimeline(config) {
  const totalDurationSeconds = getSelectedDurationSeconds(config);
  const allocation = allocateDifficultySegments({
    totalDurationSeconds,
    mode: config.difficultySplitMode,
    customSplit: config.customSplit,
  });

  let cursor = 0;
  const fixedScenes = [
    {
      id: "intro",
      type: "intro",
      label: "Intro",
      duration: FIXED_SCENE_DURATIONS.intro,
    },
    {
      id: "level-intro",
      type: "level",
      label: "Level Intro",
      duration: FIXED_SCENE_DURATIONS.levelIntro,
    },
    {
      id: "mission",
      type: "mission",
      label: "Mission Card",
      duration: FIXED_SCENE_DURATIONS.mission,
    },
    {
      id: "tutorial",
      type: "tutorial",
      label: "Tutorial",
      duration: FIXED_SCENE_DURATIONS.tutorial,
    },
  ].map((scene) => {
    const timed = withTiming(scene, cursor);
    cursor = timed.endTime;
    return timed;
  });

  const gameplaySegments = allocation.segments.map((segment) => {
    const timed = withTiming(
      {
        ...segment,
        sceneType: segment.type === "rest" ? "rest" : "gameplay",
      },
      cursor,
    );
    cursor = timed.endTime;
    return timed;
  });

  const correction = roundTo(totalDurationSeconds - cursor, 2);
  if (Math.abs(correction) > 0 && gameplaySegments.length) {
    const last = gameplaySegments[gameplaySegments.length - 1];
    last.duration = roundTo(last.duration + correction, 2);
    last.endTime = roundTo(last.endTime + correction, 2);
    cursor = roundTo(cursor + correction, 2);
  }

  const distances = calculateTimelineDistances(gameplaySegments);

  return {
    id: `timeline-${Date.now()}`,
    totalDuration: roundTo(totalDurationSeconds, 2),
    fixedDuration: allocation.fixedDuration,
    gameplayDuration: allocation.gameplayDuration,
    scenes: [...fixedScenes, ...gameplaySegments],
    fixedScenes,
    gameplaySegments,
    distances,
    createdAt: new Date().toISOString(),
  };
}

export function getSceneAtTime(timeline, timeSeconds) {
  if (!timeline?.scenes?.length) return null;
  return (
    timeline.scenes.find(
      (scene) => timeSeconds >= scene.startTime && timeSeconds < scene.endTime,
    ) || timeline.scenes[timeline.scenes.length - 1]
  );
}

