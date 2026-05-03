export const THEME_OPTIONS = [
  { id: "street", label: "Street" },
  { id: "prison", label: "Prison" },
  { id: "survival-arena", label: "Survival Arena" },
  { id: "horror-room", label: "Horror Room" },
  { id: "jungle", label: "Jungle" },
  { id: "dino-world", label: "Dino World" },
  { id: "custom", label: "Custom" },
];

export const VIDEO_DURATION_OPTIONS = [
  { id: "3m", label: "3 minutes", seconds: 180 },
  { id: "5m", label: "5 minutes", seconds: 300 },
  { id: "8m", label: "8 minutes", seconds: 480 },
  { id: "10m", label: "10 minutes", seconds: 600 },
  { id: "custom", label: "Custom duration", seconds: null },
];

export const FIXED_SCENE_DURATIONS = {
  intro: 5,
  levelIntro: 5,
  mission: 7,
  tutorial: 9,
};

export const REST_DURATION_SECONDS = 5;

export const SPEEDS_METERS_PER_SECOND = {
  easy: 3.5,
  normal: 4.5,
  hard: 5.8,
};

export const DIFFICULTY_LABELS = {
  easy: "Easy",
  normal: "Normal",
  hard: "Hard",
  rest: "Rest",
};

export const OBSTACLE_INTENSITIES = [
  { id: "low", label: "Low" },
  { id: "medium", label: "Medium" },
  { id: "high", label: "High" },
];

export const ENEMY_TYPES = [
  { id: "birds", label: "Birds" },
  { id: "animals", label: "Animals" },
  { id: "dinosaurs", label: "Dinosaurs" },
  { id: "zombies", label: "Zombies" },
  { id: "vampires", label: "Vampires" },
  { id: "humans", label: "Humans" },
];

export const EXPORT_QUALITIES = [
  { id: "preview", label: "Preview" },
  { id: "hd", label: "HD" },
];

export const ASSET_CATEGORIES = [
  { id: "runner", label: "Runner" },
  { id: "obstacles", label: "Obstacles" },
  { id: "enemies", label: "Enemies" },
  { id: "props", label: "Props" },
  { id: "environments", label: "Environments" },
];

export const DEFAULT_CONFIG = {
  theme: "street",
  missionTitle: "Escape the Prison",
  missionDescription: "",
  missionImage: null,
  durationPreset: "5m",
  customDurationSeconds: 300,
  difficultySplitMode: "auto",
  customSplit: {
    easyPercent: 30,
    normalPercent: 33,
  },
  obstacleIntensity: "medium",
  enabledEnemies: {
    birds: true,
    animals: false,
    dinosaurs: false,
    zombies: false,
    vampires: false,
    humans: true,
  },
  accentColor: "#38d6b4",
  generateMusic: true,
  generateSfx: true,
  exportQuality: "preview",
};

export const MIN_TOTAL_DURATION_SECONDS = 45;
export const SHORT_DURATION_WARNING_SECONDS = 90;

