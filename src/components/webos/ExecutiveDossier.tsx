"use client";

import type { WindowId } from "@/components/webos/types";
import { motion } from "framer-motion";

const MAIL_HREF =
  "mailto:shubham.patel@example.com?subject=Portfolio%20%E2%80%94%20conversation";
const LINKEDIN_HREF = "https://www.linkedin.com/";
const GITHUB_HREF = "https://github.com/citadelsp";

const metrics = [
  { label: "Training signal", value: "MS, AI in Business", sub: "Simon · Rochester" },
  { label: "Operating stack", value: "4 lenses", sub: "Land · Grid · Materials · Compute" },
  { label: "Engagement", value: "Build + advise", sub: "From diligence to shipped systems" },
] as const;

function CtaRow({ className }: { className?: string }) {
  return (
    <div
      className={
        className ??
        "mt-5 flex flex-wrap items-center justify-center gap-2 sm:justify-start"
      }
    >
      <a
        href={MAIL_HREF}
        className="rounded-lg border border-cyan-400/35 bg-cyan-500/15 px-4 py-2 text-center font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-cyan-100 transition hover:border-cyan-300/50 hover:bg-cyan-500/25"
      >
        Email
      </a>
      <a
        href={LINKEDIN_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-lg border border-white/15 bg-white/[0.06] px-4 py-2 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-white/80 transition hover:border-white/25 hover:bg-white/[0.1]"
      >
        LinkedIn
      </a>
      <a
        href={GITHUB_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-white/65 transition hover:border-white/25 hover:text-white/90"
      >
        GitHub
      </a>
      <a
        href="/resume.pdf"
        download
        className="rounded-lg border border-white/15 bg-transparent px-4 py-2 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-white/55 transition hover:border-white/25 hover:text-white/85"
      >
        Resume (PDF)
      </a>
      <a
        href="/classic#contact"
        className="rounded-lg border border-white/10 px-4 py-2 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-white/45 transition hover:border-white/20 hover:text-white/75"
      >
        Classic portfolio
      </a>
    </div>
  );
}

/** Pinned to the WebOS home canvas — primary narrative, metrics, CTAs. */
export function ExecutiveDossierHome({
  onOpenWindow,
}: {
  onOpenWindow: (id: WindowId) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-auto w-full max-w-3xl rounded-2xl border border-white/[0.12] bg-black/35 px-5 py-5 shadow-[0_20px_70px_-24px_rgba(0,0,0,0.85)] backdrop-blur-2xl ring-1 ring-white/[0.06] sm:px-7 sm:py-6"
    >
      <p className="text-center font-mono text-[10px] uppercase tracking-[0.28em] text-white/45 sm:text-left">
        Executive dossier
      </p>
      <h1 className="mt-2 text-center text-2xl font-semibold tracking-tight text-white sm:text-left">
        Shubham Patel
      </h1>
      <p className="mt-3 text-center text-sm leading-relaxed text-white/72 sm:text-left">
        Founder-operator working across physical infrastructure: land, electrons,
        materials, and compute. This interface is a deliberate digital twin of how
        those systems connect in the real world — so capital, compliance, and
        construction decisions share one instrumented surface.
      </p>
      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-3"
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
              {m.label}
            </p>
            <p className="mt-1.5 text-sm font-medium text-white/95">{m.value}</p>
            <p className="mt-0.5 text-[11px] leading-snug text-white/50">{m.sub}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 border-t border-white/[0.08] pt-5">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-white/40 sm:text-left">
          Education
        </p>
        <p className="mt-2 text-center text-sm leading-relaxed text-white/78 sm:text-left">
          <span className="text-white">MS in AI in Business</span>, Simon Business
          School, University of Rochester — decision systems, stakeholder
          governance, and deploying models where{" "}
          <span className="whitespace-nowrap">P&L</span>, regulation, and
          operations actually meet.
        </p>
        <p className="mt-4 text-center text-xs font-semibold uppercase tracking-[0.18em] text-white/40 sm:text-left">
          Operating thesis
        </p>
        <p className="mt-2 text-center text-sm leading-relaxed text-white/78 sm:text-left">
          Treat every project as an instrumented asset: entitlements, grid, supply
          chain, and software telemetry should resolve to one decision surface —
          the same philosophy that shaped this portfolio OS.
        </p>
      </div>
      <CtaRow />
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 border-t border-white/[0.06] pt-4 sm:justify-start">
        <button
          type="button"
          onClick={() => onOpenWindow("chief")}
          className="rounded-lg border border-white/12 bg-white/[0.05] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/65 transition hover:border-white/22 hover:bg-white/[0.09] hover:text-white"
        >
          Chief_Executive (expanded)
        </button>
        <button
          type="button"
          onClick={() => onOpenWindow("library")}
          className="rounded-lg border border-white/12 bg-white/[0.05] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/65 transition hover:border-white/22 hover:bg-white/[0.09] hover:text-white"
        >
          Portfolio_Library
        </button>
      </div>
    </motion.div>
  );
}

/** Full editorial pane inside the Chief_Executive glass window. */
export function ExecutiveDossierFull({
  onOpenWindow,
}: {
  onOpenWindow?: (id: WindowId) => void;
}) {
  return (
    <article className="space-y-5 p-6 text-white/88">
      <header className="space-y-2 border-b border-white/10 pb-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/45">
          Executive dossier
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Shubham Patel
        </h1>
        <p className="max-w-prose text-sm leading-relaxed text-white/72">
          Founder-operator working across physical infrastructure: land, electrons,
          materials, and compute. This interface is a deliberate digital twin of how
          those systems connect in the real world — so capital, compliance, and
          construction decisions share one instrumented surface.
        </p>
      </header>
      <section className="grid gap-3 sm:grid-cols-3">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-3"
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
              {m.label}
            </p>
            <p className="mt-1.5 text-sm font-medium text-white/95">{m.value}</p>
            <p className="mt-0.5 text-[11px] text-white/50">{m.sub}</p>
          </div>
        ))}
      </section>
      <section className="space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
          Education
        </h2>
        <p className="text-sm leading-relaxed text-white/78">
          <span className="text-white">MS in AI in Business</span>, Simon Business
          School, University of Rochester. Focus on translating machine
          intelligence into capital deployment, operating constraints, and
          governance — where models have to survive audits, counterparties, and
          field reality, not just offline metrics.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
          Operating thesis
        </h2>
        <p className="text-sm leading-relaxed text-white/78">
          Treat every project as an instrumented asset: entitlements, grid, supply
          chain, and software telemetry should resolve to one decision surface —
          the same philosophy that shaped this portfolio OS.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
          Outcomes I optimize for
        </h2>
        <ul className="list-inside list-disc space-y-1.5 text-sm text-white/75">
          <li>Faster clarity under uncertainty (diligence, interconnection, offtake)</li>
          <li>Lower rework between disciplines (legal, engineering, finance, ops)</li>
          <li>Interfaces people actually use — including this twin-style portfolio</li>
        </ul>
      </section>
      {onOpenWindow ? (
        <section className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
            Twin modules
          </h2>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["land", "Land_Acquisition"],
                ["grid", "Grid_Capacity"],
                ["circular", "Circular_Supply"],
                ["compute", "Compute_Infra"],
                ["library", "Portfolio_Library"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => onOpenWindow(id)}
                className="rounded-lg border border-white/12 bg-white/[0.05] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/65 transition hover:border-white/22 hover:bg-white/[0.09] hover:text-white"
              >
                {label}
              </button>
            ))}
          </div>
        </section>
      ) : null}
      <footer className="border-t border-white/10 pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
          Contact
        </p>
        <CtaRow className="mt-3 flex flex-wrap gap-2" />
      </footer>
    </article>
  );
}
