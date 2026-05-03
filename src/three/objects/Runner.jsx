import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

export function Runner({ action = "run", accentColor = "#38d6b4", intro = false }) {
  const groupRef = useRef();
  const armRef = useRef();
  const torsoRef = useRef();

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    const bounce = Math.sin(time * (intro ? 3 : 8)) * (intro ? 0.06 : 0.035);
    const duckOffset = action === "duck" ? -0.36 : 0;
    const jumpOffset = action === "jump" ? Math.abs(Math.sin(time * 5.5)) * 0.6 : 0;
    const laneLean =
      action === "move-left-right" ? Math.sin(time * 6) * 0.18 : Math.sin(time * 3) * 0.04;

    if (groupRef.current) {
      groupRef.current.position.y = bounce + duckOffset + jumpOffset;
      groupRef.current.rotation.z = laneLean;
    }

    if (torsoRef.current) {
      torsoRef.current.scale.y = action === "duck" ? 0.72 : 1;
    }

    if (armRef.current) {
      armRef.current.rotation.z = intro
        ? Math.sin(time * 7) * 0.85
        : Math.sin(time * 8) * 0.35;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 1.1]}>
      <group ref={torsoRef}>
        <mesh castShadow position={[0, 1.05, 0]}>
          <cylinderGeometry args={[0.26, 0.32, 0.9, 24]} />
          <meshStandardMaterial color="#d9e3ea" roughness={0.45} metalness={0.05} />
        </mesh>
        <mesh castShadow position={[0, 1.66, 0]}>
          <sphereGeometry args={[0.24, 24, 24]} />
          <meshStandardMaterial color="#f0d4bd" roughness={0.6} />
        </mesh>
      </group>

      <mesh castShadow position={[0, 1.2, 0.04]}>
        <boxGeometry args={[0.54, 0.2, 0.08]} />
        <meshStandardMaterial color={accentColor} roughness={0.35} />
      </mesh>

      <group ref={armRef} position={[0.38, 1.34, 0]}>
        <mesh castShadow rotation={[0, 0, 0.25]} position={[0, -0.25, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.55, 16]} />
          <meshStandardMaterial color="#f0d4bd" roughness={0.55} />
        </mesh>
      </group>
      <mesh castShadow rotation={[0, 0, -0.3]} position={[-0.4, 1.12, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.55, 16]} />
        <meshStandardMaterial color="#f0d4bd" roughness={0.55} />
      </mesh>

      <mesh castShadow rotation={[0, 0, 0.18]} position={[0.14, 0.38, 0]}>
        <cylinderGeometry args={[0.075, 0.075, 0.78, 16]} />
        <meshStandardMaterial color="#202a34" roughness={0.5} />
      </mesh>
      <mesh castShadow rotation={[0, 0, -0.18]} position={[-0.14, 0.38, 0]}>
        <cylinderGeometry args={[0.075, 0.075, 0.78, 16]} />
        <meshStandardMaterial color="#202a34" roughness={0.5} />
      </mesh>
    </group>
  );
}

