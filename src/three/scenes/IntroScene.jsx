import { Text } from "@react-three/drei";
import { Runner } from "../objects/Runner.jsx";
import { Environment } from "../objects/Environment.jsx";

export function IntroScene({ theme, accentColor }) {
  return (
    <group>
      <Environment theme={theme} />
      <Runner action="run" accentColor={accentColor} intro />
      <Text
        position={[0, 3.2, -1.6]}
        fontSize={0.75}
        color="#f8fbff"
        anchorX="center"
        anchorY="middle"
      >
        HELLO
      </Text>
    </group>
  );
}

