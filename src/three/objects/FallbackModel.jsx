export function FallbackModel({ category = "props", accentColor = "#38d6b4" }) {
  if (category === "runner") {
    return (
      <group>
        <mesh position={[0, 0.7, 0]}>
          <cylinderGeometry args={[0.28, 0.34, 0.9, 24]} />
          <meshStandardMaterial color={accentColor} roughness={0.45} />
        </mesh>
        <mesh position={[0, 1.35, 0]}>
          <sphereGeometry args={[0.24, 24, 24]} />
          <meshStandardMaterial color="#dce6ee" roughness={0.55} />
        </mesh>
      </group>
    );
  }

  if (category === "enemies") {
    return (
      <group>
        <mesh>
          <octahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial color="#e06f6f" roughness={0.45} />
        </mesh>
      </group>
    );
  }

  if (category === "environments") {
    return (
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.5, 2.5]} />
        <meshStandardMaterial color="#26313c" roughness={0.6} />
      </mesh>
    );
  }

  return (
    <mesh>
      <boxGeometry args={[0.75, 0.75, 0.75]} />
      <meshStandardMaterial color={accentColor} roughness={0.45} />
    </mesh>
  );
}

