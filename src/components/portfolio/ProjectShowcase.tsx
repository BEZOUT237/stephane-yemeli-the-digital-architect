import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import livora from "@/assets/previews/livora.webp";
import skillgap from "@/assets/previews/skillgap.webp";
import yemelink from "@/assets/previews/yemelink.webp";
import type { Project } from "@/lib/portfolio";
import { ProjectDetails } from "./ProjectDetails";
import { Reveal } from "./Reveal";
import { useCopy } from "./Copy";

const PREVIEWS: Record<string, string> = { livora, skillgap, yemelink };

export function ProjectShowcase({ items }: { items: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);
  const c = useCopy();
  return (
    <>
      <div className="grid gap-5 md:grid-cols-2">
        {items.map((project, index) => {
          const preview = PREVIEWS[project.id];
          return (
            <Reveal key={project.id} delay={(index % 2) * 0.06} className={preview && index === 0 ? "md:col-span-2" : ""}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card/70 transition-colors hover:border-primary/50">
                {preview ? (
                  <div className="relative overflow-hidden border-b border-border bg-muted">
                    <img src={preview} alt={`${project.name} website preview`} loading="lazy" decoding="async" width={1200} height={833} className={`w-full object-cover object-top transition-transform duration-700 motion-safe:md:group-hover:scale-[1.025] ${index === 0 ? "aspect-[16/8]" : "aspect-[16/10]"}`} />
                  </div>
                ) : (
                  <div className="relative grid aspect-[16/7] place-items-center overflow-hidden border-b border-border bg-muted/60 code-grid">
                    <span className="font-display text-5xl font-bold text-foreground/10 sm:text-7xl">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3 font-mono text-xs text-muted-foreground">
                    <span>{String(index + 1).padStart(2, "0")} / {project.category}</span>
                    {project.url && <span className="text-primary">Live</span>}
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">{project.name}</h3>
                  <p className="mt-1 text-sm text-primary">{project.subtitle}</p>
                  <p className="mt-3 flex-1 text-muted-foreground">{project.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
                    {project.stack.slice(0, 5).map((item) => <li key={item} className="rounded-full bg-secondary px-2.5 py-1 font-mono text-[11px] text-secondary-foreground">{item}</li>)}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button type="button" onClick={() => setSelected(project)} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-sm font-semibold transition-colors hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      {c.details}
                    </button>
                    {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name}`} className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold text-primary">{c.live} <ArrowUpRight className="size-4" /></a>}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
      <ProjectDetails project={selected} onClose={() => setSelected(null)} />
    </>
  );
}