export function Obstacle({ obstacle, currentTime, accentColor = "#38d6b4" }) {
  const age = currentTime - obstacle.startTime;
  const z = -16 + age * obstacle.speed * 2.15;

  if (age < -0.8 || z > 5.6) return null;

  const x = obstacle.lane * 1.55;
  const warning = age < 0;
  const materialColor = warning ? "#f2c94c" : accentColor;

  if (obstacle.type === "spike") {
    return (
      <mesh castShadow position={[x, 0.38, z]} rotation={[0, Math.PI * 0.25, 0]}>
        <coneGeometry args={[0.42, 0.75, 4]} />
        <meshStandardMaterial color={materialColor} roughness={0.48} />
      </mesh>
    );
  }

  if (["wood-log", "overhead-pipe", "hanging-bar"].includes(obstacle.type)) {
    const y = obstacle.actionRequired === "duck" ? 1.65 : 0.45;
    return (
      <mesh castShadow position={[x, y, z]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.16, 0.16, 1.35, 18]} />
        <meshStandardMaterial color={obstacle.actionRequired === "duck" ? "#b9c5d0" : "#8e6848"} roughness={0.62} />
      </mesh>
    );
  }

  if (obstacle.type === "flying-object") {
    return (
      <group position={[x, 1.55, z]}>
        <mesh castShadow>
          <octahedronGeometry args={[0.35, 0]} />
          <meshStandardMaterial color="#b7c8d8" roughness={0.4} />
        </mesh>
      </group>
    );
  }

  return (
    <mesh castShadow position={[x, 0.62, z]}>
      <boxGeometry args={[obstacle.type === "center-wall" ? 1.25 : 0.72, 1.18, 0.48]} />
      <meshStandardMaterial color={materialColor} roughness={0.5} />
    </mesh>
  );
}

