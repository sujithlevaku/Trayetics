import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import HeroMesh from "./HeroMesh";
import DevelopmentMesh from "./DevelopmentMesh";
import CloudMesh from "./CloudMesh";
import AiMesh from "./AiMesh";
import GlobeMesh from "./GlobeMesh";

interface SceneControllerProps {
  scrollRef: React.MutableRefObject<number>;
}

function SceneController({ scrollRef }: SceneControllerProps) {
  const { camera } = useThree();

  // Define keyframes for linear/smoothstep interpolation
  // Keyframe indices: [0: Hero, 1: Dev, 2: Cloud, 3: AI, 4: Globe/Contact]
  
  // Camera Position [x, y, z]
  const cameraXKeys = [0, -1.5, 1.5, -1.3, 0];
  const cameraYKeys = [0, 0.2, -0.1, 0.1, -0.1];
  const cameraZKeys = [7.5, 6.8, 7.2, 6.5, 9.5]; // pulled back smoothly on 4 (Globe)

  // Opacities
  const heroOpacityKeys  = [1, 0, 0, 0, 0];
  const devOpacityKeys   = [0, 1, 0, 0, 0];
  const cloudOpacityKeys = [0, 0, 1, 0, 0];
  const aiOpacityKeys    = [0, 0, 0, 1, 0];
  const globeOpacityKeys = [0, 0, 0, 0, 1];

  // Meshes positions [x, y, z]
  const heroXKeys  = [0, -5, -5, -5, -5];
  const devXKeys   = [5, 1.8, 5, 5, 5];
  const cloudXKeys = [-5, -5, -1.5, -5, -5];
  const aiXKeys    = [5, 5, 5, 1.6, 5];
  const globeXKeys = [-5, -5, -5, -5, -1.8]; // shifted left to let form occupy the right side

  // Smooth interpolation helper
  const interpolate = (scrollVal: number, keyframes: number[]) => {
    const clamped = Math.max(0, Math.min(4, scrollVal));
    const index = Math.floor(clamped);
    const fraction = clamped - index;

    if (index >= keyframes.length - 1) {
      return keyframes[keyframes.length - 1];
    }

    // Apply smoothstep easing to the fraction for smooth ease-in-out transitions
    const easedFraction = fraction * fraction * (3 - 2 * fraction);

    const start = keyframes[index];
    const end = keyframes[index + 1];
    return start + (end - start) * easedFraction;
  };

  useFrame((state) => {
    const scrollVal = scrollRef.current;

    // Interpolate camera position
    const targetCamX = interpolate(scrollVal, cameraXKeys);
    const targetCamY = interpolate(scrollVal, cameraYKeys);
    const targetCamZ = interpolate(scrollVal, cameraZKeys);

    // Smoothly lerp actual camera position toward target
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.08);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.08);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.08);

    // Subtle look-at variation
    camera.lookAt(
      THREE.MathUtils.lerp(0, -targetCamX * 0.1, 0.05),
      0,
      0
    );
  });

  const scrollVal = scrollRef.current;

  // Retrieve current active opacities and positions
  const heroOpacity = interpolate(scrollVal, heroOpacityKeys);
  const devOpacity = interpolate(scrollVal, devOpacityKeys);
  const cloudOpacity = interpolate(scrollVal, cloudOpacityKeys);
  const aiOpacity = interpolate(scrollVal, aiOpacityKeys);
  const globeOpacity = interpolate(scrollVal, globeOpacityKeys);

  const heroX = interpolate(scrollVal, heroXKeys);
  const devX = interpolate(scrollVal, devXKeys);
  const cloudX = interpolate(scrollVal, cloudXKeys);
  const aiX = interpolate(scrollVal, aiXKeys);
  const globeX = interpolate(scrollVal, globeXKeys);

  return (
    <>
      {/* Lighting Architecture */}
      <ambientLight intensity={0.15} />
      
      {/* Dynamic Key Light with Soft Shadows */}
      <directionalLight
        castShadow
        position={[5, 8, 5]}
        intensity={1.8}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0001}
      />
      
      {/* Cool Neon Rim Light */}
      <directionalLight
        position={[-8, 2, -5]}
        color="#bd00ff"
        intensity={2.5}
      />

      {/* Cyber Cyan Accent Fill Light */}
      <pointLight
        position={[4, -4, 4]}
        color="#00f0ff"
        intensity={1.2}
      />

      {/* Individual 3D meshes positioned dynamically */}
      <group position={[heroX, 0, 0]}>
        <HeroMesh opacity={heroOpacity} />
      </group>

      <group position={[devX, 0, 0]}>
        <DevelopmentMesh opacity={devOpacity} />
      </group>

      <group position={[cloudX, 0, 0]}>
        <CloudMesh opacity={cloudOpacity} />
      </group>

      <group position={[aiX, 0, 0]}>
        <AiMesh opacity={aiOpacity} />
      </group>

      <group position={[globeX, 0, 0]}>
        <GlobeMesh opacity={globeOpacity} />
      </group>
    </>
  );
}

interface ThreeCanvasProps {
  scrollRef: React.MutableRefObject<number>;
}

export default function ThreeCanvas({ scrollRef }: ThreeCanvasProps) {
  return (
    <div className="fixed inset-0 w-full h-full -z-10 pointer-events-none bg-bg-dark">
      <Canvas
        shadows={{ type: THREE.PCFSoftShadowMap }}
        gl={{
          toneMapping: THREE.ACESFilmicToneMapping,
          outputColorSpace: THREE.SRGBColorSpace,
          powerPreference: "high-performance",
          antialias: true,
        }}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 7.5], fov: 45 }}
      >
        <color attach="background" args={["#0a0a0f"]} />
        <fog attach="fog" args={["#0a0a0f", 8, 20]} />
        <SceneController scrollRef={scrollRef} />
      </Canvas>
    </div>
  );
}
