import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface AiMeshProps {
  opacity: number;
}

export default function AiMesh({ opacity }: AiMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const outerSphereRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const neuralPointsRef = useRef<THREE.Points>(null);

  // Neural network node vertices inside the sphere
  const neuralCount = 120;
  const neuralData = useMemo(() => {
    const positions = new Float32Array(neuralCount * 3);
    const speed = new Float32Array(neuralCount);
    const phases = new Float32Array(neuralCount);

    for (let i = 0; i < neuralCount; i++) {
      // Points distributed on and inside a sphere of radius 1.2
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 0.5 + Math.random() * 0.7; // distributed in shell

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      speed[i] = 0.5 + Math.random() * 1.5;
      phases[i] = Math.random() * Math.PI * 2;
    }

    return { positions, speed, phases };
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.12;
      groupRef.current.rotation.z = Math.sin(t * 0.1) * 0.2;
    }

    if (outerSphereRef.current) {
      // Dynamic organic pulsing
      const pulse = 1.0 + Math.sin(t * 2.5) * 0.08;
      outerSphereRef.current.scale.set(pulse, pulse, pulse);
      outerSphereRef.current.rotation.y = -t * 0.2;
    }

    if (innerCoreRef.current) {
      // Inner core pulse
      const pulseCore = 0.9 + Math.cos(t * 4.0) * 0.12;
      innerCoreRef.current.scale.set(pulseCore, pulseCore, pulseCore);
    }

    if (neuralPointsRef.current) {
      const positions = neuralPointsRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < neuralCount; i++) {
        const phase = neuralData.phases[i];
        const s = neuralData.speed[i];
        // Pulsing vertices
        const offset = Math.sin(t * s + phase) * 0.005;
        positions[i * 3] += offset * positions[i * 3];
        positions[i * 3 + 1] += offset * positions[i * 3 + 1];
        positions[i * 3 + 2] += offset * positions[i * 3 + 2];
      }
      neuralPointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  if (opacity <= 0.01) return null;

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* 1. Outer Translucent Energy/Glass Shell */}
      <mesh ref={outerSphereRef} castShadow>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshPhysicalMaterial
          color="#bd00ff"
          transmission={0.9}
          roughness={0.15}
          metalness={0.2}
          thickness={1.5}
          ior={1.6}
          transparent
          opacity={opacity}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          emissive="#3a0055"
          emissiveIntensity={0.6 * opacity}
        />
      </mesh>

      {/* 2. Inner Glowing Core representing Core Intelligence */}
      <mesh ref={innerCoreRef}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.9 * opacity}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Inner Emissive Purple Sphere layer */}
      <mesh>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshBasicMaterial
          color="#bd00ff"
          transparent
          opacity={0.4 * opacity}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* 3. Neural Network Interconnected Nodes (Points inside) */}
      <points ref={neuralPointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[neuralData.positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00f0ff"
          size={0.06}
          transparent
          opacity={0.9 * opacity}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* 4. Orbiting Rings simulating multi-agent loops */}
      <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <torusGeometry args={[1.9, 0.02, 16, 100]} />
        <meshBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.5 * opacity}
          depthWrite={false}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2, -Math.PI / 6, 0]}>
        <torusGeometry args={[2.1, 0.015, 8, 80]} />
        <meshBasicMaterial
          color="#bd00ff"
          transparent
          opacity={0.3 * opacity}
          depthWrite={false}
        />
      </mesh>

      {/* Glow Lights Inside */}
      <pointLight position={[0, 0, 0]} color="#bd00ff" intensity={4 * opacity} distance={6} />
      <pointLight position={[1, 1, 1]} color="#00f0ff" intensity={2 * opacity} distance={5} />
    </group>
  );
}
