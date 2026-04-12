"use client";

import { MODULES } from "@/components/webos/moduleConfig";
import { useWebOS } from "@/components/webos/WebOSContext";
import { motion } from "framer-motion";

export function ControlDock() {
  const { openWindow, isOpen, openIds } = useWebOS();

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5000] flex justify-center pb-5 pt-10">
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 380, damping: 32, delay: 0.08 }}
        className="pointer-events-auto flex items-center gap-2 rounded-2xl border border-white/[0.12] bg-white/[0.07] px-3 py-2 shadow-[0_18px_60px_-18px_rgba(0,0,0,0.85)] backdrop-blur-2xl ring-1 ring-white/[0.05]"
      >
        {MODULES.map((m) => {
          const visible = isOpen(m.id);
          const running = openIds.has(m.id);

          return (
            <button
              key={m.id}
              type="button"
              title={m.title}
              onClick={() => openWindow(m.id)}
              className="relative flex flex-col items-center gap-1 rounded-xl px-1.5 py-1 transition hover:bg-white/[0.06]"
            >
              <div
                className={`relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br ${m.accent} shadow-inner`}
              >
                <span className="font-mono text-[10px] font-semibold tracking-tight text-white/90">
                  {m.dockLabel.slice(0, 2).toUpperCase()}
                </span>
                {running ? (
                  <span
                    className={`absolute -bottom-0.5 h-0.5 w-5 rounded-full ${visible ? "bg-white/75" : "bg-amber-300/60"}`}
                  />
                ) : null}
              </div>
              <span className="max-w-[64px] truncate font-mono text-[9px] uppercase tracking-[0.14em] text-white/40">
                {m.dockLabel}
              </span>
            </button>
          );
        })}
        <div className="mx-1 h-9 w-px bg-white/10" aria-hidden />
        <a
          href="/classic"
          className="rounded-xl px-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45 transition hover:bg-white/[0.06] hover:text-white/75"
        >
          Legacy
          <br />
          view
        </a>
      </motion.div>
    </div>
  );
}
