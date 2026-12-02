import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import merch from "@/assets/projects-merch.jpeg";
import { PageShell, SectionTitle } from "@/components/PageShell";
import { ProjectShowcase } from "@/components/portfolio/ProjectShowcase";
import { Photo, Reveal } from "@/components/portfolio/Reveal";
import { useCopy } from "@/components/portfolio/Copy";
import { yemelinkLinks } from "@/components/socials";
import { filterProjects, type ProjectCategory } from "@/lib/portfolio";
import { portfolioHead } from "@/lib/seo";

export const Route = createFileRoute("/projects")({
  head: () => portfolioHead("Projects — The Engineering Lab of Stéphane YEMELI", "LIVORA, SkillGap, YEMELINK, Networker and interactive software experiments built by Stéphane YEMELI.", "/projects"),
  component: ProjectsPage,
});

const FILTERS: Array<"All" | ProjectCategory> = ["All", "Products", "Experiments", "Concepts"];

function ProjectsPage() {
  const c = useCopy();
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  return (
    <PageShell>
      <SectionTitle eyebrow="Projects" title={c.allProjects} subtitle="Products, experiments and concepts — each with the problem, my contribution and the technology behind it." />
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter projects">
        {FILTERS.map((item) => <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={`min-h-11 shrink-0 rounded-full border px-5 text-sm font-medium transition-colors ${filter === item ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>{item}</button>)}
      </div>
      <ProjectShowcase key={filter} items={filterProjects(filter)} />
      <section className="mt-28 grid gap-10 lg:grid-cols-[0.7fr_1fr] lg:items-center" aria-labelledby="ecosystem-title">
        <Reveal className="mx-auto w-full max-w-sm"><Photo src={merch} alt="YEMELINK-branded white shirt and cap" /></Reveal>
        <Reveal delay={0.08}>
          <h2 id="ecosystem-title" className="font-display text-4xl font-semibold sm:text-5xl">The YEMELINK ecosystem</h2>
          <p className="mt-4 text-muted-foreground">Platforms, products and content connected under one brand.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {yemelinkLinks.map((link) => <li key={link.url}><a href={link.url} target="_blank" rel="noopener noreferrer" className="block rounded-2xl border border-border p-4 transition-colors hover:border-primary/60"><span className="font-semibold">{link.name}</span><span className="mt-1 block text-xs text-muted-foreground">{link.description}</span></a></li>)}
          </ul>
        </Reveal>
      </section>
    </PageShell>
  );
}