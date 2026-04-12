"use client";

/**
 * Parcel / zoning viewer aesthetic — replace copy with your live deals.
 */
export function LandAcquisitionApp() {
  return (
    <div className="space-y-4 p-5 text-white/85">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/45">
            Parcel intelligence · v2.4
          </p>
          <h2 className="mt-1 text-lg font-semibold tracking-tight text-white">
            Land acquisition & assemblage
          </h2>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] text-white/55">
          CRS: WGS84 / UTM 17N
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-4">
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)
              `,
              backgroundSize: "28px 28px",
            }}
          />
          <div className="relative space-y-3">
            <div className="flex items-center justify-between text-[11px] text-white/50">
              <span>Zoning overlay</span>
              <span className="rounded bg-amber-500/20 px-2 py-0.5 font-mono text-amber-100/90">
                MU-2
              </span>
            </div>
            <div className="h-40 rounded-lg border border-dashed border-white/15 bg-black/20" />
            <p className="text-sm leading-relaxed text-white/70">
              Strategy: option critical parcels, align entitlements with offtake,
              and sequence capital so infrastructure readiness matches grid
              interconnection timelines.
            </p>
          </div>
        </div>
        <div className="space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
            Active workstreams
          </h3>
          <ul className="space-y-2 text-sm text-white/75">
            <li className="flex justify-between gap-2 border-b border-white/5 pb-2">
              <span>Assemblage · Northeast corridor</span>
              <span className="shrink-0 font-mono text-[11px] text-emerald-300/80">
                DD
              </span>
            </li>
            <li className="flex justify-between gap-2 border-b border-white/5 pb-2">
              <span>Industrial outdoor storage (IOS)</span>
              <span className="shrink-0 font-mono text-[11px] text-sky-300/80">
                LOI
              </span>
            </li>
            <li className="flex justify-between gap-2">
              <span>Last-mile logistics infill</span>
              <span className="shrink-0 font-mono text-[11px] text-amber-200/80">
                Zoning
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
