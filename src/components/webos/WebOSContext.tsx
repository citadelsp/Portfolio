"use client";

import type { WindowId } from "@/components/webos/types";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

type WebOSContextValue = {
  openIds: Set<WindowId>;
  minimizedIds: Set<WindowId>;
  zById: Partial<Record<WindowId, number>>;
  openWindow: (id: WindowId) => void;
  closeWindow: (id: WindowId) => void;
  minimizeWindow: (id: WindowId) => void;
  restoreWindow: (id: WindowId) => void;
  focusWindow: (id: WindowId) => void;
  isOpen: (id: WindowId) => boolean;
  isMinimized: (id: WindowId) => boolean;
  getZ: (id: WindowId) => number;
};

const WebOSContext = createContext<WebOSContextValue | null>(null);

export function WebOSProvider({ children }: { children: ReactNode }) {
  const [openIds, setOpenIds] = useState<Set<WindowId>>(() => new Set());
  const [minimizedIds, setMinimizedIds] = useState<Set<WindowId>>(
    () => new Set(),
  );
  const [zById, setZById] = useState<Partial<Record<WindowId, number>>>({});
  const zRef = useRef(20);

  const bumpZ = useCallback((id: WindowId) => {
    zRef.current += 1;
    const z = zRef.current;
    setZById((m) => ({ ...m, [id]: z }));
    return z;
  }, []);

  const openWindow = useCallback(
    (id: WindowId) => {
      setOpenIds((s) => new Set(s).add(id));
      setMinimizedIds((s) => {
        const n = new Set(s);
        n.delete(id);
        return n;
      });
      bumpZ(id);
    },
    [bumpZ],
  );

  const closeWindow = useCallback((id: WindowId) => {
    setOpenIds((s) => {
      const n = new Set(s);
      n.delete(id);
      return n;
    });
    setMinimizedIds((s) => {
      const n = new Set(s);
      n.delete(id);
      return n;
    });
  }, []);

  const minimizeWindow = useCallback((id: WindowId) => {
    setMinimizedIds((s) => new Set(s).add(id));
  }, []);

  const restoreWindow = useCallback(
    (id: WindowId) => {
      setOpenIds((s) => new Set(s).add(id));
      setMinimizedIds((s) => {
        const n = new Set(s);
        n.delete(id);
        return n;
      });
      bumpZ(id);
    },
    [bumpZ],
  );

  const focusWindow = useCallback(
    (id: WindowId) => {
      if (openIds.has(id) && !minimizedIds.has(id)) bumpZ(id);
    },
    [openIds, minimizedIds, bumpZ],
  );

  const isOpen = useCallback(
    (id: WindowId) => openIds.has(id) && !minimizedIds.has(id),
    [openIds, minimizedIds],
  );

  const isMinimized = useCallback(
    (id: WindowId) => openIds.has(id) && minimizedIds.has(id),
    [openIds, minimizedIds],
  );

  const getZ = useCallback(
    (id: WindowId) => zById[id] ?? 10,
    [zById],
  );

  const value = useMemo(
    () => ({
      openIds,
      minimizedIds,
      zById,
      openWindow,
      closeWindow,
      minimizeWindow,
      restoreWindow,
      focusWindow,
      isOpen,
      isMinimized,
      getZ,
    }),
    [
      openIds,
      minimizedIds,
      zById,
      openWindow,
      closeWindow,
      minimizeWindow,
      restoreWindow,
      focusWindow,
      isOpen,
      isMinimized,
      getZ,
    ],
  );

  return (
    <WebOSContext.Provider value={value}>{children}</WebOSContext.Provider>
  );
}

export function useWebOS() {
  const ctx = useContext(WebOSContext);
  if (!ctx) throw new Error("useWebOS must be used within WebOSProvider");
  return ctx;
}
