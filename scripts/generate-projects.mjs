#!/usr/bin/env node
/**
 * Scans --src for:
 *   1) Immediate child directories (each treated as a project root)
 *   2) *.zip archives (extracted to .cache/portfolio-zips/<slug>/)
 *
 * Reads package.json + README* for title, description, tech stack.
 *
 * Usage:
 *   node scripts/generate-projects.mjs --src "/Users/you/Downloads/Portfolio" --out "public/data/projects.json"
 *   ZIP_SRC=/path npm run generate:projects
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function parseArgs(argv) {
  const out = { src: null, outFile: null };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--src" && argv[i + 1]) out.src = argv[++i];
    else if (a === "--out" && argv[i + 1]) out.outFile = argv[++i];
  }
  out.src =
    out.src ||
    process.env.ZIP_SRC ||
    process.env.PORTFOLIO_SRC ||
    "/Users/shubhampatel/Downloads/Portfolio";
  out.outFile =
    out.outFile ||
    process.env.PORTFOLIO_OUT ||
    path.join(ROOT, "public", "data", "projects.json");
  return out;
}

function slugify(name) {
  return name
    .replace(/\.zip$/i, "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "project";
}

function readJsonSafe(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return null;
  }
}

function collectTech(pkg) {
  if (!pkg) return [];
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  const keys = Object.keys(deps).filter((k) => !k.startsWith("@types/"));
  keys.sort((a, b) => a.localeCompare(b));
  return keys.slice(0, 36);
}

function stripReadmeNoise(text) {
  return text
    .split("\n")
    .filter((line) => {
      const t = line.trim();
      if (!t) return false;
      if (/^!\[/.test(t)) return false;
      if (/^\[!\[/.test(t)) return false;
      if (/^<img\s/i.test(t)) return false;
      if (/^\s*[-*]\s*\[!\[/.test(t)) return false;
      if (/^#{1,6}\s+/.test(t) && t.length < 80) return false;
      return true;
    })
    .join("\n");
}

function readmeDescription(readmePath) {
  if (!fs.existsSync(readmePath)) return "";
  let raw = fs.readFileSync(readmePath, "utf8");
  raw = stripReadmeNoise(raw);
  const paragraphs = raw
    .split(/\n{2,}/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  const first = paragraphs.find((p) => p.length > 40) || paragraphs[0] || "";
  return first.slice(0, 480).trim();
}

function findReadme(dir) {
  for (const n of ["README.md", "readme.md", "Readme.md", "README.MD"]) {
    const p = path.join(dir, n);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

function projectFromDir(projectRoot, sourceLabel) {
  const base = path.basename(projectRoot);
  const id = slugify(base);
  const pkgPath = path.join(projectRoot, "package.json");
  const pkg = readJsonSafe(pkgPath);
  const readmePath = findReadme(projectRoot);
  const fromReadme = readmePath ? readmeDescription(readmePath) : "";
  const title =
    (pkg && (pkg.displayName || pkg.productName)) ||
    (pkg && pkg.name && pkg.name.replace(/^@[^/]+\//, "")) ||
    base;
  const description =
    (fromReadme && fromReadme) ||
    (pkg && typeof pkg.description === "string" && pkg.description.trim()) ||
    `Project files in ${base}.`;
  const tech = collectTech(pkg);
  return {
    id,
    title: String(title),
    description: String(description),
    tech,
    sourceZip: sourceLabel,
    links: { repo: null },
  };
}

async function loadAdmZip() {
  try {
    const mod = await import("adm-zip");
    return mod.default;
  } catch {
    return null;
  }
}

async function projectFromZip(zipPath, cacheRoot, AdmZip) {
  const base = path.basename(zipPath);
  const id = slugify(base);
  const dest = path.join(cacheRoot, id);
  fs.mkdirSync(dest, { recursive: true });
  const zip = new AdmZip(zipPath);
  zip.extractAllTo(dest, true);
  return projectFromDir(dest, base);
}

async function main() {
  const { src, outFile } = parseArgs(process.argv);

  if (!fs.existsSync(src)) {
    console.error(`Source path does not exist: ${src}`);
    console.error(
      "On macOS, grant Terminal/Cursor “Full Disk Access” if Downloads is blocked, or copy Portfolio into Documents.",
    );
    process.exit(1);
  }

  const cacheRoot = path.join(ROOT, ".cache", "portfolio-zips");
  const projects = [];
  const seen = new Set();

  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const ent of entries) {
    if (ent.name.startsWith(".")) continue;
    const full = path.join(src, ent.name);
    if (ent.isDirectory()) {
      const p = projectFromDir(full, ent.name);
      if (!seen.has(p.id)) {
        seen.add(p.id);
        projects.push(p);
      }
    }
  }

  const AdmZip = await loadAdmZip();
  if (AdmZip) {
    for (const ent of entries) {
      if (!ent.isFile() || !ent.name.toLowerCase().endsWith(".zip")) continue;
      const full = path.join(src, ent.name);
      try {
        const p = await projectFromZip(full, cacheRoot, AdmZip);
        if (!seen.has(p.id)) {
          seen.add(p.id);
          projects.push(p);
        }
      } catch (e) {
        console.warn(`Skip zip ${ent.name}:`, e.message);
      }
    }
  } else if (entries.some((e) => e.isFile() && e.name.endsWith(".zip"))) {
    console.warn(
      "Found .zip files but adm-zip is not installed. Run: npm i adm-zip",
    );
  }

  projects.sort((a, b) => a.title.localeCompare(b.title));

  const payload = {
    generatedAt: new Date().toISOString(),
    source: src,
    projects,
  };

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(payload, null, 2), "utf8");
  console.log(
    `Wrote ${projects.length} project(s) to ${path.relative(ROOT, outFile)}`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
