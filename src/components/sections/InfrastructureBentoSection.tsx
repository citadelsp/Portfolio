"use client";

import { motion } from "framer-motion";

const card =
  "rounded-2xl border border-gray-800 bg-black/50 p-6 shadow-sm backdrop-blur-md md:p-8";

const ventures = [
  {
    title: "FabricFlow AI",
    subtitle: "Circular Economy & Data",
    problem:
      "Indian textile mills sit on $23B of dead-stock fabric with no access to global EU-compliant recyclers.",
    build:
      "Architected a B2B platform concept that uses Claude 3 (LLMs) to automatically ingest, clean, and grade unstructured, messy inventory spreadsheets, matching local mills with global sustainable fashion buyers.",
  },
  {
    title: "Kim Logistics Park",
    subtitle: "Real Estate & Supply Chain",
    problem:
      "Quick-commerce and 3PL operators in South Gujarat are bottlenecked by legacy, uninsurable warehouses.",
    build:
      "Developed the pre-leasing financial strategy and anchor-tenant acquisition roadmap for a 250,000 sq ft Grade-A, multi-modal warehousing facility featuring multi-temp cold chain and EV fleet charging.",
  },
  {
    title: "Simon Multi-Agent Predictor",
    subtitle: "AI / Machine Learning",
    problem:
      "Universities waste budget on events and initiatives relying on backward-looking surveys.",
    build:
      "Designed a multi-agent simulation engine utilizing 22 specific, data-driven student archetypes (e.g., \"Visa-Constrained International,\" \"Career-Urgent\") to forecast campus turnout and sentiment prior to launch.",
  },
  {
    title: "PODS Predictive Pricing",
    subtitle: "Logistics Data",
    problem:
      "Asset-heavy logistics networks bleed revenue to preventable cancellations.",
    build:
      "Engineered a strategic data model for PODS (Capstone) to identify churn triggers and deploy dynamic pricing interventions to intercept at-risk revenue.",
  },
];

const stack = [
  {
    title: "AI & Engineering",
    body: "Python, Multi-Agent Systems, React/Next.js, LLM Integration (OpenAI/Anthropic APIs), Predictive Analytics.",
  },
  {
    title: "Industrial Operations",
    body: "Supply Chain Optimization, EPR (Extended Producer Responsibility) Compliance, Dead-Stock Liquidation routing.",
  },
  {
    title: "Real Estate & Finance",
    body: "DCF Valuation, Grade-A Pre-Leasing Strategy, Institutional Exit Planning, Cap-Rate Analysis.",
  },
];

export function InfrastructureBentoSection() {
  return (
    <section
      id="ventures"
      className="pointer-events-auto relative z-10 px-6 py-20 md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-6 md:space-y-8">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-50 md:text-3xl">
            Active Projects &amp; Ventures
          </h2>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-5">
          <motion.article
            id="thesis"
            className={`${card} lg:w-[46%] lg:shrink-0`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
          >
            <h3 className="font-display text-2xl font-semibold text-zinc-50 md:text-3xl">
              The Thesis
            </h3>
            <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-zinc-400 md:text-base">
              <p>
                &quot;The next decade of wealth will not be created by building
                another SaaS app. It will be created by bringing artificial
                intelligence to the industries that build the physical world.
              </p>
              <p>
                With an MS in AI in Business from the Simon Business School and
                a foundation in Computer Science, my focus is bridging the gap
                between digital models and hard assets. I build the software
                that acquires data-center land, liquidates millions in
                industrial dead-stock, and optimizes pricing for global
                logistics networks. I am actively executing a roadmap to build a
                multi-billion-rupee holding company across Renewables, Real
                Estate, and Recycling by 2040.&quot;
              </p>
            </div>
          </motion.article>

          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-4 lg:gap-5">
            {ventures.map((v, i) => (
              <motion.article
                key={v.title}
                className={card}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <h3 className="font-display text-lg font-semibold text-zinc-100 md:text-xl">
                  {v.title}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-zinc-500">
                  {v.subtitle}
                </p>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-400">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                      The Problem
                    </p>
                    <p className="mt-1.5">{v.problem}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                      The Build
                    </p>
                    <p className="mt-1.5">{v.build}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.article
          id="skills"
          className={card}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45 }}
        >
          <h3 className="font-display text-2xl font-semibold text-zinc-50 md:text-3xl">
            The Execution Stack
          </h3>
          <ul className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
            {stack.map((s) => (
              <li key={s.title}>
                <p className="text-sm font-semibold text-emerald-400/90">
                  {s.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {s.body}
                </p>
              </li>
            ))}
          </ul>
        </motion.article>
      </div>
    </section>
  );
}
