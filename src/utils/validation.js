import {
  FIXED_SCENE_DURATIONS,
  MIN_TOTAL_DURATION_SECONDS,
  SHORT_DURATION_WARNING_SECONDS,
  VIDEO_DURATION_OPTIONS,
} from "./constants.js";

export function getSelectedDurationSeconds(config) {
  if (config.durationPreset === "custom") {
    return Number(config.customDurationSeconds);
  }

  const selected = VIDEO_DURATION_OPTIONS.find((option) => option.id === config.durationPreset);
  return selected?.seconds || 0;
}

export function getFixedDurationSeconds() {
  return Object.values(FIXED_SCENE_DURATIONS).reduce((sum, seconds) => sum + seconds, 0);
}

export function validateGeneratorConfig(config) {
  const errors = [];
  const warnings = [];
  const durationSeconds = getSelectedDurationSeconds(config);
  const fixedDuration = getFixedDurationSeconds();

  if (!config.missionTitle?.trim()) {
    errors.push("Mission title cannot be empty.");
  }

  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) {
    errors.push("Duration must be a valid number of seconds.");
  } else if (durationSeconds < MIN_TOTAL_DURATION_SECONDS) {
    errors.push(`Duration must be at least ${MIN_TOTAL_DURATION_SECONDS} seconds.`);
  }

  if (durationSeconds <= fixedDuration + 10) {
    errors.push("Duration is too short after reserving intro, level, mission, tutorial, and rests.");
  }

  if (durationSeconds > 0 && durationSeconds < SHORT_DURATION_WARNING_SECONDS) {
    warnings.push("This duration is short for a long-form runner challenge. The generator will still work, but pacing will feel compressed.");
  }

  if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(config.accentColor || "")) {
    errors.push("Theme accent color must be a valid hex color, such as #38d6b4.");
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    durationSeconds,
  };
}

