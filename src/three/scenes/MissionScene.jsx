import { Text, useTexture } from "@react-three/drei";
import { Suspense } from "react";

function MissionImage({ imageUrl }) {
  const texture = useTexture(imageUrl);
  return (
    <mesh position={[0, 0.74, -2.6]}>
      <planeGeometry args={[3.6, 2.03]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

function MissionImageFallback({ accentColor }) {
  return (
    <mesh position={[0, 0.74, -2.6]}>
      <planeGeometry args={[3.6, 2.03]} />
      <meshStandardMaterial color={accentColor} roughness={0.55} />
    </mesh>
  );
}

export function MissionScene({ config, accentColor }) {
  return (
    <group>
      <mesh position={[0, 0.74, -2.62]}>
        <boxGeometry args={[3.9, 2.28, 0.08]} />
        <meshStandardMaterial color="#10151e" roughness={0.55} />
      </mesh>
      <Text position={[0, 2.22, -2.35]} fontSize={0.28} color="#f8fbff" anchorX="center" maxWidth={4.5}>
        {config.missionTitle.toUpperCase()}
      </Text>
      <Suspense fallback={<MissionImageFallback accentColor={accentColor} />}>
        {config.missionImage?.url ? (
          <MissionImage imageUrl={config.missionImage.url} />
        ) : (
          <MissionImageFallback accentColor={accentColor} />
        )}
      </Suspense>
      {config.missionDescription ? (
        <Text position={[0, -0.72, -2.25]} fontSize={0.13} color="#dce6ee" anchorX="center" maxWidth={3.8}>
          {config.missionDescription}
        </Text>
      ) : null}
    </group>
  );
}

