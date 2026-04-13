# Shubham Patel — portfolio

Interactive Next.js portfolio: **`/`** is an **Infrastructure Digital Twin WebOS** (glass windows, `react-rnd`, Framer Motion, twin modules). **`/classic`** keeps the scroll-driven **Three.js** experience (Lenis, GSAP ScrollTrigger, R3F) plus narrative sections.

## Architecture

- **`src/app/page.tsx`** — Renders `WebOSDesk` (WebOS shell).
- **`src/app/classic/page.tsx`** — Classic `PortfolioHome` scroll portfolio.
- **`src/components/PortfolioHome.tsx`** — `PortfolioProvider` → `LenisProvider` → scroll bridge, project JSON loader, fixed WebGL canvas, tall scroll track, loading UI, project overlay.
- **`src/components/lenis/LenisProvider.tsx`** — Lenis instance, GSAP ticker `raf`, `ScrollTrigger.scrollerProxy` on `document.documentElement`, `ScrollTrigger.update` on Lenis scroll.
- **`src/components/scroll/ScrollTriggerBridge.tsx`** — `ScrollTrigger` on `#portfolio-scroll-track`; writes scrubbed progress into `scrollProgressRef` / React state.
- **`src/components/canvas/CanvasShell.tsx`** — R3F `Canvas` (`dpr` capped, `frameloop="always"`), `Suspense`, `Experience`, `LoaderProgressSync` (drei `useProgress` → context).
- **`src/components/canvas/Experience.tsx`** — Fog, lights, `TunnelParticles`, `ScrollRig` (camera on spline), `ProjectOrbitals`.
- **`src/components/canvas/ScrollRig.tsx`** — Camera follows `CatmullRomCurve3` using scroll progress from context (no duplicate ScrollTrigger registration).
- **`src/components/canvas/ProjectOrbitals.tsx`** — Projects from `/data/projects.json` (via context); `meshBounds` raycasting; hover pull + emissive; click GSAP burst + `selectedId`.
- **`src/components/sections/*`** — Founder-operator narrative: `SiteNav`, `HeroSection`, `SelectedOutcomes`, `WhatIDo`, `CurrentFocus`, `FeaturedCaseStudies`, `ExperienceTimeline`, `HowIThink`, `SkillsSection`, `AboutSection`, `EducationResume`, `ContactSection`.
- **`src/components/ui/*`** — `LoadingScreen`, `ScrollHint`.
- **`scripts/generate-projects.mjs`** — Scans a directory for **subfolders** and **`.zip`** files, parses `package.json` / `README*`, writes `public/data/projects.json`.

## Setup

```bash
cd /Users/shubhampatel/Documents/Porfolio
npm install
```

### Environment / CLI for project generation

| Variable / flag | Purpose |
|-----------------|--------|
| `PORTFOLIO_SRC` or `ZIP_SRC` | Root folder containing project folders and/or zips (default: `~/Downloads/Portfolio`) |
| `PORTFOLIO_OUT` | Output JSON path (default: `public/data/projects.json`) |
| `--src` / `--out` | CLI overrides for `npm run generate:projects` |

Regenerate portfolio data:

```bash
npm run generate:projects -- --src "/Users/shubhampatel/Downloads/Portfolio" --out "public/data/projects.json"
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Scroll the page to fly through the tunnel; hover project nodes; click for the detail overlay.

## Production

```bash
npm run build
npm start
```

## Publish to GitHub (new repo)

1. Create an **empty** repository on [github.com/new](https://github.com/new) (no README, no `.gitignore`, no license — this project already has them).

2. From the project folder, add the remote and push (replace `YOUR_GITHUB_USERNAME` and `portfolio` with yours):

```bash
cd /Users/shubhampatel/Documents/Porfolio
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/portfolio.git
git push -u origin main
```

SSH:

```bash
git remote add origin git@github.com:YOUR_GITHUB_USERNAME/portfolio.git
git push -u origin main
```

**If you do not have a local commit yet**, run the helper in **Terminal.app** (Cursor’s sandbox can block `git init` under some `Documents/` paths):

```bash
chmod +x scripts/init-github-repo.sh
./scripts/init-github-repo.sh portfolio
```

**This machine:** Git may use a separate object directory (`gitdir` in `.git` → `~/.porfolio-git-dir`) so hooks can be created; `git push` from `Documents/Porfolio` still works. After the first successful push, you can `git clone` into a fresh folder elsewhere if you want a self-contained `.git` directory.

**Git version:** If `git commit` fails with `unknown option 'trailer'`, use Apple Git (`/usr/bin/git`) or upgrade the older `/usr/local/bin/git` on your PATH.

## Notes

- macOS may restrict reads under **Downloads**; run the generator from Terminal with appropriate permissions, or copy the Portfolio folder under **Documents** and point `--src` there.
- Node `EBADENGINE` warnings from ESLint tooling are safe to ignore unless you want to upgrade Node to the suggested range.
