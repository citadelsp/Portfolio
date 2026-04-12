"use client";

import { createLenis } from "@/lib/scroll/lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";

gsap.registerPlugin(ScrollTrigger);

type LenisCtx = { lenis: Lenis | null };

const LenisReactContext = createContext<LenisCtx>({ lenis: null });

export function useLenis() {
  return useContext(LenisReactContext).lenis;
}

export function LenisProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  const ctx = useMemo(
    () =>
      ({
        get lenis() {
          return lenisRef.current;
        },
      }) as LenisCtx,
    [],
  );

  useEffect(() => {
    const instance = createLenis();
    lenisRef.current = instance;

    instance.on("scroll", ScrollTrigger.update);

    const scroller = document.documentElement;
    ScrollTrigger.scrollerProxy(scroller, {
      scrollTop(value) {
        if (arguments.length && typeof value === "number") {
          instance.scrollTo(value, { immediate: true });
        }
        return instance.scroll;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
    });

    const onResize = () => {
      instance.resize();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);

    const onTick = (time: number) => {
      instance.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener("resize", onResize);
      ScrollTrigger.scrollerProxy(scroller, {});
      gsap.ticker.remove(onTick);
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <LenisReactContext.Provider value={ctx}>{children}</LenisReactContext.Provider>
  );
}
