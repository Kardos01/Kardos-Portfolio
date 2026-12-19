import { memo, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import CanvasLoader from "./CanvasLoader";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const MODEL_PATH = `${import.meta.env.BASE_URL}desktop_pc/scene.gltf`;

const ComputerModel = memo(function ComputerModel({ isMobile }: { isMobile: boolean }) {
  const { scene } = useGLTF(MODEL_PATH);

  return (
    <group>
      <hemisphereLight intensity={0.3} groundColor="black" />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1.2}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight intensity={1.2} />
      <primitive
        object={scene}
        scale={isMobile ? 0.58 : 0.75}
        position={isMobile ? [0, -2.8, -1.8] : [0, -3.2, -1.5]}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </group>
  );
});

export default function ComputersCanvas() {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <div
      className="w-full h-full"
      role="img"
      aria-label="Interactive 3D model of a desktop computer. Drag to rotate."
    >
      <Canvas
        frameloop="demand"
        shadows
        dpr={[1, 2]}
        camera={{ position: [20, 3, 5], fov: 25 }}
        className="w-full h-full"
      >
        <Suspense fallback={<CanvasLoader />}>
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
          <ComputerModel isMobile={isMobile} />
        </Suspense>
        <Preload all />
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL_PATH);
