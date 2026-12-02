import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageShell, SectionTitle } from "@/components/PageShell";
import { Reveal } from "@/components/portfolio/Reveal";
import { useCopy } from "@/components/portfolio/Copy";
import { projects } from "@/lib/portfolio";
import { portfolioHead } from "@/lib/seo";

export const Route = createFileRoute("/experience")({
  head: () => portfolioHead("Experience & Entrepreneurship — Stéphane YEMELI", "Stéphane YEMELI's work as founder of YEMELINK, co-founder and technical lead of LIVORA, and creator of SkillGap and Networker.", "/experience"),
  component: ExperiencePage,
});

const RESPONSIBILITIES: Record<string, string[]> = {
  yemelink: ["Website and web application development", "Mobile application development", "Digital products and UI/UX design", "Branding, graphic design and SEO", "Content creation and digital marketing", "AI-powered solutions and automation"],
  livora: ["Product vision and technical direction", "Full-stack and frontend architecture", "Backend architecture and database design", "E-commerce functionality and interface design", "Platform deployment and technical decisions", "Digital brand development"],
  skillgap: ["Product direction", "Learning resource recommendations", "Habit-tracking experience"],
  networker: ["Problem discovery", "Product concept", "Application architecture"],
};

function ExperiencePage() {
  const c = useCopy();
  const items = ["yemelink", "livora", "skillgap", "networker"].map((id) => projects.find((project) => project.id === id)).filter((project) => project !== undefined);
  return (
    <PageShell>
      <SectionTitle eyebrow={c.experience} title="Building beyond the assignment." subtitle="Identifying problems, shaping solutions and learning what it takes to turn software into products." />
      <ol className="relative space-y-6 before:absolute before:bottom-0 before:left-4 before:top-0 before:w-px before:bg-border sm:before:left-6">
        {items.map((item, index) => (
          <li key={item.id} className="relative pl-12 sm:pl-20">
            <span className="absolute left-0 top-7 grid size-8 place-items-center rounded-full border border-primary/50 bg-background font-mono text-[11px] text-primary sm:left-2">{String(index + 1).padStart(2, "0")}</span>
            <Reveal className="rounded-3xl border border-border bg-card/70 p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div><h2 className="font-display text-3xl font-semibold sm:text-4xl">{item.name}</h2><p className="mt-2 font-mono text-xs uppercase tracking-wider text-primary">{item.role}</p></div>
                {item.url && <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-border px-4 text-sm font-semibold hover:border-primary/60">{c.live} <ArrowUpRight className="size-4" /></a>}
              </div>
              <p className="mt-5 max-w-3xl text-muted-foreground">{item.problem} {item.implementation}</p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {(RESPONSIBILITIES[item.id] ?? []).map((task) => <li key={task} className="flex gap-3 text-sm"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />{task}</li>)}
              </ul>
              {item.id === "livora" && <p className="mt-6 rounded-2xl bg-secondary p-4 text-sm"><strong>Engineering highlight:</strong> designed a relational database structure connecting books, authors, publishers, ISBNs and suppliers, with storefront and administrative functionality for catalogue management, orders and inventory.</p>}
            </Reveal>
          </li>
        ))}
      </ol>
    </PageShell>
  );
}