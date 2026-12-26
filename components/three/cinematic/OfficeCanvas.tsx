"use client";

import { Canvas } from "@react-three/fiber";
import { OfficeScene } from "@/components/three/cinematic/OfficeScene";

type SceneRef = React.MutableRefObject<{ value: number }>;

export function OfficeCanvas({
  progressRef,
  gateOpenRef,
  logoRevealRef,
}: {
  progressRef: SceneRef;
  gateOpenRef: React.MutableRefObject<boolean>;
  logoRevealRef: SceneRef;
}) {
  return (
    <Canvas
      camera={{ position: [0, 1.7, 13.5], fov: 47, near: 0.1, far: 100 }}
      dpr={[1, 1.35]}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      shadows
    >
      <OfficeScene progressRef={progressRef} gateOpenRef={gateOpenRef} logoRevealRef={logoRevealRef} />
    </Canvas>
  );
}
