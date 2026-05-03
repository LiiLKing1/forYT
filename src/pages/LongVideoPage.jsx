import { RotateCcw, Sparkles } from "lucide-react";
import { useState } from "react";
import { useVideoStore } from "../app/store/useVideoStore.js";
import { AssetLibraryPanel } from "../components/assets/AssetLibraryPanel.jsx";
import { AudioOptions } from "../components/forms/AudioOptions.jsx";
import { DifficultyForm } from "../components/forms/DifficultyForm.jsx";
import { DurationForm } from "../components/forms/DurationForm.jsx";
import { EnemyToggles } from "../components/forms/EnemyToggles.jsx";
import { ExportOptions } from "../components/forms/ExportOptions.jsx";
import { MissionForm } from "../components/forms/MissionForm.jsx";
import { ThemeSelector } from "../components/forms/ThemeSelector.jsx";
import { ExportPanel } from "../components/preview/ExportPanel.jsx";
import { GenerationStatus } from "../components/preview/GenerationStatus.jsx";
import { TimelineSummary } from "../components/preview/TimelineSummary.jsx";
import { VideoPreviewPanel } from "../components/preview/VideoPreviewPanel.jsx";
import { buildTimeline } from "../engine/timelineBuilder.js";
import { generateObstacles, summarizeObstacles } from "../engine/obstacleGenerator.js";
import { validateGeneratorConfig } from "../utils/validation.js";

export function LongVideoPage() {
  const {
    config,
    updateConfig,
    updateNestedConfig,
    toggleEnemy,
    setMissionImage,
    timeline,
    obstacles,
    obstacleSummary,
    previewGenerated,
    generationStatus,
    setGeneratedPreview,
    setGenerationStatus,
    resetConfig,
    assets,
    addUserAsset,
    setAssetActive,
    removeAsset,
  } = useVideoStore();

  const [currentTime, setCurrentTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [canvas, setCanvas] = useState(null);

  function handleGeneratePreview() {
    const validation = validateGeneratorConfig(config);
    if (!validation.valid) {
      setPlaying(false);
      setGenerationStatus({
        type: "error",
        message: "Fix validation errors before generating.",
        errors: validation.errors,
        warnings: validation.warnings,
      });
      return;
    }

    try {
      const nextTimeline = buildTimeline(config);
      const nextObstacles = generateObstacles({
        timeline: nextTimeline,
        intensity: config.obstacleIntensity,
        enabledEnemies: config.enabledEnemies,
      });
      setCurrentTime(0);
      setPlaying(false);
      setGeneratedPreview({
        timeline: nextTimeline,
        obstacles: nextObstacles,
        obstacleSummary: summarizeObstacles(nextObstacles),
        warnings: validation.warnings,
      });
    } catch (error) {
      setGenerationStatus({
        type: "error",
        message: "Preview generation failed.",
        errors: [error.message],
        warnings: validation.warnings,
      });
    }
  }

  function handleReset() {
    setCurrentTime(0);
    setPlaying(false);
    resetConfig();
  }

  async function prepareExport() {
    setCurrentTime(0);
    setPlaying(true);
    await new Promise((resolve) => window.setTimeout(resolve, 300));
  }

  function completeExport() {
    setPlaying(false);
  }

  return (
    <section className="long-page">
      <div className="long-header">
        <div>
          <span className="eyebrow">Long Video Workflow</span>
          <h1>Runner video generator</h1>
        </div>
        <div className="header-actions">
          <button type="button" className="primary-button" onClick={handleGeneratePreview}>
            <Sparkles size={17} />
            Generate Preview
          </button>
          <button type="button" className="secondary-button" onClick={handleReset}>
            <RotateCcw size={16} />
            Reset
          </button>
        </div>
      </div>

      <div className="generator-layout">
        <aside className="config-column panel">
          <ThemeSelector
            value={config.theme}
            onChange={(theme) => updateConfig({ theme })}
          />
          <MissionForm
            config={config}
            updateConfig={updateConfig}
            setMissionImage={setMissionImage}
            setStatus={setGenerationStatus}
          />
          <DurationForm config={config} updateConfig={updateConfig} />
          <DifficultyForm
            config={config}
            updateConfig={updateConfig}
            updateNestedConfig={updateNestedConfig}
          />
          <EnemyToggles enabledEnemies={config.enabledEnemies} onToggle={toggleEnemy} />
          <AudioOptions config={config} updateConfig={updateConfig} />
          <ExportOptions config={config} updateConfig={updateConfig} />
        </aside>

        <div className="work-column">
          <VideoPreviewPanel
            config={config}
            timeline={timeline}
            obstacles={obstacles}
            previewGenerated={previewGenerated}
            currentTime={currentTime}
            setCurrentTime={setCurrentTime}
            playing={playing}
            setPlaying={setPlaying}
            onCanvasReady={setCanvas}
            setStatus={setGenerationStatus}
          />

          <div className="side-panels-grid">
            <TimelineSummary
              config={config}
              timeline={timeline}
              obstacleSummary={obstacleSummary}
            />
            <ExportPanel
              config={config}
              timeline={timeline}
              previewGenerated={previewGenerated}
              canvas={canvas}
              onPrepareExport={prepareExport}
              onExportComplete={completeExport}
              setStatus={setGenerationStatus}
            />
          </div>

          <AssetLibraryPanel
            assets={assets}
            accentColor={config.accentColor}
            onAddAsset={addUserAsset}
            onToggleActive={setAssetActive}
            onRemoveAsset={removeAsset}
            setStatus={setGenerationStatus}
          />
          <GenerationStatus status={generationStatus} />
        </div>
      </div>
    </section>
  );
}

