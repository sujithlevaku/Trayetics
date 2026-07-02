import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CloudMeshProps {
  opacity: number;
}

export default function CloudMesh({ opacity }: CloudMeshProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const dataPointsRef = useRef<THREE.Points>(null);

  // 1. Cloud Shape Particles (Top Half Dome)
  const cloudCount = 1800;
  const cloudData = useMemo(() => {
    const positions = new Float32Array(cloudCount * 3);
    const speeds = new Float32Array(cloudCount);
    const phases = new Float32Array(cloudCount);

    for (let i = 0; i < cloudCount; i++) {
      // Create a layered, fluffy cloud structure (ellipsoid cluster)
      const theta = Math.random() * Math.PI * 2;
      const u = Math.random() + Math.random() - 1; // cluster towards center
      const r = Math.pow(Math.random(), 0.6) * 2.5; // Radius
      
      const x = r * Math.sqrt(1 - u * u) * Math.cos(theta);
      const z = r * Math.sqrt(1 - u * u) * Math.sin(theta);
      // Offset y positive for the cloud dome, flatter on the bottom
      const y = Math.abs(u) * 1.3 + (Math.random() - 0.5) * 0.4;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y + 0.5; // push up slightly
      positions[i * 3 + 2] = z;

      speeds[i] = 0.15 + Math.random() * 0.35;
      phases[i] = Math.random() * Math.PI * 2;
    }

    return { positions, speeds, phases };
  }, []);

  // 2. DevOps Data Stream Particles (Rising Columns from below into the cloud)
  const streamCount = 900;
  const streamData = useMemo(() => {
    const positions = new Float32Array(streamCount * 3);
    const speeds = new Float32Array(streamCount);
    const radii = new Float32Array(streamCount);
    const angles = new Float32Array(streamCount);

    for (let i = 0; i < streamCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.1 + Math.random() * 1.8; // Cylinder distribution
      const y = (Math.random() - 0.5) * 3 - 1.5; // spanning vertical column

      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(angle) * radius;

      speeds[i] = 0.8 + Math.random() * 1.5; // fast rising
      radii[i] = radius;
      angles[i] = angle;
    }

    return { positions, speeds, radii, angles };
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Animate Cloud Particles (Gently drift and shift)
    if (pointsRef.current) {
      const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < cloudCount; i++) {
        const speed = cloudData.speeds[i];
        const phase = cloudData.phases[i];

        // Soft orbital drift
        positions[i * 3] += Math.sin(t * 0.2 + phase) * 0.002;
        positions[i * 3 + 1] += Math.cos(t * 0.3 + phase) * 0.001;
        positions[i * 3 + 2] += Math.sin(t * 0.1 + phase) * 0.001;
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
      pointsRef.current.rotation.y = t * 0.04;
    }

    // Animate Data Streams (Flow upwards into the cloud and wrap around)
    if (dataPointsRef.current) {
      const positions = dataPointsRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < streamCount; i++) {
        const speed = streamData.speeds[i];
        
        // Move upward
        positions[i * 3 + 1] += speed * 0.02;

        // Spiral rotation
        streamData.angles[i] += 0.008;
        positions[i * 3] = Math.cos(streamData.angles[i]) * streamData.radii[i];
        positions[i * 3 + 2] = Math.sin(streamData.angles[i]) * streamData.radii[i];

        // Reset to bottom if it reaches the cloud bottom boundary
        if (positions[i * 3 + 1] > 1.2) {
          positions[i * 3 + 1] = -3.2; // back below
        }
      }
      dataPointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  if (opacity <= 0.01) return null;

  return (
    <group position={[0, -0.2, 0]}>
      {/* 1. Cloud Core Points (Cyan) */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[cloudData.positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00f0ff"
          size={0.06}
          transparent
          opacity={0.8 * opacity}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* 2. DevOps Streams (Purple/Blue flowing data lines) */}
      <points ref={dataPointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[streamData.positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#bd00ff"
          size={0.04}
          transparent
          opacity={0.9 * opacity}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Cloud Ambient Outer Glow / Network lines */}
      <mesh position={[0, 0.8, 0]}>
        <sphereGeometry args={[2.0, 8, 8]} />
        <meshBasicMaterial
          color="#0066ff"
          wireframe
          transparent
          opacity={0.08 * opacity}
          depthWrite={false}
        />
      </mesh>

      {/* Ground/Connector Lights */}
      <gridHelper args={[8, 16, "#1e1e2f", "#11111a"]} position={[0, -3.2, 0]} />
    </group>
  );
}
