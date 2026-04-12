"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import { displayProjects } from "@/lib/fallbackProjects";
import { motion } from "framer-motion";
import { useMemo } from "react";

/**
 * Full project list from `public/data/projects.json` (via ProjectsLoader).
 * Featured case studies above are narrative; this section is your catalog of builds.
 */
export function ProjectLibrarySection() {
  const { projects, setSelectedId } = usePortfolio();
  const list = useMemo(() => displayProjects(projects), [projects]);

  return (
    <section
      id="projects"
      className="pointer-events-auto relative z-10 border-y border-white/10 bg-[#06060c]/80 px-6 py-24 backdrop-blur-sm md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-500">
          Project library
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-light tracking-tight text-zinc-50 md:text-4xl">
          Builds, systems, and experiments
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
          Everything you&apos;ve indexed in your portfolio dataset — the same
          set also drives the 3D nodes. Click a card for the full description.
        </p>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((p, i) => (
            <motion.li
              key={p.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: Math.min(i * 0.02, 0.3), duration: 0.4 }}
            >
              <button
                type="button"
                onClick={() => setSelectedId(p.id)}
                className="group flex h-full w-full flex-col rounded-2xl border border-white/10 bg-zinc-950/70 p-6 text-left transition hover:border-cyan-500/35 hover:bg-zinc-900/80"
              >
                <span className="font-medium text-zinc-100 group-hover:text-cyan-200">
                  {p.title}
                </span>
                <p className="mt-3 line-clamp-4 flex-1 text-sm leading-relaxed text-zinc-500">
                  {p.description}
                </p>
                {p.tech.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tech.slice(0, 6).map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[10px] text-zinc-500"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
                <span className="mt-4 text-[11px] text-cyan-500/80">
                  Open detail →
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
