export const OBSTACLE_CATALOG = [
  {
    type: "wood-log",
    label: "Wood Log",
    actionRequired: "jump",
    assetCategory: "log",
  },
  {
    type: "spike",
    label: "Spike",
    actionRequired: "jump",
    assetCategory: "spike",
  },
  {
    type: "low-wall",
    label: "Low Wall",
    actionRequired: "jump",
    assetCategory: "wall",
  },
  {
    type: "hanging-bar",
    label: "Hanging Bar",
    actionRequired: "duck",
    assetCategory: "bar",
  },
  {
    type: "overhead-pipe",
    label: "Overhead Pipe",
    actionRequired: "duck",
    assetCategory: "pipe",
  },
  {
    type: "flying-object",
    label: "Flying Object",
    actionRequired: "duck",
    assetCategory: "flying",
  },
  {
    type: "center-wall",
    label: "Center Wall",
    actionRequired: "move-left-right",
    assetCategory: "blocker",
  },
  {
    type: "lane-blocker",
    label: "Lane Blocker",
    actionRequired: "move-left-right",
    assetCategory: "blocker",
  },
  {
    type: "moving-hazard",
    label: "Moving Hazard",
    actionRequired: "move-left-right",
    assetCategory: "hazard",
  },
];

export const DIFFICULTY_PATTERN_SETTINGS = {
  easy: {
    baseSpacing: 5.8,
    speed: 3.5,
    comboChance: 0,
    enemyChance: 0.08,
  },
  normal: {
    baseSpacing: 4.2,
    speed: 4.5,
    comboChance: 0.16,
    enemyChance: 0.18,
  },
  hard: {
    baseSpacing: 3.1,
    speed: 5.8,
    comboChance: 0.32,
    enemyChance: 0.32,
  },
};

const INTENSITY_MODIFIERS = {
  low: 1.28,
  medium: 1,
  high: 0.78,
};

export function getPatternSettings(difficulty, intensity) {
  const settings = DIFFICULTY_PATTERN_SETTINGS[difficulty] || DIFFICULTY_PATTERN_SETTINGS.easy;
  const modifier = INTENSITY_MODIFIERS[intensity] || 1;
  return {
    ...settings,
    spacing: settings.baseSpacing * modifier,
  };
}

export function pickObstacleForDifficulty(difficulty, random) {
  const simplePool = OBSTACLE_CATALOG.filter((item) =>
    ["jump", "duck", "move-left-right"].includes(item.actionRequired),
  );

  if (difficulty === "easy") {
    return simplePool[Math.floor(random() * 5) % 5];
  }

  if (difficulty === "normal") {
    return simplePool[Math.floor(random() * 7) % 7];
  }

  return simplePool[Math.floor(random() * simplePool.length) % simplePool.length];
}

export function buildComboPattern(baseObstacle, random) {
  const compatible = OBSTACLE_CATALOG.filter(
    (item) => item.actionRequired !== baseObstacle.actionRequired,
  );
  const second = compatible[Math.floor(random() * compatible.length) % compatible.length];
  return [baseObstacle, second];
}

