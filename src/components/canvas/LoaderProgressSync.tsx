"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import { useProgress } from "@react-three/drei";
import { useEffect } from "react";

/** Bridges drei loading progress to React context for DOM LoadingScreen */
export function LoaderProgressSync() {
  const { progress } = useProgress();
  const { setLoaderProgress } = usePortfolio();

  useEffect(() => {
    setLoaderProgress(progress);
  }, [progress, setLoaderProgress]);

  return null;
}
