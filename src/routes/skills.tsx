import { createFileRoute } from "@tanstack/react-router";
import skillsServices from "@/assets/skills-services.png";
import skillsWorking from "@/assets/skills-working.png";
import { PageShell, SectionTitle } from "@/components/PageShell";
import { Photo, Reveal } from "@/components/portfolio/Reveal";
import { useCopy } from "@/components/portfolio/Copy";
import { skillGroups } from "@/lib/portfolio";
import { portfolioHead } from "@/lib/seo";

export const Route = createFileRoute("/skills")({
  head: () => portfolioHead("Tech Stack — Stéphane YEMELI", "Frontend, backend, tools, product skills and developing AI foundations — clearly separated by practical experience and areas of growth.", "/skills"),
  component: SkillsPage,
});

const STATUS = { "In practice": "Used in real projects", Developing: "Currently developing", Exploring: "Future specialization" } as const;

function SkillsPage() {
  const c = useCopy();
  return (
    <PageShell>
      <SectionTitle eyebrow={c.stack} title="My engineering workstation." subtitle="No arbitrary percentages — just an honest map of what I use, what I’m building, and where I’m going." />
      <ul className="mb-10 flex flex-wrap gap-3 font-mono text-xs text-muted-foreground" aria-label="Legend">
        {Object.entries(STATUS).map(([key, value]) => <li key={key} className="flex items-center gap-2 rounded-full border border-border px-3 py-2"><span className={`size-2 rounded-full ${key === "In practice" ? "bg-primary" : key === "Developing" ? "bg-accent" : "border border-muted-foreground"}`} />{value}</li>)}
      </ul>
      <div className="overflow-hidden rounded-3xl border border-border bg-card/60">
        <div className="flex items-center gap-2 border-b border-border px-5 py-3 font-mono text-xs text-muted-foreground"><span className="size-2.5 rounded-full bg-destructive/70" /><span className="size-2.5 rounded-full bg-accent/70" /><span className="size-2.5 rounded-full bg-primary/70" /><span className="ml-3">~/stephane/stack</span></div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.04} className="border-b border-border p-6 md:border-r">
              <p className="font-mono text-[11px] uppercase tracking-wider text-primary">{STATUS[group.status]}</p>
              <h2 className="mt-3 font-display text-2xl font-semibold">{group.title}</h2>
              <ul className="mt-5 flex flex-wrap gap-2">{group.skills.map((skill) => <li key={skill} className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs ${group.status === "In practice" ? "border-primary/30 bg-primary/10" : group.status === "Developing" ? "border-accent/30 bg-accent/10" : "border-dashed border-border text-muted-foreground"}`}>{skill}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="mt-20 grid gap-6 md:grid-cols-2">
        <Reveal><Photo src={skillsServices} alt="YEMELINK services: software, mobile apps, design, content, marketing and copywriting" /></Reveal>
        <Reveal delay={0.08}><Photo src={skillsWorking} alt="Stéphane YEMELI working on a laptop" /></Reveal>
      </div>
    </PageShell>
  );
}