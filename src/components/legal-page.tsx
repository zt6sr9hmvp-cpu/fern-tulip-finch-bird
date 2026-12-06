import type { ReactNode } from "react";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="max-w-2xl">
      <p className="text-xs font-medium tracking-widest text-accent">LEGAL</p>
      <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">{title}</h1>
      <p className="mt-3 text-xs text-muted">
        Draft for solicitor review before launch. Last updated 6 December 2026.
      </p>
      <div className="mt-8 flex flex-col gap-4 text-sm text-muted [&_h2]:mt-4 [&_h2]:font-display [&_h2]:text-xl [&_h2]:text-ink">
        {children}
      </div>
    </article>
  );
}
