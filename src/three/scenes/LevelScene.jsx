import { Text } from "@react-three/drei";
import { Environment } from "../objects/Environment.jsx";

const levels = [
  { id: "easy", label: "Easy", x: -1.85 },
  { id: "normal", label: "Normal", x: 0 },
  { id: "hard", label: "Hard", x: 1.85 },
];

export function LevelScene({ theme, accentColor, progress = 0 }) {
  return (
    <group>
      <Environment theme={theme} />
      <Text position={[0, 3.08, -1.8]} fontSize={0.32} color="#dce6ee" anchorX="center">
        3 LEVELS
      </Text>
      {levels.map((level, index) => {
        const visible = progress > index * 0.2;
        const y = visible ? 1.1 : -0.2;
        return (
          <group key={level.id} position={[level.x, y, -2.4]}>
            <mesh castShadow>
              <boxGeometry args={[1.35, 0.7, 0.22]} />
              <meshStandardMaterial color={index === 2 ? accentColor : "#26313c"} roughness={0.45} />
            </mesh>
            <Text position={[0, 0, 0.14]} fontSize={0.22} color="#ffffff" anchorX="center" anchorY="middle">
              {level.label}
            </Text>
          </group>
        );
      })}
    </group>
  );
}

