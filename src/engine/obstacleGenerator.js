import {
  buildComboPattern,
  getPatternSettings,
  pickObstacleForDifficulty,
} from "./patternGenerator.js";

function createSeededRandom(seed = 42) {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;

  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function enabledEnemyList(enabledEnemies = {}) {
  return Object.entries(enabledEnemies)
    .filter(([, enabled]) => Boolean(enabled))
    .map(([id]) => id);
}

export function generateObstacles({
  timeline,
  intensity = "medium",
  enabledEnemies = {},
  seed = 28411,
}) {
  if (!timeline?.gameplaySegments?.length) return [];

  const random = createSeededRandom(seed + Math.round(timeline.totalDuration));
  const enemies = enabledEnemyList(enabledEnemies);
  const obstacles = [];

  timeline.gameplaySegments
    .filter((segment) => segment.type === "gameplay")
    .forEach((segment) => {
      const settings = getPatternSettings(segment.difficulty, intensity);
      let localTime = 2;

      while (localTime < segment.duration - 1) {
        const baseObstacle = pickObstacleForDifficulty(segment.difficulty, random);
        const combo =
          random() < settings.comboChance
            ? buildComboPattern(baseObstacle, random)
            : [baseObstacle];

        combo.forEach((item, comboIndex) => {
          const lanePool = [-1, 0, 1];
          const lane = item.actionRequired === "move-left-right"
            ? lanePool[Math.floor(random() * lanePool.length) % lanePool.length]
            : lanePool[Math.floor(random() * lanePool.length) % lanePool.length];

          obstacles.push({
            id: `${segment.id}-${Math.round(localTime * 100)}-${comboIndex}-${item.type}`,
            type: item.type,
            label: item.label,
            actionRequired: item.actionRequired,
            lane,
            startTime: Number((segment.startTime + localTime + comboIndex * 0.8).toFixed(2)),
            duration: Number((1.2 + random() * 0.8).toFixed(2)),
            speed: settings.speed,
            difficulty: segment.difficulty,
            assetCategory: item.assetCategory,
          });
        });

        if (enemies.length && random() < settings.enemyChance) {
          const enemyType = enemies[Math.floor(random() * enemies.length) % enemies.length];
          obstacles.push({
            id: `${segment.id}-${Math.round(localTime * 100)}-enemy-${enemyType}`,
            type: enemyType,
            label: enemyType,
            actionRequired: enemyType === "birds" ? "duck" : "move-left-right",
            lane: [-1, 0, 1][Math.floor(random() * 3) % 3],
            startTime: Number((segment.startTime + localTime + 1.2).toFixed(2)),
            duration: Number((1.5 + random()).toFixed(2)),
            speed: Number((settings.speed + 0.7).toFixed(2)),
            difficulty: segment.difficulty,
            assetCategory: "enemy",
            isEnemy: true,
          });
        }

        localTime += settings.spacing + random() * settings.spacing * 0.45;
      }
    });

  return obstacles.sort((a, b) => a.startTime - b.startTime);
}

export function summarizeObstacles(obstacles = []) {
  const summary = obstacles.reduce(
    (acc, obstacle) => {
      const key = obstacle.isEnemy ? "enemies" : obstacle.actionRequired;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    },
    { jump: 0, duck: 0, "move-left-right": 0, enemies: 0 },
  );

  return {
    ...summary,
    total: obstacles.length,
  };
}

