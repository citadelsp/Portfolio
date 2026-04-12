"use client";

import { motion } from "framer-motion";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="pointer-events-auto relative z-10 px-6 pb-32 pt-20 md:px-12 md:pb-40 md:pt-28"
    >
      <div className="mx-auto max-w-2xl text-center">
        <motion.h2
          className="text-3xl font-light tracking-tight text-zinc-50 md:text-4xl"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          Let&apos;s build something useful.
        </motion.h2>
        <p className="mt-6 text-sm leading-relaxed text-zinc-400 md:text-base">
          Interested in AI strategy, prototyping, early-stage product work, and
          problem-first innovation — especially where the problem is messy and
          the stakes are real.
        </p>
        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="mailto:shubham.patel@example.com?subject=Portfolio%20%E2%80%94%20conversation"
            className="rounded-full bg-cyan-500/90 px-8 py-3 text-sm font-medium text-[#050508] transition hover:bg-cyan-400"
          >
            Email
          </a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/20 px-8 py-3 text-sm text-zinc-200 transition hover:border-white/40"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/citadelsp"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/10 px-8 py-3 text-sm text-zinc-400 transition hover:text-zinc-200"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
