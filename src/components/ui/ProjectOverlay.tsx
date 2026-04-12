"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import { displayProjects } from "@/lib/fallbackProjects";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo } from "react";

export function ProjectOverlay() {
  const { projects, selectedId, setSelectedId } = usePortfolio();
  const list = useMemo(() => displayProjects(projects), [projects]);
  const project = list.find((p) => p.id === selectedId);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="pointer-events-auto fixed inset-0 z-[90] flex items-end justify-center p-4 md:items-center md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <motion.button
            type="button"
            aria-label="Close project"
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedId(null)}
          />
          <motion.article
            className="relative z-10 max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-zinc-950/95 p-6 shadow-2xl md:p-10"
            initial={{ y: 36, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            role="dialog"
            aria-modal="true"
          >
            <h2 className="text-xl font-semibold tracking-tight text-zinc-50 md:text-2xl">
              {project.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-base">
              {project.description}
            </p>
            {project.tech.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-cyan-200/90"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-6 font-mono text-[10px] text-zinc-600">
              Source: {project.sourceZip}
            </p>
            <p className="mt-3 text-[11px] text-zinc-500">
              Portfolio · Shubham Patel
            </p>
            <button
              type="button"
              className="mt-8 w-full rounded-xl border border-white/15 bg-white/5 py-3 text-sm text-zinc-200 transition hover:bg-white/10"
              onClick={() => setSelectedId(null)}
            >
              Close
            </button>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
