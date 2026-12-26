"use client";

import dynamic from "next/dynamic";

const ThreeScene = dynamic(() => import("@/components/three/ThreeCanvas"), {
  ssr: false,
  loading: () => <div className="h-full w-full" aria-hidden="true" />,
});

export function Hero3D() {
  return <ThreeScene />;
}
