"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Icosahedron, Torus, Octahedron } from "@react-three/drei";
import type { Group } from "three";

/**
 * The 3D scene contents: a glowing central icosahedron surrounded by
 * a torus and an octahedron. The whole group tilts toward the mouse.
 */
export function FloatingObjects() {
  const group = useRef<Group>(null);
  const { pointer } = useThree();

  useFrame((_, delta) => {
    if (!group.current) return;
    const g = group.current;
    // Tilt the group toward the pointer (range roughly -0.4..0.4 rad).
    g.rotation.y += (pointer.x * 0.4 - g.rotation.y) * Math.min(1, delta * 3);
    g.rotation.x += (-pointer.y * 0.3 - g.rotation.x) * Math.min(1, delta * 3);
    // Slow self-rotation so the scene is never static.
    g.rotation.z += delta * 0.05;
  });

  return (
    <group ref={group}>
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
        <Icosahedron args={[1.15, 1]}>
          <meshStandardMaterial
            color="#8b5cf6"
            roughness={0.2}
            metalness={0.6}
            emissive="#4c1d95"
            emissiveIntensity={0.5}
          />
        </Icosahedron>
      </Float>

      <Float speed={1.6} rotationIntensity={0.8} floatIntensity={1.2}>
        <Torus args={[1.9, 0.06, 16, 100]} position={[0.4, 0.3, 0]}>
          <meshStandardMaterial
            color="#3b82f6"
            roughness={0.3}
            metalness={0.7}
            emissive="#1d4ed8"
            emissiveIntensity={0.6}
          />
        </Torus>
      </Float>

      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1}>
        <Octahedron args={[0.35, 0]} position={[-1.6, -0.9, 0.6]}>
          <meshStandardMaterial
            color="#a78bfa"
            roughness={0.25}
            metalness={0.5}
            emissive="#6d28d9"
            emissiveIntensity={0.5}
          />
        </Octahedron>
      </Float>

      <Float speed={1.8} rotationIntensity={0.5} floatIntensity={0.9}>
        <Octahedron args={[0.22, 0]} position={[1.5, -1.1, -0.4]}>
          <meshStandardMaterial
            color="#60a5fa"
            roughness={0.3}
            metalness={0.5}
            emissive="#2563eb"
            emissiveIntensity={0.5}
          />
        </Octahedron>
      </Float>
    </group>
  );
}
