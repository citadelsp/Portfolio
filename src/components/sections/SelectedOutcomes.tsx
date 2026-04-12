"use client";

import { motion } from "framer-motion";

const outcomes = [
  { stat: "4+", label: "client AI engagements shaped" },
  { stat: "40+", label: "land feasibility metrics analyzed" },
  { stat: "50+", label: "networking interactions systemized" },
  { stat: "300+", label: "documents indexed for retrieval" },
  { stat: "~30%", label: "bio-waste efficiency improvement supported" },
];

export function SelectedOutcomes() {
  return (
    <section
      id="outcomes"
      className="pointer-events-auto relative z-10 border-y border-white/10 bg-[#06060c]/90 px-6 py-14 backdrop-blur-sm md:px-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-500">
          Selected outcomes
        </p>
        <p className="mt-2 text-lg font-light text-zinc-200 md:text-xl">
          Proof over posture — measurable work across consulting, systems, and
          research.
        </p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {outcomes.map((o, i) => (
            <motion.li
              key={o.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-5"
            >
              <p className="text-2xl font-light tabular-nums text-cyan-400/95">
                {o.stat}
              </p>
              <p className="mt-2 text-[13px] leading-snug text-zinc-400">
                {o.label}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
