import { Text } from "@react-three/drei";
import { getGameplayProgress } from "../../engine/distanceCalculator.js";
import { getRunnerActionFromObstacle } from "../../engine/animationController.js";
import { formatMeters } from "../../utils/meters.js";
import { Environment } from "../objects/Environment.jsx";
import { Enemy } from "../objects/Enemy.jsx";
import { Obstacle } from "../objects/Obstacle.jsx";
import { Runner } from "../objects/Runner.jsx";

function CanvasProgressHud({ timeline, currentTime, accentColor }) {
  const progress = getGameplayProgress(timeline, currentTime);
  const width = 3.8;

  return (
    <group position={[0, 3.28, -2.2]}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[width, 0.08, 0.04]} />
        <meshBasicMaterial color="#2a3441" />
      </mesh>
      <mesh position={[-width / 2 + (width * progress.progress) / 2, 0, 0.03]}>
        <boxGeometry args={[Math.max(0.02, width * progress.progress), 0.08, 0.05]} />
        <meshBasicMaterial color={accentColor} />
      </mesh>
      <Text position={[0, -0.26, 0]} fontSize={0.13} color="#f8fbff" anchorX="center">
        {formatMeters(progress.remainingDistance)} left
      </Text>
    </group>
  );
}

export function GameplayScene({
  theme,
  config,
  timeline,
  obstacles = [],
  currentTime,
  segment,
}) {
  const activeObstacles = obstacles.filter(
    (obstacle) => currentTime >= obstacle.startTime - 1 && currentTime <= obstacle.startTime + 4,
  );
  const action = getRunnerActionFromObstacle(activeObstacles, currentTime);
  const isRest = segment?.type === "rest";

  return (
    <group>
      <Environment theme={theme} />
      <CanvasProgressHud timeline={timeline} currentTime={currentTime} accentColor={config.accentColor} />
      <Runner action={isRest ? "run" : action} accentColor={config.accentColor} />
      {isRest ? (
        <Text position={[0, 1.9, -2.1]} fontSize={0.42} color="#f8fbff" anchorX="center">
          REST
        </Text>
      ) : (
        <>
          <Text position={[0, 2.62, -2.1]} fontSize={0.2} color="#dce6ee" anchorX="center">
            {segment?.label?.toUpperCase() || "GAMEPLAY"}
          </Text>
          {activeObstacles.map((obstacle) =>
            obstacle.isEnemy ? (
              <Enemy
                key={obstacle.id}
                obstacle={obstacle}
                currentTime={currentTime}
                accentColor={config.accentColor}
              />
            ) : (
              <Obstacle
                key={obstacle.id}
                obstacle={obstacle}
                currentTime={currentTime}
                accentColor={config.accentColor}
              />
            ),
          )}
        </>
      )}
    </group>
  );
}

