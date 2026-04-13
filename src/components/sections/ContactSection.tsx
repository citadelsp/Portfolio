"use client";

import { motion } from "framer-motion";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="pointer-events-auto relative z-10 border-t border-gray-800 px-6 pb-32 pt-20 md:px-12 md:pb-40 md:pt-28"
    >
      <div className="mx-auto max-w-2xl rounded-2xl border border-gray-800 bg-black/50 p-8 text-center shadow-sm backdrop-blur-md md:p-12">
        <motion.h2
          className="font-display text-3xl font-semibold tracking-tight text-zinc-50 md:text-4xl md:leading-tight"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          Let&apos;s Build the Future of Infrastructure.
        </motion.h2>
        <p className="mt-6 text-sm leading-relaxed text-zinc-400 md:text-base">
          Whether it&apos;s an AI automation wedge, a renewable energy
          site-selection, or a commercial real estate play—if it involves
          high-leverage physical assets, I want to talk about it.
        </p>
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
          <a
            href="mailto:shubhamkicks@gmail.com"
            className="w-full rounded-full bg-emerald-400 px-8 py-3 text-center text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300 sm:w-auto"
          >
            Email
          </a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full border border-gray-700 bg-black/40 px-8 py-3 text-center text-sm font-medium text-zinc-100 backdrop-blur-md transition hover:border-zinc-500 sm:w-auto"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
