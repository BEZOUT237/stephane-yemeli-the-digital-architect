import { ArrowUpRight, Github } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { Project } from "@/lib/portfolio";
import { useCopy } from "./Copy";

export function ProjectDetails({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const c = useCopy();
  return (
    <Dialog open={Boolean(project)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-2xl">
        {project && (
          <>
            <DialogHeader>
              <p className="font-mono text-xs text-primary">{project.category.toUpperCase()}</p>
              <DialogTitle className="font-display text-3xl">{project.name}</DialogTitle>
              <DialogDescription>{project.description}</DialogDescription>
            </DialogHeader>
            <dl className="grid gap-5 text-sm">
              {[
                ["My role", project.role],
                ["The problem", project.problem],
                ["What I built", project.implementation],
                ["Engineering focus", project.focus],
              ].map(([term, text]) => (
                <div key={term}>
                  <dt className="font-semibold text-foreground">{term}</dt>
                  <dd className="mt-1 text-muted-foreground">{text}</dd>
                </div>
              ))}
            </dl>
            <ul className="flex flex-wrap gap-2" aria-label="Technologies">
              {project.stack.map((item) => <li key={item} className="rounded-full border border-border px-3 py-1 font-mono text-xs">{item}</li>)}
            </ul>
            <div className="flex flex-wrap gap-3">
              {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full gradient-primary px-5 text-sm font-semibold text-primary-foreground">{c.live} <ArrowUpRight className="size-4" /></a>}
              {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold"><Github className="size-4" /> GitHub</a>}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}