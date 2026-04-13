"use client";

/**
 * Architectural grid (blueprint / data-center floor plan feel).
 * Sits above WebGL, below scrims and content.
 */
export function GridBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1]"
      aria-hidden
      style={{
        backgroundColor: "transparent",
        backgroundImage: `
          linear-gradient(to right, rgb(38 38 38 / 0.45) 1px, transparent 1px),
          linear-gradient(to bottom, rgb(38 38 38 / 0.45) 1px, transparent 1px)
        `,
        backgroundSize: "56px 56px",
        maskImage:
          "radial-gradient(ellipse 85% 70% at 50% 35%, black 20%, transparent 72%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 85% 70% at 50% 35%, black 20%, transparent 72%)",
      }}
    />
  );
}
