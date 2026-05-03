import { Text } from "@react-three/drei";
import { Environment } from "../objects/Environment.jsx";

const actions = [
  { id: "jump", label: "JUMP", symbol: "^", x: -1.95 },
  { id: "duck", label: "DUCK", symbol: "v", x: 0 },
  { id: "move", label: "LEFT / RIGHT", symbol: "<  >", x: 1.95 },
];

export function TutorialScene({ theme, accentColor, progress = 0 }) {
  return (
    <group>
      <Environment theme={theme} />
      <Text position={[0, 3.12, -2]} fontSize={0.3} color="#f8fbff" anchorX="center">
        COPY THE MOVE
      </Text>
      {actions.map((action, index) => {
        const lift = Math.sin((progress * Math.PI * 2) + index) * 0.08;
        return (
          <group key={action.id} position={[action.x, 1.05 + lift, -2.4]}>
            <mesh castShadow>
              <boxGeometry args={[1.28, 1.05, 0.18]} />
              <meshStandardMaterial color="#151c26" roughness={0.5} />
            </mesh>
            <mesh position={[0, 0.18, 0.11]}>
              <circleGeometry args={[0.26, 32]} />
              <meshBasicMaterial color={accentColor} />
            </mesh>
            <Text position={[0, 0.18, 0.14]} fontSize={0.2} color="#081013" anchorX="center" anchorY="middle">
              {action.symbol}
            </Text>
            <Text position={[0, -0.35, 0.14]} fontSize={0.13} color="#f8fbff" anchorX="center" anchorY="middle">
              {action.label}
            </Text>
          </group>
        );
      })}
    </group>
  );
}

