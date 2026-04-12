"use client";

export function ComputeInfraApp() {
  return (
    <div className="space-y-4 p-5 text-white/85">
      <header className="border-b border-white/10 pb-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/45">
          Orchestration plane · multi-agent
        </p>
        <h2 className="mt-1 text-lg font-semibold tracking-tight text-white">
          Compute_Infra — AI workloads & data centers
        </h2>
      </header>
      <div className="grid gap-3 md:grid-cols-[1fr_1fr]">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
            Simon Business School — simulations
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-white/75">
            Multi-agent environments for strategic interaction under uncertainty:
            belief updates, mechanism design, and competitive dynamics mapped to
            operator-grade dashboards.
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-gradient-to-br from-sky-500/15 to-indigo-900/20 p-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
            Site-selection intelligence
          </h3>
          <ul className="mt-2 space-y-2 text-sm text-white/75">
            <li>Power density vs. water / mechanical limits</li>
            <li>Fiber diversity & latency envelopes</li>
            <li>Landed cost of energy under curtailment regimes</li>
          </ul>
        </div>
      </div>
      <div className="rounded-xl border border-white/10 bg-black/25 p-4 font-mono text-[11px] leading-relaxed text-sky-100/80">
        <span className="text-white/35">$ </span>agent_graph --topology mesh
        --policy bayesian --export twin.json
        <br />
        <span className="text-emerald-300/80">ok</span>
        <span className="text-white/35"> · twin bundle signed</span>
      </div>
    </div>
  );
}
