"use client";

import { motion } from "framer-motion";

const buckets = [
  {
    title: "AI & systems",
    items: [
      "Generative AI",
      "LLM workflows",
      "RAG",
      "Fine-tuning",
      "Prompt engineering",
      "AI orchestration frameworks",
    ],
  },
  {
    title: "Product & experimentation",
    items: [
      "Rapid prototyping",
      "A/B testing",
      "User-centered iteration",
      "Workflow design",
      "Experimentation strategy",
    ],
  },
  {
    title: "Business & analysis",
    items: [
      "Market research",
      "Decision modeling",
      "Technical reporting",
      "Stakeholder communication",
      "Feasibility analysis",
    ],
  },
];

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="pointer-events-auto relative z-10 px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-500">
          Skills
        </p>
        <h2 className="mt-2 text-3xl font-light text-zinc-50 md:text-4xl">
          Layered — not a tag cloud.
        </h2>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {buckets.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
            >
              <h3 className="text-sm font-medium text-cyan-300/90">{b.title}</h3>
              <ul className="mt-5 space-y-2">
                {b.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm leading-relaxed text-zinc-400"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
