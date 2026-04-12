"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

/** Full-page scroll drives camera path (WebGL narrative). */
const PAGE_ROOT_ID = "page-scroll-root";

export function ScrollTriggerBridge() {
  const { scrollProgressRef, setScrollProgress } = usePortfolio();

  useLayoutEffect(() => {
    const trigger = document.getElementById(PAGE_ROOT_ID);
    if (!trigger) return;

    const st = ScrollTrigger.create({
      trigger,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.65,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
        setScrollProgress(self.progress);
      },
    });

    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
      st.kill();
      scrollProgressRef.current = 0;
      setScrollProgress(0);
    };
  }, [scrollProgressRef, setScrollProgress]);

  return null;
}
