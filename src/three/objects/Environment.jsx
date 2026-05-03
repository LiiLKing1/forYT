export function Environment({ theme }) {
  const lanePositions = [-1.55, 0, 1.55];

  return (
    <group>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -4]}>
        <planeGeometry args={[7.2, 28]} />
        <meshStandardMaterial color={theme.floor.color} roughness={0.82} />
      </mesh>

      {lanePositions.map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.005, -4]}>
          <planeGeometry args={[0.04, 26]} />
          <meshBasicMaterial color={theme.floor.lineColor} transparent opacity={0.5} />
        </mesh>
      ))}

      {[-3.25, 3.25].map((x) => (
        <mesh key={x} position={[x, 0.45, -5]}>
          <boxGeometry args={[0.08, 0.9, 24]} />
          <meshStandardMaterial color={theme.floor.laneColor} roughness={0.72} />
        </mesh>
      ))}

      {Array.from({ length: 8 }).map((_, index) => {
        const side = index % 2 === 0 ? -1 : 1;
        const z = -15 + index * 3.1;
        return (
          <mesh key={index} castShadow position={[side * 3.7, 0.45, z]}>
            <boxGeometry args={[0.35, 0.9, 0.35]} />
            <meshStandardMaterial color={theme.lighting.rim} roughness={0.5} />
          </mesh>
        );
      })}
    </group>
  );
}

