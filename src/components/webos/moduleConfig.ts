import type { ModuleDef } from "@/components/webos/types";

export const MODULES: ModuleDef[] = [
  {
    id: "land",
    title: "Land_Acquisition.exe",
    dockLabel: "Land",
    accent: "from-amber-500/30 to-stone-600/40",
    defaultSize: { width: 520, height: 420 },
    defaultPosition: { x: 48, y: 56 },
  },
  {
    id: "grid",
    title: "Grid_Capacity",
    dockLabel: "Grid",
    accent: "from-yellow-400/25 to-orange-600/35",
    defaultSize: { width: 540, height: 440 },
    defaultPosition: { x: 120, y: 88 },
  },
  {
    id: "circular",
    title: "Circular_Supply",
    dockLabel: "Circular",
    accent: "from-emerald-400/25 to-teal-700/35",
    defaultSize: { width: 520, height: 420 },
    defaultPosition: { x: 200, y: 72 },
  },
  {
    id: "compute",
    title: "Compute_Infra",
    dockLabel: "Compute",
    accent: "from-sky-400/30 to-indigo-700/40",
    defaultSize: { width: 560, height: 460 },
    defaultPosition: { x: 280, y: 100 },
  },
  {
    id: "chief",
    title: "Chief_Executive",
    dockLabel: "Executive",
    accent: "from-slate-300/20 to-zinc-700/40",
    defaultSize: { width: 480, height: 520 },
    defaultPosition: { x: 360, y: 64 },
  },
  {
    id: "library",
    title: "Portfolio_Library",
    dockLabel: "Library",
    accent: "from-violet-400/25 to-fuchsia-800/35",
    defaultSize: { width: 640, height: 480 },
    defaultPosition: { x: 100, y: 140 },
  },
];
