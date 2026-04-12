"use client";

export function CircularSupplyApp() {
  const nodes = [
    { id: "OEM", label: "OEM / brand", tone: "from-slate-200/25 to-slate-600/30" },
    { id: "3PL", label: "3PL nodes", tone: "from-emerald-300/25 to-teal-700/35" },
    { id: "MRF", label: "MRF / sort", tone: "from-cyan-300/20 to-blue-800/35" },
    { id: "EPR", label: "EPR compliance", tone: "from-fuchsia-300/20 to-violet-900/35" },
  ];

  return (
    <div className="space-y-4 p-5 text-white/85">
      <header className="border-b border-white/10 pb-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/45">
          Material recovery graph · live
        </p>
        <h2 className="mt-1 text-lg font-semibold tracking-tight text-white">
          Circular_Supply — EPR & dead-stock recovery
        </h2>
      </header>
      <div className="flex flex-wrap items-center gap-2">
        {nodes.map((n, i) => (
          <div key={n.id} className="flex items-center gap-2">
            <div
              className={`rounded-xl border border-white/10 bg-gradient-to-br ${n.tone} px-3 py-2 text-center font-mono text-[11px] text-white/90`}
            >
              {n.label}
            </div>
            {i < nodes.length - 1 ? (
              <span className="font-mono text-[10px] text-white/35">→</span>
            ) : null}
          </div>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
            Programs
          </h3>
          <ul className="mt-2 space-y-2 text-sm text-white/75">
            <li>Producer responsibility take-back design</li>
            <li>Dead-stock liquidation with chain-of-custody</li>
            <li>Secondary markets & refurbishment routing</li>
          </ul>
        </div>
        <div className="rounded-xl border border-dashed border-white/15 bg-black/15 p-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
            Throughput signal
          </h3>
          <p className="mt-3 font-mono text-3xl text-emerald-200/90">94.2%</p>
          <p className="text-[11px] text-white/45">
            Diversion from landfill (illustrative)
          </p>
        </div>
      </div>
    </div>
  );
}
