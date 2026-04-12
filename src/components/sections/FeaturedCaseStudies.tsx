"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type CaseBlock = {
  title: string;
  subtitle: string;
  problem: string;
  insight?: string;
  approach?: string;
  built?: string;
  retrieval?: string;
  impact: string;
  tools: string[];
  extra?: string;
};

const cases: CaseBlock[] = [
  {
    title: "AI-powered network management",
    subtitle: "From contact lists to follow-through",
    problem:
      "Follow-up failures across 50+ networking interactions — not for lack of intent.",
    insight:
      "The issue wasn’t contact storage; it was context loss and inconsistent follow-through under time pressure.",
    built:
      "Workflow system with intelligent task orchestration so next actions stay tied to the last interaction.",
    impact: "Roughly 3–4 hours saved per week; fewer dropped opportunities.",
    tools: ["Workflow design", "Task orchestration", "LLM-assisted drafting"],
  },
  {
    title: "RAG-based personal file intelligence",
    subtitle: "300+ documents, one retrieval surface",
    problem:
      "Manual lookup across 300+ academic documents was slow and inconsistent.",
    retrieval:
      "Retrieval architecture for search and explanation across the corpus — not just keyword match.",
    impact: "Roughly 60% reduction in lookup time for recurring queries.",
    tools: ["RAG", "Embeddings", "Chunking + evaluation", "Python"],
  },
  {
    title: "Simon Vision Consulting",
    subtitle: "Client-facing AI strategy",
    problem:
      "Stakeholder requirements were vague, scattered, and shifting across engagements.",
    approach:
      "Led problem framing across 4 client engagements — translating ambiguous needs into structured AI solution directions.",
    built:
      "Roadmaps spanning data readiness, experimentation, and deployment paths — so teams could execute without guesswork.",
    impact:
      "Clear execution paths and experiment priorities instead of open-ended “AI someday” discussions.",
    tools: ["Stakeholder workshops", "AI opportunity framing", "Experiment design"],
  },
  {
    title: "Renewable energy & land feasibility",
    subtitle: "Decision intelligence for investment-oriented evaluation",
    problem:
      "Land and feasibility decisions needed to integrate many signals without drowning in spreadsheets.",
    built:
      "Investment-oriented evaluation using 40+ metrics, dashboards, and decision criteria — built for commercial judgment, not just charts.",
    impact:
      "More defensible, comparable decisions across scenarios — especially where capital and risk are on the line.",
    tools: ["Metrics design", "Dashboards", "Decision criteria", "Domain research"],
  },
];

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
        {label}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-zinc-300">{children}</p>
    </div>
  );
}

export function FeaturedCaseStudies() {
  return (
    <section
      id="featured"
      className="pointer-events-auto relative z-10 px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-500">
          Featured work
        </p>
        <h2 className="mt-2 max-w-3xl text-3xl font-light tracking-tight text-zinc-50 md:text-4xl">
          Case studies — problem, approach, result.
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
          Not a list of duties. How messy situations became structured systems
          and measurable outcomes.
        </p>

        <div className="mt-16 space-y-20">
          {cases.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.03 }}
              className="rounded-2xl border border-white/10 bg-zinc-950/60 p-8 md:p-10"
            >
              <div className="flex flex-col gap-2 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <h3 className="text-xl font-medium text-zinc-100 md:text-2xl">
                    {c.title}
                  </h3>
                  <p className="mt-1 text-sm text-cyan-500/90">{c.subtitle}</p>
                </div>
              </div>
              <div className="mt-8 flex flex-col gap-8">
                <Field label="Problem">{c.problem}</Field>
                {c.insight ? <Field label="Insight">{c.insight}</Field> : null}
                {c.approach ? <Field label="Approach">{c.approach}</Field> : null}
                {c.retrieval ? (
                  <Field label="What we built">{c.retrieval}</Field>
                ) : null}
                {c.built ? <Field label="Built">{c.built}</Field> : null}
                <Field label="Impact">{c.impact}</Field>
              </div>
              <div className="mt-8 flex flex-wrap gap-2 border-t border-white/10 pt-6">
                <span className="text-[10px] uppercase tracking-wider text-zinc-600">
                  Tools:
                </span>
                {c.tools.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-zinc-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
