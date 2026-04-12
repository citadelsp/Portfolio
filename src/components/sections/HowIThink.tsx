"use client";

import { motion } from "framer-motion";

const principles = [
  "I start with the real constraint, not the obvious problem.",
  "I translate ambiguity into experiments — not into endless scope.",
  "I build for practical adoption, not technical novelty for its own sake.",
  "I care about systems that save time, improve decisions, or unlock action.",
];

export function HowIThink() {
  return (
    <section
      id="thinking"
      className="pointer-events-auto relative z-10 bg-white/[0.02] px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-3xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-500">
          How I think
        </p>
        <h2 className="mt-2 text-3xl font-light text-zinc-50 md:text-4xl">
          Judgment you can hire for.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400">
          Skills matter. How you decide under uncertainty matters more.
        </p>
        <ul className="mt-12 space-y-6">
          {principles.map((p, i) => (
            <motion.li
              key={p}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="border-l-2 border-cyan-500/30 pl-6 text-lg font-light leading-relaxed text-zinc-200 md:text-xl"
            >
              {p}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
