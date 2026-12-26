"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { OfficeScene } from "@/components/three/cinematic/OfficeScene";

type MutableNumber = React.MutableRefObject<{ value: number }>;

export function OfficeCanvas({ progressRef }: { progressRef: MutableNumber }) {
  return (
    <Canvas
      camera={{ position: [0, 1.68, 8.8], fov: 48, near: 0.1, far: 110 }}
      dpr={[1, 1.25]}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      shadows
      performance={{ min: 0.65 }}
      className="!absolute inset-0"
    >
      <Suspense fallback={null}>
        <OfficeScene progressRef={progressRef} />
      </Suspense>
    </Canvas>
  );
}
