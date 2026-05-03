import { create } from "zustand";
import { starterAssetManifest } from "../../assets/starterAssetManifest.js";
import { DEFAULT_CONFIG } from "../../utils/constants.js";
import {
  loadUserAssets,
  removeUserAsset,
  saveUserAssets,
  upsertUserAsset,
} from "../../engine/assets/localAssetStore.js";

function getInitialAssets() {
  const userAssets = loadUserAssets();
  const starterAssets = starterAssetManifest.map((asset) => ({
    ...asset,
    isStarter: true,
  }));
  return [...starterAssets, ...userAssets];
}

export const useVideoStore = create((set, get) => ({
  config: { ...DEFAULT_CONFIG },
  timeline: null,
  obstacles: [],
  obstacleSummary: null,
  previewGenerated: false,
  generationStatus: {
    type: "idle",
    message: "Ready to generate a long runner video preview.",
    errors: [],
    warnings: [],
  },
  assets: getInitialAssets(),

  updateConfig(patch) {
    set((state) => ({
      config: {
        ...state.config,
        ...patch,
      },
      previewGenerated: false,
    }));
  },

  updateNestedConfig(key, patch) {
    set((state) => ({
      config: {
        ...state.config,
        [key]: {
          ...state.config[key],
          ...patch,
        },
      },
      previewGenerated: false,
    }));
  },

  toggleEnemy(enemyId) {
    set((state) => ({
      config: {
        ...state.config,
        enabledEnemies: {
          ...state.config.enabledEnemies,
          [enemyId]: !state.config.enabledEnemies[enemyId],
        },
      },
      previewGenerated: false,
    }));
  },

  setMissionImage(image) {
    set((state) => ({
      config: {
        ...state.config,
        missionImage: image,
      },
      previewGenerated: false,
    }));
  },

  setGeneratedPreview({ timeline, obstacles, obstacleSummary, warnings = [] }) {
    set({
      timeline,
      obstacles,
      obstacleSummary,
      previewGenerated: true,
      generationStatus: {
        type: "success",
        message: "Preview generated from the current configuration.",
        errors: [],
        warnings,
      },
    });
  },

  setGenerationStatus(status) {
    set((state) => ({
      generationStatus: {
        ...state.generationStatus,
        ...status,
      },
    }));
  },

  resetConfig() {
    set({
      config: { ...DEFAULT_CONFIG },
      timeline: null,
      obstacles: [],
      obstacleSummary: null,
      previewGenerated: false,
      generationStatus: {
        type: "idle",
        message: "Configuration reset. Generate a new preview when ready.",
        errors: [],
        warnings: [],
      },
    });
  },

  addUserAsset(asset) {
    const nextUserAssets = upsertUserAsset(asset);
    set({
      assets: [
        ...starterAssetManifest.map((starterAsset) => ({ ...starterAsset, isStarter: true })),
        ...nextUserAssets,
      ],
    });
  },

  removeAsset(id) {
    const asset = get().assets.find((item) => item.id === id);
    if (asset?.isStarter) return;
    const nextUserAssets = removeUserAsset(id);
    set({
      assets: [
        ...starterAssetManifest.map((starterAsset) => ({ ...starterAsset, isStarter: true })),
        ...nextUserAssets,
      ],
    });
  },

  setAssetActive(id, active) {
    set((state) => {
      const nextAssets = state.assets.map((asset) =>
        asset.id === id ? { ...asset, active } : asset,
      );
      const userAssets = nextAssets.filter((asset) => !asset.isStarter);
      saveUserAssets(userAssets);
      return { assets: nextAssets };
    });
  },
}));

