"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const links = [
  { href: "#hero", label: "Home" },
  { href: "#outcomes", label: "Outcomes" },
  { href: "#what-i-do", label: "Focus" },
  { href: "#featured", label: "Case studies" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#thinking", label: "Principles" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      className="pointer-events-auto fixed left-0 right-0 top-0 z-50 border-b border-white/5 bg-[#050508]/80 backdrop-blur-md"
      initial={{ y: -8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, delay: 0.3 }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <a
          href="#hero"
          className="text-sm font-medium tracking-tight text-zinc-200 hover:text-white"
        >
          Shubham Patel
        </a>
        <button
          type="button"
          className="rounded-md border border-white/10 px-3 py-1.5 text-xs text-zinc-400 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
        >
          Menu
        </button>
        <ul
          className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full max-h-[min(70vh,calc(100dvh-52px))] flex-col gap-1 overflow-y-auto border-b border-white/5 bg-[#050508]/95 p-4 md:static md:flex md:max-h-none md:flex-row md:flex-wrap md:justify-end md:gap-x-5 md:gap-y-2 md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="block py-2 text-xs text-zinc-500 transition hover:text-zinc-200 md:py-0"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
}
