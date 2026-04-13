"use client";

import { CanvasShell } from "@/components/canvas/CanvasShell";
import { ProjectsLoader } from "@/components/ProjectsLoader";
import { LenisProvider } from "@/components/lenis/LenisProvider";
import { ScrollTriggerBridge } from "@/components/scroll/ScrollTriggerBridge";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { InfrastructureBentoSection } from "@/components/sections/InfrastructureBentoSection";
import { SiteNav } from "@/components/sections/SiteNav";
import { GridBackground } from "@/components/ui/GridBackground";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { ProjectOverlay } from "@/components/ui/ProjectOverlay";
import { ReadabilityScrim } from "@/components/ui/ReadabilityScrim";
import { ScrollHint } from "@/components/ui/ScrollHint";
import { PortfolioProvider } from "@/context/PortfolioContext";

export function PortfolioHome() {
  return (
    <PortfolioProvider>
      <LenisProvider>
        <div className="relative flex min-h-full w-full flex-1 flex-col">
          <div
            className="pointer-events-none fixed inset-0 z-0 h-[100dvh] min-h-[100svh] w-full [&_canvas]:block [&_canvas]:h-full [&_canvas]:min-h-[100dvh] [&_canvas]:w-full"
            aria-hidden
          >
            <CanvasShell />
          </div>

          <GridBackground />
          <ReadabilityScrim />

          <div
            id="page-scroll-root"
            className="relative z-10 flex w-full flex-col"
          >
            <ScrollTriggerBridge />
            <ProjectsLoader />
            <SiteNav />
            <HeroSection />
            <InfrastructureBentoSection />
            <ContactSection />
          </div>

          <ScrollHint />
        </div>
        <LoadingScreen />
        <ProjectOverlay />
      </LenisProvider>
    </PortfolioProvider>
  );
}
