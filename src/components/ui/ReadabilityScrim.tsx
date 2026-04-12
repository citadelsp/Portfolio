"use client";

/**
 * Sits between WebGL (z-0) and page content (z-10). Transparent HTML would
 * otherwise show thousands of additive particles / busy motion behind text.
 */
export function ReadabilityScrim() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[5] bg-[#050508]/70"
      aria-hidden
    />
  );
}
