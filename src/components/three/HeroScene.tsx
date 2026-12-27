"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { FloatingObjects } from "./FloatingObjects";

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 3, 5]} intensity={1.2} color="#c4b5fd" />
      <pointLight position={[-4, -2, 2]} intensity={8} color="#3b82f6" />
      <Suspense fallback={null}>
        <FloatingObjects />
      </Suspense>
    </Canvas>
  );
}
