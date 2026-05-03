import { SPEEDS_METERS_PER_SECOND } from "../utils/constants.js";
import { roundTo } from "../utils/time.js";

export function calculateDistanceForSegment(segment) {
  if (segment.type !== "gameplay") return 0;
  const speed = SPEEDS_METERS_PER_SECOND[segment.difficulty] || 0;
  return roundTo(segment.duration * speed, 2);
}

export function calculateTimelineDistances(segments) {
  const byDifficulty = {
    easy: 0,
    normal: 0,
    hard: 0,
  };

  segments.forEach((segment) => {
    if (segment.type !== "gameplay") return;
    byDifficulty[segment.difficulty] = roundTo(
      (byDifficulty[segment.difficulty] || 0) + calculateDistanceForSegment(segment),
      2,
    );
  });

  return {
    easy: byDifficulty.easy,
    normal: byDifficulty.normal,
    hard: byDifficulty.hard,
    total: roundTo(byDifficulty.easy + byDifficulty.normal + byDifficulty.hard, 2),
  };
}

export function getGameplayProgress(timeline, currentTime) {
  if (!timeline?.gameplaySegments?.length) {
    return { progress: 0, remainingDistance: 0, traveledDistance: 0 };
  }

  let traveledDistance = 0;

  timeline.gameplaySegments.forEach((segment) => {
    if (segment.type !== "gameplay") return;
    const speed = SPEEDS_METERS_PER_SECOND[segment.difficulty] || 0;

    if (currentTime >= segment.endTime) {
      traveledDistance += segment.duration * speed;
      return;
    }

    if (currentTime > segment.startTime) {
      traveledDistance += Math.max(0, currentTime - segment.startTime) * speed;
    }
  });

  const total = timeline.distances?.total || 0;
  const clampedTraveled = Math.min(total, Math.max(0, traveledDistance));

  return {
    progress: total === 0 ? 0 : clampedTraveled / total,
    remainingDistance: roundTo(Math.max(0, total - clampedTraveled), 1),
    traveledDistance: roundTo(clampedTraveled, 1),
  };
}

