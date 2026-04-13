"use client";

/**
 * Sits between WebGL (z-0), grid (z-1), and page content (z-10). Lighter than a
 * flat wash so the blueprint grid reads through while type stays legible.
 */
export function ReadabilityScrim() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[2] bg-gradient-to-b from-[#030406]/72 via-[#030406]/48 to-[#030406]/58"
      aria-hidden
    />
  );
}
