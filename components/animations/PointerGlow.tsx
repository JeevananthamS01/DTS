"use client";

import type { PointerEvent, ReactNode } from "react";

export function PointerGlow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const updatePointer = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - bounds.top}px`);
  };

  return (
    <div className={`glow ${className}`} onPointerMove={updatePointer}>
      {children}
    </div>
  );
}
