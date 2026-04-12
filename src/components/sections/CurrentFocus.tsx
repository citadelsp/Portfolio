"use client";

import { motion } from "framer-motion";

const bullets = [
  "AI workflow design",
  "Decision-support systems",
  "Retrieval-based interfaces",
  "Early-stage product experimentation",
  "Business-facing AI strategy",
];

export function CurrentFocus() {
  return (
    <section
      id="focus"
      className="pointer-events-auto relative z-10 border-y border-white/10 bg-white/[0.02] px-6 py-20 md:px-12 md:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-500">
          Current focus
        </p>
        <h2 className="mt-2 text-2xl font-light text-zinc-50 md:text-3xl">
          Where I&apos;m spending attention right now
        </h2>
        <ul className="mt-8 space-y-3">
          {bullets.map((b, i) => (
            <motion.li
              key={b}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
              className="flex items-start gap-3 text-zinc-300"
            >
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-500/80" />
              <span className="text-[15px] leading-relaxed">{b}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
