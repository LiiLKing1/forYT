import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

export function Enemy({ obstacle, currentTime, accentColor = "#ff6b6b" }) {
  const groupRef = useRef();
  const age = currentTime - obstacle.startTime;
  const z = -17 + age * obstacle.speed * 2.05;

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const time = clock.getElapsedTime();
    groupRef.current.position.y += Math.sin(time * 8) * 0.002;
    groupRef.current.rotation.y = Math.sin(time * 3) * 0.15;
  });

  if (age < -0.8 || z > 5.6) return null;

  const x = obstacle.lane * 1.55;
  const isBird = obstacle.type === "birds";
  const y = isBird ? 1.8 : 0.78;

  if (isBird) {
    return (
      <group ref={groupRef} position={[x, y, z]}>
        <mesh castShadow>
          <sphereGeometry args={[0.18, 18, 18]} />
          <meshStandardMaterial color="#d9e3ea" roughness={0.5} />
        </mesh>
        <mesh castShadow rotation={[0, 0, 0.5]} position={[-0.28, 0, 0]}>
          <coneGeometry args={[0.18, 0.5, 3]} />
          <meshStandardMaterial color={accentColor} roughness={0.4} />
        </mesh>
        <mesh castShadow rotation={[0, 0, -0.5]} position={[0.28, 0, 0]}>
          <coneGeometry args={[0.18, 0.5, 3]} />
          <meshStandardMaterial color={accentColor} roughness={0.4} />
        </mesh>
      </group>
    );
  }

  return (
    <group ref={groupRef} position={[x, y, z]}>
      <mesh castShadow position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.22, 0.3, 0.9, 18]} />
        <meshStandardMaterial color={accentColor} roughness={0.55} />
      </mesh>
      <mesh castShadow position={[0, 1.05, 0]}>
        <sphereGeometry args={[0.22, 18, 18]} />
        <meshStandardMaterial color="#ccd7df" roughness={0.55} />
      </mesh>
    </group>
  );
}

