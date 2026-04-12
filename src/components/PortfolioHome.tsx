"use client";

import { CanvasShell } from "@/components/canvas/CanvasShell";
import { ProjectsLoader } from "@/components/ProjectsLoader";
import { LenisProvider } from "@/components/lenis/LenisProvider";
import { ScrollTriggerBridge } from "@/components/scroll/ScrollTriggerBridge";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CurrentFocus } from "@/components/sections/CurrentFocus";
import { EducationResume } from "@/components/sections/EducationResume";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { FeaturedCaseStudies } from "@/components/sections/FeaturedCaseStudies";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectLibrarySection } from "@/components/sections/ProjectLibrarySection";
import { HowIThink } from "@/components/sections/HowIThink";
import { SelectedOutcomes } from "@/components/sections/SelectedOutcomes";
import { SiteNav } from "@/components/sections/SiteNav";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { WhatIDo } from "@/components/sections/WhatIDo";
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

          <ReadabilityScrim />

          <div
            id="page-scroll-root"
            className="relative z-10 flex w-full flex-col"
          >
            <ScrollTriggerBridge />
            <ProjectsLoader />
            <SiteNav />
            <HeroSection />
            <SelectedOutcomes />
            <WhatIDo />
            <CurrentFocus />
            <FeaturedCaseStudies />
            <ProjectLibrarySection />
            <ExperienceTimeline />
            <HowIThink />
            <SkillsSection />
            <AboutSection />
            <EducationResume />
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
