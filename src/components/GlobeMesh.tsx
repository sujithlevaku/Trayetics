import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface GlobeMeshProps {
  opacity: number;
}

export default function GlobeMesh({ opacity }: GlobeMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const globeRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const waypointRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    
    if (groupRef.current) {
      // Very calm, slow rotation
      groupRef.current.rotation.y = t * 0.08;
      // Slight tilt
      groupRef.current.rotation.x = 0.23; // 23.5 degrees tilt
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.04;
    }

    if (waypointRef.current) {
      // Pulsing waypoint scale for living feedback
      const s = 1.0 + Math.sin(t * 3.5) * 0.15;
      waypointRef.current.scale.set(s, s, s);
    }
  });

  if (opacity <= 0.01) return null;

  // Let's place the waypoint representation at Kadapa, Andhra Pradesh latitude/longitude.
  // Kadapa is roughly 14.47° N, 78.82° E
  // Convert lat/long to 3D Cartesian coordinates on a sphere of radius R
  const R = 1.6;
  const lat = 14.47 * (Math.PI / 180);
  const lon = 78.82 * (Math.PI / 180);

  const x = R * Math.cos(lat) * Math.sin(lon);
  const y = R * Math.sin(lat);
  const z = R * Math.cos(lat) * Math.cos(lon);

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* 1. Abstract Wireframe Globe (The Grid) */}
      <mesh ref={globeRef}>
        <sphereGeometry args={[1.6, 24, 24]} />
        <meshBasicMaterial
          color="#0066ff"
          wireframe
          transparent
          opacity={0.3 * opacity}
          depthWrite={false}
        />
      </mesh>

      {/* 2. Outer Dot-Grid Sphere (Representing global network density) */}
      <points>
        <sphereGeometry args={[1.63, 40, 40]} />
        <pointsMaterial
          color="#bd00ff"
          size={0.025}
          sizeAttenuation
          transparent
          opacity={0.5 * opacity}
          depthWrite={false}
        />
      </points>

      {/* 3. Outer Ring Grid Accent */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.0, 2.05, 64]} />
        <meshBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.25 * opacity}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* 4. Glowing Waypoint representing the Office Location (Kadapa, Andhra Pradesh) */}
      <group position={[x, y, z]}>
        {/* Core glowing node */}
        <mesh ref={waypointRef}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial
            color="#00f0ff"
            transparent
            opacity={0.9 * opacity}
          />
        </mesh>

        {/* Pulse beacon rings */}
        <mesh>
          <sphereGeometry args={[0.16, 8, 8]} />
          <meshBasicMaterial
            color="#00f0ff"
            wireframe
            transparent
            opacity={0.4 * opacity}
            depthWrite={false}
          />
        </mesh>

        {/* Waypoint localized light illuminating the mesh surface nearby */}
        <pointLight
          color="#00f0ff"
          intensity={5 * opacity}
          distance={4}
          decay={1.8}
        />
      </group>

      {/* Global Inner Core glow to give structure */}
      <mesh>
        <sphereGeometry args={[1.1, 16, 16]} />
        <meshBasicMaterial
          color="#111122"
          transparent
          opacity={0.6 * opacity}
        />
      </mesh>
    </group>
  );
}
