"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type PortfolioProject = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  sourceZip: string;
  links: { repo: string | null };
};

type PortfolioContextValue = {
  projects: PortfolioProject[];
  setProjects: (p: PortfolioProject[]) => void;
  scrollProgress: number;
  setScrollProgress: (n: number) => void;
  scrollProgressRef: React.MutableRefObject<number>;
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
  hoveredId: string | null;
  setHoveredId: (id: string | null) => void;
  loaderProgress: number;
  setLoaderProgress: (n: number) => void;
};

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const scrollProgressRef = useRef(0);
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [scrollProgress, setScrollProgressState] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [loaderProgress, setLoaderProgress] = useState(0);

  const setScrollProgress = useCallback((n: number) => {
    scrollProgressRef.current = n;
    setScrollProgressState(n);
  }, []);

  const value = useMemo(
    () => ({
      projects,
      setProjects,
      scrollProgress,
      setScrollProgress,
      scrollProgressRef,
      selectedId,
      setSelectedId,
      hoveredId,
      setHoveredId,
      loaderProgress,
      setLoaderProgress,
    }),
    [
      projects,
      scrollProgress,
      setScrollProgress,
      selectedId,
      hoveredId,
      loaderProgress,
    ],
  );

  return (
    <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error("usePortfolio must be used within PortfolioProvider");
  return ctx;
}
