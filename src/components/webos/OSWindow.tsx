"use client";

import type { ModuleDef } from "@/components/webos/types";
import { useWebOS } from "@/components/webos/WebOSContext";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Rnd } from "react-rnd";

type OSWindowProps = {
  module: ModuleDef;
  minimized: boolean;
  children: ReactNode;
};

export function OSWindow({ module, minimized, children }: OSWindowProps) {
  const { closeWindow, minimizeWindow, focusWindow, getZ } = useWebOS();
  const z = getZ(module.id);

  return (
    <Rnd
      default={{
        x: module.defaultPosition.x,
        y: module.defaultPosition.y,
        width: module.defaultSize.width,
        height: module.defaultSize.height,
      }}
      minWidth={320}
      minHeight={240}
      bounds="parent"
      dragHandleClassName="os-drag-handle"
      onDragStart={() => focusWindow(module.id)}
      onResizeStart={() => focusWindow(module.id)}
      onMouseDown={() => {
        if (!minimized) focusWindow(module.id);
      }}
      style={{
        zIndex: minimized ? -1 : z,
        opacity: minimized ? 0 : 1,
        pointerEvents: minimized ? "none" : "auto",
      }}
      className="group"
      disableDragging={minimized}
      enableResizing={
        minimized
          ? false
          : {
              top: true,
              right: true,
              bottom: true,
              left: true,
              topRight: true,
              bottomRight: true,
              bottomLeft: true,
              topLeft: true,
            }
      }
    >
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.97, y: 10 }}
        animate={{
          opacity: minimized ? 0 : 1,
          scale: minimized ? 0.96 : 1,
          y: minimized ? 10 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 420,
          damping: 34,
          mass: 0.55,
        }}
        className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-white/[0.14] bg-white/[0.06] shadow-[0_24px_80px_-20px_rgba(0,0,0,0.75)] backdrop-blur-2xl ring-1 ring-white/[0.06]"
      >
        <header className="os-drag-handle flex shrink-0 cursor-grab select-none items-center gap-3 border-b border-white/[0.08] bg-white/[0.04] px-3 py-2 active:cursor-grabbing">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Close window"
              className="flex h-6 w-6 items-center justify-center rounded-md border border-white/10 bg-white/[0.06] text-[10px] font-medium text-white/70 transition hover:bg-rose-500/25 hover:text-white"
              onClick={(e) => {
                e.stopPropagation();
                closeWindow(module.id);
              }}
            >
              ×
            </button>
            <button
              type="button"
              aria-label="Minimize window"
              className="flex h-6 w-6 items-center justify-center rounded-md border border-white/10 bg-white/[0.06] text-[10px] font-medium text-white/70 transition hover:bg-white/15 hover:text-white"
              onClick={(e) => {
                e.stopPropagation();
                minimizeWindow(module.id);
              }}
            >
              −
            </button>
          </div>
          <div className="min-w-0 flex-1 text-center">
            <p className="truncate font-mono text-[11px] tracking-[0.18em] text-white/55">
              {module.title}
            </p>
          </div>
          <div className="w-[52px] shrink-0 flex justify-end">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/50 ring-1 ring-emerald-300/30" />
          </div>
        </header>
        <div className="min-h-0 flex-1 overflow-auto overscroll-contain">
          {children}
        </div>
      </motion.div>
    </Rnd>
  );
}
