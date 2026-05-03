import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef } from "react";
import { startAudioMix } from "../../engine/audio/audioMixer.js";
import { getSceneAtTime } from "../../engine/timelineBuilder.js";
import { RunnerScene } from "../../three/RunnerScene.jsx";
import { formatSeconds } from "../../utils/time.js";
import { ProgressHUD } from "./ProgressHUD.jsx";

export function VideoPreviewPanel({
  config,
  timeline,
  obstacles,
  previewGenerated,
  currentTime,
  setCurrentTime,
  playing,
  setPlaying,
  onCanvasReady,
  setStatus,
}) {
  const frameRef = useRef(null);
  const lastTickRef = useRef(null);
  const audioRef = useRef(null);
  const playedSfxRef = useRef(new Set());

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      audioRef.current?.stop();
    };
  }, []);

  useEffect(() => {
    if (!playing || !timeline) {
      lastTickRef.current = null;
      return undefined;
    }

    const tick = (timestamp) => {
      if (!lastTickRef.current) lastTickRef.current = timestamp;
      const delta = (timestamp - lastTickRef.current) / 1000;
      lastTickRef.current = timestamp;

      setCurrentTime((previous) => {
        const next = Math.min(timeline.totalDuration, previous + delta);
        if (next >= timeline.totalDuration) {
          setPlaying(false);
          audioRef.current?.stop();
          audioRef.current = null;
        }
        return next;
      });

      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [playing, setCurrentTime, setPlaying, timeline]);

  useEffect(() => {
    if (!playing || !config.generateSfx || !audioRef.current) return;
    const activeObstacle = obstacles.find(
      (obstacle) =>
        currentTime >= obstacle.startTime - 0.1 &&
        currentTime <= obstacle.startTime + 0.1 &&
        !playedSfxRef.current.has(obstacle.id),
    );
    if (activeObstacle) {
      playedSfxRef.current.add(activeObstacle.id);
      audioRef.current.playSfx(activeObstacle.actionRequired === "jump" ? "jump" : "warning");
    }
  }, [config.generateSfx, currentTime, obstacles, playing]);

  async function togglePlayback() {
    if (!timeline) return;

    if (playing) {
      setPlaying(false);
      audioRef.current?.stop();
      audioRef.current = null;
      return;
    }

    try {
      if (config.generateMusic || config.generateSfx) {
        audioRef.current = await startAudioMix({ config, themeId: config.theme });
      }
      if (currentTime >= timeline.totalDuration) {
        setCurrentTime(0);
        playedSfxRef.current = new Set();
      }
      setPlaying(true);
    } catch (error) {
      setStatus({
        type: "warning",
        message: "Preview will play without audio.",
        errors: [],
        warnings: [error.message],
      });
      setPlaying(true);
    }
  }

  function replay() {
    audioRef.current?.stop();
    audioRef.current = null;
    playedSfxRef.current = new Set();
    setCurrentTime(0);
    setPlaying(false);
  }

  const scene = timeline ? getSceneAtTime(timeline, currentTime) : null;

  return (
    <section className="panel preview-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Live Preview</span>
          <h2>{scene?.label || "Intro Preview"}</h2>
        </div>
        <span className="time-pill">
          {formatSeconds(currentTime)} / {timeline ? formatSeconds(timeline.totalDuration) : "0:00"}
        </span>
      </div>

      <div className="preview-frame">
        <RunnerScene
          config={config}
          timeline={timeline}
          obstacles={obstacles}
          currentTime={currentTime}
          onCanvasReady={onCanvasReady}
        />
        <ProgressHUD timeline={timeline} currentTime={currentTime} />
      </div>

      <div className="preview-controls">
        <button
          type="button"
          className="primary-button"
          onClick={togglePlayback}
          disabled={!previewGenerated}
        >
          {playing ? <Pause size={17} /> : <Play size={17} />}
          {playing ? "Pause" : "Play"}
        </button>
        <button type="button" className="secondary-button" onClick={replay} disabled={!timeline}>
          <RotateCcw size={16} />
          Replay
        </button>
        <input
          className="timeline-scrubber"
          type="range"
          min="0"
          max={timeline?.totalDuration || 0}
          step="0.1"
          value={currentTime}
          onChange={(event) => {
            setPlaying(false);
            audioRef.current?.stop();
            audioRef.current = null;
            setCurrentTime(Number(event.target.value));
          }}
          disabled={!timeline}
        />
      </div>
    </section>
  );
}

