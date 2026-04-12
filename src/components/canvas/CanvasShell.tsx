"use client";

import { Experience } from "@/components/canvas/Experience";
import { LoaderProgressSync } from "@/components/canvas/LoaderProgressSync";
import { useIsNarrowViewport } from "@/hooks/useIsNarrowViewport";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";

export function CanvasShell() {
  const narrow = useIsNarrowViewport();
  const dpr: [number, number] = narrow ? [1, 1.5] : [1, 2];
  /** Route pointer events through `document` so Lenis can scroll the page while R3F still raycasts. */
  const [eventSource, setEventSource] = useState<HTMLElement | undefined>(
    undefined,
  );

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setEventSource(document.body);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <Canvas
      className="h-full min-h-[100dvh] w-full"
      style={{ display: "block", width: "100%", height: "100%" }}
      eventSource={eventSource}
      dpr={dpr}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
      frameloop="always"
      camera={{ position: [0, 0, 14], fov: 52, near: 0.1, far: 200 }}
    >
      <Suspense fallback={null}>
        <Experience />
        <LoaderProgressSync />
      </Suspense>
    </Canvas>
  );
}
