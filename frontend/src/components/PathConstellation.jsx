import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, Sphere } from "@react-three/drei";
import * as THREE from "three";

// Signature 3D element: a "guidance constellation" — Matric branches out into
// streams (ICS / FSc / ICom), which branch further into degrees & careers.
// This directly visualises what the whole product does: turning one confused
// starting point into a clear, structured path.

const LEVELS = [
  { label: "Matric", pos: [0, 2.4, 0], color: "#E3A857", size: 0.22 },

  { label: "ICS", pos: [-2.1, 0.6, 0.6], color: "#F0C36A", size: 0.15 },
  { label: "FSc Pre-Eng", pos: [0, 0.6, -1.4], color: "#F0C36A", size: 0.15 },
  { label: "FSc Pre-Med", pos: [2.1, 0.6, 0.6], color: "#F0C36A", size: 0.15 },
  { label: "ICom", pos: [0, 0.6, 1.8], color: "#F0C36A", size: 0.15 },

  { label: "BS CS", pos: [-2.8, -1.4, -0.4], color: "#2F7A6E", size: 0.12 },
  { label: "BS SE", pos: [-1.2, -1.6, 1.2], color: "#2F7A6E", size: 0.12 },
  { label: "Engineering", pos: [0.6, -1.6, -1.9], color: "#2F7A6E", size: 0.12 },
  { label: "MBBS", pos: [2.6, -1.4, 0.2], color: "#2F7A6E", size: 0.12 },
  { label: "BBA", pos: [1.2, -1.7, 1.8], color: "#2F7A6E", size: 0.12 },
];

const EDGES = [
  [0, 1], [0, 2], [0, 3], [0, 4],
  [1, 5], [1, 6],
  [2, 7],
  [3, 8],
  [4, 9],
];

function Constellation() {
  const group = useRef();
  const positions = useMemo(() => LEVELS.map((n) => new THREE.Vector3(...n.pos)), []);

  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.18;
  });

  return (
    <group ref={group}>
      {EDGES.map(([a, b], i) => (
        <Line
          key={i}
          points={[positions[a], positions[b]]}
          color="#F0C36A"
          transparent
          opacity={0.35}
          lineWidth={1}
        />
      ))}
      {LEVELS.map((n, i) => (
        <Sphere key={i} args={[n.size, 24, 24]} position={n.pos}>
          <meshStandardMaterial
            color={n.color}
            emissive={n.color}
            emissiveIntensity={0.6}
            roughness={0.3}
            metalness={0.4}
          />
        </Sphere>
      ))}
    </group>
  );
}

export default function PathConstellation() {
  return (
    <div className="h-[380px] w-full md:h-[460px]">
      <Canvas camera={{ position: [0, 0, 7.5], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={60} color="#F0C36A" />
        <pointLight position={[-5, -3, -5]} intensity={40} color="#2F7A6E" />
        <Constellation />
      </Canvas>
    </div>
  );
}
