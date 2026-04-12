"use client";

import type { WindowId } from "@/components/webos/types";
import { useWebOS } from "@/components/webos/WebOSContext";
import { useEffect, useState } from "react";

type ProjectRow = {
  id: string;
  title?: string;
  description?: string;
};

export function PortfolioLibraryApp() {
  const { openWindow } = useWebOS();
  const [rows, setRows] = useState<ProjectRow[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    fetch("/data/projects.json")
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<{ projects?: ProjectRow[] }>;
      })
      .then((data) => {
        if (cancelled) return;
        setRows(data.projects ?? []);
        setStatus("idle");
      })
      .catch(() => {
        if (cancelled) return;
        setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const hintOtherModules: { label: string; id: WindowId }[] = [
    { label: "Land_Acquisition.exe", id: "land" },
    { label: "Grid_Capacity", id: "grid" },
    { label: "Circular_Supply", id: "circular" },
    { label: "Compute_Infra", id: "compute" },
    { label: "Chief_Executive", id: "chief" },
  ];

  return (
    <div className="space-y-4 p-5 text-white/85">
      <header className="border-b border-white/10 pb-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/45">
          Asset registry · synced
        </p>
        <h2 className="mt-1 text-lg font-semibold tracking-tight text-white">
          Portfolio_Library
        </h2>
        <p className="mt-2 text-sm text-white/65">
          Generated index from{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px]">
            /data/projects.json
          </code>
          . Deep-dive modules open as dedicated twin panes.
        </p>
      </header>
      <div className="flex flex-wrap gap-2">
        {hintOtherModules.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => openWindow(m.id)}
            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/70 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
          >
            Open {m.label}
          </button>
        ))}
      </div>
      <div className="overflow-hidden rounded-xl border border-white/10">
        <div className="grid grid-cols-[1.2fr_2fr] gap-2 border-b border-white/10 bg-white/[0.04] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
          <span>Slug</span>
          <span>Summary</span>
        </div>
        <div className="max-h-64 overflow-auto">
          {status === "loading" ? (
            <p className="p-4 font-mono text-xs text-white/50">Loading…</p>
          ) : null}
          {status === "error" ? (
            <p className="p-4 text-sm text-rose-200/90">
              Could not load projects.json. Run{" "}
              <code className="rounded bg-white/10 px-1 font-mono text-[11px]">
                npm run generate:projects
              </code>{" "}
              if the file is missing.
            </p>
          ) : null}
          {status !== "loading" && status !== "error" && rows.length === 0 ? (
            <p className="p-4 text-sm text-white/55">No projects found.</p>
          ) : null}
          {rows.map((p) => (
            <div
              key={p.id}
              className="grid grid-cols-[1.2fr_2fr] gap-2 border-b border-white/5 px-3 py-2.5 text-sm last:border-b-0"
            >
              <span className="font-mono text-xs text-sky-200/85">{p.id}</span>
              <span className="text-white/70">
                {p.description || p.title || "—"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
