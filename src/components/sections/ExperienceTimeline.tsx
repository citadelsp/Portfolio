"use client";

import { motion } from "framer-motion";

type Role = {
  role: string;
  org: string;
  dates: string;
  owned: string;
  outcomes: string[];
};

const roles: Role[] = [
  {
    role: "AI consulting & delivery",
    org: "Simon Vision Consulting",
    dates: "Simon Business School · client engagements",
    owned:
      "Owned problem framing end-to-end — from first conversation to experiment and roadmap — so clients could act, not just discuss.",
    outcomes: [
      "Structured ambiguous asks into testable AI directions across multiple engagements.",
      "Aligned technical options with stakeholder constraints and timelines.",
      "Made tradeoffs explicit: data, risk, and deployment path.",
    ],
  },
  {
    role: "Operations & execution",
    org: "Chirag Enterprise",
    dates: "Prior role",
    owned:
      "Ran day-to-day operational and execution-heavy work where reliability and follow-through mattered as much as strategy.",
    outcomes: [
      "Reduced friction in recurring workflows through clearer ownership and process.",
      "Improved coordination across stakeholders under tight deadlines.",
    ],
  },
  {
    role: "Customer-facing delivery",
    org: "The Boulevard",
    dates: "Prior role",
    owned:
      "Worked in environments where customer experience and consistent execution were the product — not a slide deck.",
    outcomes: [
      "Balanced speed and quality in high-touch service contexts.",
      "Translated feedback into concrete operational adjustments.",
    ],
  },
  {
    role: "Training & quality",
    org: "Outlier",
    dates: "Prior role",
    owned:
      "Contributed to training and quality systems where clarity and consistency scale beyond a single person.",
    outcomes: [
      "Supported standards that made work repeatable and reviewable.",
    ],
  },
];

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="pointer-events-auto relative z-10 border-t border-white/10 px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-3xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-500">
          Experience
        </p>
        <h2 className="mt-2 text-3xl font-light text-zinc-50 md:text-4xl">
          Roles, ownership, outcomes.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400">
          Not a dump of bullet points — what I owned and what changed.
        </p>

        <ol className="relative mt-16 space-y-20 border-l border-white/10 pl-8 md:pl-10">
          {roles.map((r, i) => (
            <motion.li
              key={r.org}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.04, duration: 0.45 }}
              className="relative"
            >
              <span className="absolute -left-[33px] top-1.5 h-1.5 w-1.5 rounded-full bg-cyan-500/80 md:-left-[41px]" />
              <p className="text-lg font-medium text-zinc-100">{r.role}</p>
              <p className="mt-1 text-sm text-zinc-500">
                {r.org} · {r.dates}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                {r.owned}
              </p>
              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                What changed
              </p>
              <ul className="mt-3 space-y-2">
                {r.outcomes.map((o, j) => (
                  <li
                    key={`${r.org}-${j}`}
                    className="flex gap-2 text-sm leading-relaxed text-zinc-400"
                  >
                    <span className="text-cyan-500/60">—</span>
                    {o}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
