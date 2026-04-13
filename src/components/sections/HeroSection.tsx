"use client";

import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <header
      id="hero"
      className="pointer-events-auto relative z-10 flex min-h-[100dvh] flex-col justify-end px-6 pb-20 pt-24 md:px-12 md:pb-28 md:pt-32"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030406]/88 via-[#030406]/55 to-transparent"
        aria-hidden
      />
      <div className="relative mx-auto w-full max-w-5xl">
        <motion.p
          className="text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-400 md:text-xs"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          🟢 System status: Deploying B2B infrastructure
        </motion.p>
        <motion.h1
          className="font-display mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-zinc-50 sm:text-5xl md:text-7xl lg:text-8xl"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
        >
          Building the AI Layer for the Physical World.
        </motion.h1>
        <motion.p
          className="mt-8 max-w-3xl text-base leading-relaxed text-zinc-400 md:text-lg md:leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.12, duration: 0.5 }}
        >
          I am Shubham Patel. I engineer predictive data systems and multi-agent
          AI to solve bottlenecks in Heavy Industry, Commercial Real Estate,
          Renewables, and Circular Supply Chains.
        </motion.p>
        <motion.div
          className="mt-10 flex flex-wrap gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.22, duration: 0.5 }}
        >
          <a
            href="#ventures"
            className="rounded-full bg-emerald-400 px-7 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300"
          >
            View Active Ventures
          </a>
          <a
            href="#thesis"
            className="rounded-full border border-gray-800 bg-black/50 px-7 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-md transition hover:border-zinc-600 hover:bg-black/60"
          >
            Read My 2040 Thesis
          </a>
        </motion.div>
      </div>
    </header>
  );
}
