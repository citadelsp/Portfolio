import type { PortfolioProject } from "@/context/PortfolioContext";

export const FALLBACK_PROJECTS: PortfolioProject[] = [
  {
    id: "sample-a",
    title: "Add projects.json",
    description:
      "Run npm run generate:projects to populate real work from your Portfolio folder.",
    tech: ["next", "three"],
    sourceZip: "—",
    links: { repo: null },
  },
  {
    id: "sample-b",
    title: "Scroll the tunnel",
    description:
      "Lenis smooth scroll is scrubbed into camera motion via GSAP ScrollTrigger.",
    tech: ["gsap", "lenis"],
    sourceZip: "—",
    links: { repo: null },
  },
];

export function displayProjects(
  projects: PortfolioProject[],
): PortfolioProject[] {
  return projects.length > 0 ? projects : FALLBACK_PROJECTS;
}
