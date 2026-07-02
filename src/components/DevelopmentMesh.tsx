import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface DevelopmentMeshProps {
  opacity: number;
}

export default function DevelopmentMesh({ opacity }: DevelopmentMeshProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Generate unique properties for each crystalline panel
  const panes = useMemo(() => {
    const arr = [];
    const count = 9;
    for (let i = 0; i < count; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      
      // Initial grid positions
      const x = (col - 1) * 1.8;
      const y = (row - 1) * 1.8;
      const z = (Math.random() - 0.5) * 0.4;

      arr.push({
        position: new THREE.Vector3(x, y, z),
        rotationSpeed: new THREE.Vector3(
          (Math.random() - 0.5) * 0.15,
          (Math.random() - 0.5) * 0.15,
          (Math.random() - 0.5) * 0.1
        ),
        phase: Math.random() * Math.PI * 2,
        scale: 0.95 + Math.random() * 0.2,
      });
    }
    return arr;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.children.forEach((child, index) => {
        const pane = panes[index];
        if (!pane || !child) return;
        
        // Individual rotation bobbing
        child.rotation.x = t * pane.rotationSpeed.x + pane.phase;
        child.rotation.y = t * pane.rotationSpeed.y + pane.phase * 0.5;
        
        // Position bobbing
        child.position.y = pane.position.y + Math.sin(t * 1.2 + pane.phase) * 0.15;
        child.position.z = pane.position.z + Math.cos(t * 0.8 + pane.phase) * 0.1;
      });

      // Subtle group-level rotation
      groupRef.current.rotation.y = Math.sin(t * 0.15) * 0.2;
    }
  });

  if (opacity <= 0.01) return null;

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {panes.map((pane, i) => (
        <group key={i} position={pane.position.toArray() as [number, number, number]}>
          {/* Glass Pane */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.3, 0.8, 0.08]} />
            <meshPhysicalMaterial
              color="#00f0ff"
              transmission={0.85}
              roughness={0.1}
              metalness={0.1}
              ior={1.45}
              thickness={0.8}
              transparent
              opacity={opacity}
              clearcoat={1}
              clearcoatRoughness={0.1}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Neon Border Outline */}
          <lineSegments>
            <edgesGeometry args={[new THREE.BoxGeometry(1.3, 0.8, 0.08)]} />
            <lineBasicMaterial
              color={i % 2 === 0 ? "#00f0ff" : "#bd00ff"}
              transparent
              opacity={0.6 * opacity}
              linewidth={1.5}
            />
          </lineSegments>

          {/* Faint internal glowing light dot */}
          <mesh position={[0, 0, 0.01]}>
            <planeGeometry args={[0.06, 0.06]} />
            <meshBasicMaterial
              color="#ffffff"
              transparent
              opacity={0.8 * opacity}
            />
          </mesh>
        </group>
      ))}

      {/* Atmospheric lighting specifically for the glass transmission effect */}
      <directionalLight
        position={[2, 4, 3]}
        color="#00f0ff"
        intensity={3.5 * opacity}
      />
      <directionalLight
        position={[-2, -3, 2]}
        color="#bd00ff"
        intensity={2.5 * opacity}
      />
    </group>
  );
}
