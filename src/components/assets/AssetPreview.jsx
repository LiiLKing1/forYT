import { OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Component, Suspense } from "react";
import { getAssetRenderableSource, shouldRenderPrimitive } from "../../engine/assets/assetLoader.js";
import { FallbackModel } from "../../three/objects/FallbackModel.jsx";

class PreviewErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidUpdate(previousProps) {
    if (previousProps.source !== this.props.source && this.state.failed) {
      this.setState({ failed: false });
    }
  }

  render() {
    if (this.state.failed) {
      return <FallbackModel category={this.props.category} accentColor={this.props.accentColor} />;
    }
    return this.props.children;
  }
}

function GltfPreviewModel({ source }) {
  const gltf = useGLTF(source);
  return <primitive object={gltf.scene} scale={1.15} position={[0, -0.45, 0]} />;
}

export function AssetPreview({ asset, accentColor = "#38d6b4" }) {
  const source = getAssetRenderableSource(asset);
  const renderPrimitive = shouldRenderPrimitive(asset);

  return (
    <div className="asset-preview">
      <Canvas camera={{ position: [0, 1.2, 3.2], fov: 42 }} dpr={[1, 1.5]}>
        <color attach="background" args={["#0f141b"]} />
        <ambientLight intensity={0.7} />
        <directionalLight position={[2, 3, 4]} intensity={1.4} />
        <Suspense fallback={<FallbackModel category={asset?.category} accentColor={accentColor} />}>
          <PreviewErrorBoundary source={source} category={asset?.category} accentColor={accentColor}>
            {renderPrimitive ? (
              <FallbackModel category={asset?.category} accentColor={accentColor} />
            ) : (
              <GltfPreviewModel source={source} />
            )}
          </PreviewErrorBoundary>
        </Suspense>
        <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={1.3} />
      </Canvas>
    </div>
  );
}

