"use client";

import { motion } from "framer-motion";

export function ScrollHint() {
  return (
    <motion.p
      className="pointer-events-none fixed bottom-8 right-6 z-20 max-w-[14rem] text-right text-[10px] leading-relaxed text-zinc-500 md:right-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 0.6 }}
    >
      Scroll the page — the 3D scene tracks your progress. Case studies
      are the main story; the tunnel adds depth, not noise.
    </motion.p>
  );
}
