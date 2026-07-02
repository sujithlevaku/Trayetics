import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface HeroMeshProps {
  opacity: number;
}

export default function HeroMesh({ opacity }: HeroMeshProps) {
  const coreRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.15;
      coreRef.current.rotation.x = t * 0.08;
    }
    
    if (outerRef.current) {
      outerRef.current.rotation.y = -t * 0.1;
      outerRef.current.rotation.z = t * 0.05;
    }

    if (groupRef.current) {
      // Subtle float animation
      groupRef.current.position.y = Math.sin(t * 1.5) * 0.15;
    }
  });

  if (opacity <= 0.01) return null;

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Central Solid Icosahedron */}
      <mesh ref={coreRef} castShadow receiveShadow>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial
          color="#0d0d15"
          roughness={0.15}
          metalness={0.9}
          emissive="#005577"
          emissiveIntensity={0.3 * opacity}
          transparent
          opacity={opacity}
        />
      </mesh>

      {/* Outer Wireframe Icosahedron */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshBasicMaterial
          color="#bd00ff"
          wireframe
          transparent
          opacity={0.45 * opacity}
          depthWrite={false}
        />
      </mesh>

      {/* Orbiting Ring Accent */}
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.8, 0.03, 16, 100]} />
        <meshBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.3 * opacity}
          depthWrite={false}
        />
      </mesh>

      <mesh rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
        <torusGeometry args={[3.2, 0.015, 8, 80]} />
        <meshBasicMaterial
          color="#bd00ff"
          transparent
          opacity={0.2 * opacity}
          depthWrite={false}
        />
      </mesh>

      {/* Ambient Inner Point Light */}
      <pointLight
        position={[0, 0, 0]}
        color="#00f0ff"
        intensity={2.5 * opacity}
        distance={6}
      />
    </group>
  );
}
