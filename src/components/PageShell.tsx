import type { ReactNode } from "react";
import { Eyebrow, Reveal } from "@/components/portfolio/Reveal";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-radial-glow" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">{children}</div>
    </main>
  );
}

export function SectionTitle({ eyebrow, title, subtitle, as = "h1" }: { eyebrow?: string; title: string; subtitle?: string; as?: "h1" | "h2" }) {
  const Heading = as;
  return (
    <Reveal className="mb-12 max-w-4xl sm:mb-16">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading className="mt-4 text-balance font-display text-4xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">{title}</Heading>
      {subtitle && <p className="mt-5 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">{subtitle}</p>}
    </Reveal>
  );
}