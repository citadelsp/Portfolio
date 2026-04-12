"use client";

/**
 * Full-viewport “digital twin” backdrop: slow mesh drift, topo contours, architectural grid.
 */
export function InfrastructureCanvas() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Deep base + slow-moving mesh gradient */}
      <div
        className="absolute inset-0 opacity-90"
        style={{
          background:
            "radial-gradient(ellipse 120% 80% at 30% 20%, rgba(56, 189, 248, 0.08), transparent 55%), radial-gradient(ellipse 90% 70% at 70% 60%, rgba(99, 102, 241, 0.07), transparent 50%), linear-gradient(165deg, #0a0f14 0%, #0c1219 45%, #070a0e 100%)",
        }}
      />
      <div
        className="absolute inset-[-40%] opacity-[0.35] mix-blend-screen"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E")`,
          backgroundSize: "320px 320px",
          animation: "webos-mesh-drift 120s linear infinite",
        }}
      />
      {/* Topo / contour layer */}
      <svg
        className="absolute inset-0 h-full w-full text-white/[0.07]"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <defs>
          <linearGradient id="contourFade" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.5" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g
          className="origin-center"
          style={{
            animation: "webos-topo-pan 180s ease-in-out infinite alternate",
          }}
        >
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            d="M-200 420 C 120 380, 280 520, 520 460 S 900 300, 1200 380"
          />
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            d="M-160 480 C 140 440, 300 560, 560 500 S 920 360, 1240 420"
          />
          <path
            fill="none"
            stroke="url(#contourFade)"
            strokeWidth="0.75"
            d="M-240 360 C 100 320, 260 460, 500 400 S 880 260, 1180 340"
          />
        </g>
      </svg>
      {/* Architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 85% 70% at 50% 45%, black 10%, transparent 72%)",
        }}
      />
      {/* Horizon vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 50%, transparent 40%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </div>
  );
}
