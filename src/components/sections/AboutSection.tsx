"use client";

import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section
      id="about"
      className="pointer-events-auto relative z-10 border-y border-white/10 px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-3xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-500">
          About
        </p>
        <h2 className="mt-2 text-3xl font-light text-zinc-50 md:text-4xl">
          Trained to build where things are uncertain.
        </h2>
        <motion.div
          className="mt-10 space-y-6 text-[15px] leading-relaxed text-zinc-400 md:text-base"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p>
            My background sits at the intersection of computer science, AI in
            business, and real consulting contexts — with a bias toward{" "}
            <strong className="font-medium text-zinc-300">
              useful systems
            </strong>{" "}
            in environments where requirements are ambiguous and the cost of
            being wrong is real.
          </p>
          <p>
            I&apos;m not optimizing for the most impressive model name. I
            optimize for what can be deployed, tested, and adopted — and for
            decisions that get better when the system is in place.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
