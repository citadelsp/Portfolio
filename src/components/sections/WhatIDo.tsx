"use client";

import { motion } from "framer-motion";

const pillars = [
  {
    title: "AI strategy",
    body: "Framing ambiguous business problems into structured AI opportunities — roadmaps that connect data, experimentation, and deployment.",
  },
  {
    title: "Rapid prototyping",
    body: "Building testable systems, workflows, and experiments quickly — so teams can learn before they over-invest.",
  },
  {
    title: "Market & product insight",
    body: "Using research, user context, and constraints to guide product direction — not slides for their own sake.",
  },
];

export function WhatIDo() {
  return (
    <section
      id="what-i-do"
      className="pointer-events-auto relative z-10 px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-500">
          What I actually do
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-light tracking-tight text-zinc-50 md:text-4xl">
          Breadth, turned into a coherent story.
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="rounded-2xl border border-white/10 bg-zinc-950/50 p-8"
            >
              <h3 className="text-lg font-medium text-zinc-100">{p.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                {p.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
