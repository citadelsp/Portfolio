"use client";

export function EducationResume() {
  return (
    <section
      id="credentials"
      className="pointer-events-auto relative z-10 bg-white/[0.02] px-6 py-20 md:px-12 md:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-500">
          Education & credentials
        </p>
        <h2 className="mt-2 text-2xl font-light text-zinc-50 md:text-3xl">
          Formal training, in one line.
        </h2>
        <div className="mt-10 rounded-2xl border border-white/10 bg-zinc-950/50 p-8">
          <p className="text-lg font-medium text-zinc-100">
            MS in AI in Business
          </p>
          <p className="mt-1 text-sm text-zinc-500">
            Simon Business School · University of Rochester
          </p>
          <p className="mt-6 text-sm leading-relaxed text-zinc-400">
            Combines technical rigor with business judgment — the same combination
            I bring to client work and product builds.
          </p>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <a
            href="/resume.pdf"
            download
            className="rounded-full border border-cyan-500/40 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-500/20"
          >
            Download resume (PDF)
          </a>
          <a
            href="https://github.com/citadelsp"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-400 underline-offset-4 hover:text-zinc-200 hover:underline"
          >
            GitHub
          </a>
          <a
            href="#contact"
            className="text-sm text-zinc-400 underline-offset-4 hover:text-zinc-200 hover:underline"
          >
            Request by email
          </a>
        </div>
      </div>
    </section>
  );
}
