"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import { useEffect } from "react";

/** Loads `/data/projects.json` into context for the Project library section + 3D nodes */
export function ProjectsLoader() {
  const { setProjects } = usePortfolio();

  useEffect(() => {
    let cancelled = false;
    fetch("/data/projects.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data?.projects || !Array.isArray(data.projects)) return;
        setProjects(data.projects);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [setProjects]);

  return null;
}
