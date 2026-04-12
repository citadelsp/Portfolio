"use client";

import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <header
      id="hero"
      className="pointer-events-auto relative z-10 flex min-h-[100dvh] flex-col justify-end px-6 pb-20 pt-24 md:px-12 md:pb-28 md:pt-32"
    >
      {/* Readability over WebGL */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050508]/95 via-[#050508]/85 to-[#050508]/55"
        aria-hidden
      />
      <div className="relative mx-auto w-full max-w-4xl">
        <motion.p
          className="text-[11px] font-medium uppercase tracking-[0.28em] text-cyan-500/90"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Founder–operator · AI strategy &amp; systems
        </motion.p>
        <motion.h1
          className="mt-4 text-4xl font-light tracking-tight text-zinc-50 md:text-6xl md:leading-[1.08]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
        >
          Shubham Patel
        </motion.h1>
        <motion.p
          className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-200 md:text-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.12, duration: 0.5 }}
        >
          AI strategist and builder focused on turning ambiguous business problems
          into deployable AI products, experiments, and workflows.
        </motion.p>
        <motion.div
          className="mt-5 max-w-2xl space-y-2 text-sm leading-relaxed text-zinc-400 md:text-[15px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.18, duration: 0.5 }}
        >
          <p>MS in AI in Business at Simon Business School.</p>
          <p>
            Experience across AI consulting, experimentation, market research,
            and decision support — building practical systems in ambiguous
            environments.
          </p>
        </motion.div>
        <motion.div
          className="mt-10 flex flex-wrap gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.5 }}
        >
          <a
            href="#featured"
            className="rounded-full bg-cyan-500/90 px-7 py-3 text-sm font-medium text-[#050508] transition hover:bg-cyan-400"
          >
            Case studies
          </a>
          <a
            href="#projects"
            className="rounded-full border border-white/25 bg-white/10 px-7 py-3 text-sm font-medium text-zinc-100 transition hover:border-cyan-400/40 hover:bg-white/15"
          >
            All projects
          </a>
          <a
            href="#credentials"
            className="rounded-full border border-white/20 bg-white/5 px-7 py-3 text-sm font-medium text-zinc-100 transition hover:border-white/35 hover:bg-white/10"
          >
            Download resume
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/10 px-7 py-3 text-sm text-zinc-300 transition hover:border-zinc-500"
          >
            Contact me
          </a>
        </motion.div>
        <motion.p
          className="mt-10 max-w-3xl border-t border-white/10 pt-8 text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-500 md:text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.5 }}
        >
          AI consulting · Product thinking · Rapid prototyping · Market
          research · Early-stage execution
        </motion.p>
      </div>
    </header>
  );
}
