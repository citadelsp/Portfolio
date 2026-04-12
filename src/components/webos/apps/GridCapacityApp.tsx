"use client";

export function GridCapacityApp() {
  return (
    <div className="space-y-4 p-5 text-white/85">
      <header className="border-b border-white/10 pb-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/45">
          Yield desk · irradiance normalized
        </p>
        <h2 className="mt-1 text-lg font-semibold tracking-tight text-white">
          Grid_Capacity — solar & storage economics
        </h2>
      </header>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "POA annual", value: "1,482", unit: "kWh/m²" },
          { label: "DC/AC ratio", value: "1.25", unit: "opt" },
          { label: "EPC learning rate", value: "−3.1%", unit: "YoY" },
        ].map((k) => (
          <div
            key={k.label}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-3"
          >
            <p className="text-[10px] uppercase tracking-[0.18em] text-white/45">
              {k.label}
            </p>
            <p className="mt-2 font-mono text-xl text-white">
              {k.value}
              <span className="ml-1 text-xs text-white/40">{k.unit}</span>
            </p>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-white/10 bg-gradient-to-r from-yellow-500/10 via-transparent to-sky-500/10 p-4">
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
          Modeling stack
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-white/75">
          P50/P90 production profiles, clipping-aware inverters, and merchant /
          contracted revenue bridges. EPC strategy emphasizes vertical delivery
          discipline, BOM standardization, and interconnection-ready BOO
          packages.
        </p>
      </div>
    </div>
  );
}
