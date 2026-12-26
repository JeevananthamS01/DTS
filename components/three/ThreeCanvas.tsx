"use client";

import { Canvas } from "@react-three/fiber";
import { Scene } from "@/components/three/Scene";

export default function ThreeCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 1.35]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      fallback={<div className="h-full w-full" aria-hidden="true" />}
    >
      <Scene />
    </Canvas>
  );
}
