import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Brain, Footprints, Guitar, Lightbulb, PenTool, Rocket, Trophy } from "lucide-react";
import { PageShell, SectionTitle } from "@/components/PageShell";
import { Reveal } from "@/components/portfolio/Reveal";
import { useCopy } from "@/components/portfolio/Copy";
import { portfolioHead } from "@/lib/seo";

export const Route = createFileRoute("/beyond")({
  head: () => portfolioHead("Beyond Code — Stéphane YEMELI", "Football, music, guitar, reading, running, drawing, technology and entrepreneurship — the human side of Stéphane YEMELI.", "/beyond"),
  component: BeyondPage,
});

const INTERESTS = [
  { icon: Trophy, title: "Football", line: "Teamwork, rhythm and competition." },
  { icon: Guitar, title: "Music & guitar", line: "A different language for creativity." },
  { icon: BookOpen, title: "Reading", line: "Ideas from every direction." },
  { icon: Footprints, title: "Running & fitness", line: "Discipline that carries into everything." },
  { icon: PenTool, title: "Drawing", line: "Seeing before building." },
  { icon: Brain, title: "Technology", line: "Curiosity about how things work." },
  { icon: Rocket, title: "Entrepreneurship", line: "Turning problems into opportunities." },
  { icon: Lightbulb, title: "Personal growth", line: "Becoming better, deliberately." },
];

function BeyondPage() {
  const c = useCopy();
  return (
    <PageShell>
      <SectionTitle eyebrow={c.beyond} title={c.people} subtitle="A great engineer is more than a list of technologies. These are the things that shape how I think, create and keep going." />
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {INTERESTS.map((item, index) => {
          const Icon = item.icon;
          return (
            <li key={item.title} className={index === 0 || index === 5 ? "lg:col-span-2" : ""}>
              <Reveal delay={(index % 4) * 0.04} className="group flex h-full min-h-56 flex-col justify-between rounded-3xl border border-border bg-card/70 p-6 transition-colors hover:border-primary/50">
                <Icon className="size-7 text-primary" aria-hidden />
                <div><h2 className="font-display text-2xl font-semibold">{item.title}</h2><p className="mt-2 text-muted-foreground">{item.line}</p></div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </PageShell>
  );
}