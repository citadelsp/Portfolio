"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const MIN_MS = 400;
const HARD_MAX_MS = 2800;

export function LoadingScreen() {
  const { loaderProgress } = usePortfolio();
  const [visible, setVisible] = useState(true);
  const started = useRef<number | null>(null);

  useEffect(() => {
    started.current = Date.now();
  }, []);

  useEffect(() => {
    if (loaderProgress < 1) return;
    const start = started.current ?? Date.now();
    const elapsed = Date.now() - start;
    const extra = Math.max(0, MIN_MS - elapsed);
    const t = window.setTimeout(() => setVisible(false), extra + 400);
    return () => window.clearTimeout(t);
  }, [loaderProgress]);

  useEffect(() => {
    const t = window.setTimeout(() => setVisible(false), HARD_MAX_MS);
    return () => window.clearTimeout(t);
  }, []);

  const pct = Math.min(100, Math.round(loaderProgress * 100));

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030306]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55 }}
        >
          <p className="mb-6 text-[11px] font-medium tracking-[0.45em] text-zinc-500">
            LOADING
          </p>
          <div className="h-1 w-52 max-w-[80vw] overflow-hidden rounded-full bg-zinc-800/90">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500"
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ type: "tween", duration: 0.2 }}
            />
          </div>
          <p className="mt-4 font-mono text-xs text-zinc-600">{pct}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
