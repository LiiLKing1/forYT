import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useMemo } from "react";
import { getSceneProgress } from "../engine/animationController.js";
import { getThemePack } from "./themes/index.js";
import { GameplayScene } from "./scenes/GameplayScene.jsx";
import { IntroScene } from "./scenes/IntroScene.jsx";
import { LevelScene } from "./scenes/LevelScene.jsx";
import { MissionScene } from "./scenes/MissionScene.jsx";
import { TutorialScene } from "./scenes/TutorialScene.jsx";

function SceneSwitch({ config, timeline, obstacles, currentTime }) {
  const theme = useMemo(() => getThemePack(config.theme), [config.theme]);
  const { scene, progress } = getSceneProgress(timeline, currentTime);

  if (!timeline || !scene) {
    return (
      <group>
        <IntroScene theme={theme} accentColor={config.accentColor} />
      </group>
    );
  }

  if (scene.type === "intro") {
    return <IntroScene theme={theme} accentColor={config.accentColor} />;
  }

  if (scene.type === "level") {
    return <LevelScene theme={theme} accentColor={config.accentColor} progress={progress} />;
  }

  if (scene.type === "mission") {
    return <MissionScene config={config} accentColor={config.accentColor} />;
  }

  if (scene.type === "tutorial") {
    return <TutorialScene theme={theme} accentColor={config.accentColor} progress={progress} />;
  }

  return (
    <GameplayScene
      theme={theme}
      config={config}
      timeline={timeline}
      obstacles={obstacles}
      currentTime={currentTime}
      segment={scene}
    />
  );
}

export function RunnerScene({
  config,
  timeline,
  obstacles,
  currentTime,
  onCanvasReady,
}) {
  const theme = getThemePack(config.theme);

  return (
    <Canvas
      shadows
      dpr={config.exportQuality === "hd" ? [1, 2] : [1, 1.4]}
      gl={{ antialias: true, preserveDrawingBuffer: true }}
      onCreated={({ gl }) => {
        onCanvasReady?.(gl.domElement);
      }}
    >
      <color attach="background" args={[theme.background[0]]} />
      <fog attach="fog" args={[theme.background[1], 10, 26]} />
      <PerspectiveCamera makeDefault position={[0, 3.1, 6.8]} fov={42} />
      <ambientLight intensity={theme.lighting.ambient} />
      <directionalLight
        castShadow
        color={theme.lighting.key}
        intensity={1.25}
        position={[3.8, 5.4, 5.2]}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight color={theme.lighting.rim} intensity={2.1} position={[-3.5, 2.8, 2.4]} />
      <Suspense fallback={null}>
        <SceneSwitch
          config={config}
          timeline={timeline}
          obstacles={obstacles}
          currentTime={currentTime}
        />
      </Suspense>
      <OrbitControls enablePan={false} enableZoom={false} enableRotate={false} />
    </Canvas>
  );
}

