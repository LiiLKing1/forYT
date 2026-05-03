import { clamp } from "../utils/time.js";
import { getSceneAtTime } from "./timelineBuilder.js";

export function getSceneProgress(timeline, currentTime) {
  const scene = getSceneAtTime(timeline, currentTime);
  if (!scene) return { scene: null, progress: 0, localTime: 0 };

  const localTime = Math.max(0, currentTime - scene.startTime);
  return {
    scene,
    localTime,
    progress: clamp(localTime / scene.duration, 0, 1),
  };
}

export function getRunnerActionFromObstacle(obstacles = [], currentTime) {
  const active = obstacles.find(
    (obstacle) =>
      currentTime >= obstacle.startTime - 0.55 &&
      currentTime <= obstacle.startTime + obstacle.duration,
  );

  return active?.actionRequired || "run";
}

