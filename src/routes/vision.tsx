import { createFileRoute } from "@tanstack/react-router";
import visionStudio from "@/assets/vision-studio.png";
import { PageShell, SectionTitle } from "@/components/PageShell";
import { Photo, Reveal } from "@/components/portfolio/Reveal";
import { useCopy } from "@/components/portfolio/Copy";
import { useI18n } from "@/i18n/I18nProvider";
import { portfolioHead } from "@/lib/seo";

export const Route = createFileRoute("/vision")({
  head: () => portfolioHead("Vision — The Future Stéphane YEMELI Is Building", "Stéphane YEMELI's long-term direction in software engineering, AI, SaaS, robotics and technology companies for Africa and international markets.", "/vision"),
  component: VisionPage,
});

const AMBITIONS = [
  "Become an exceptional software engineer.",
  "Develop deep expertise in AI engineering and intelligent systems.",
  "Build innovative SaaS products.",
  "Explore machine learning, robotics and automation.",
  "Build technology companies solving meaningful problems, particularly across Africa and international markets.",
  "Contribute to the next generation of global technology.",
];

function VisionPage() {
  const c = useCopy();
  const { t } = useI18n();
  return (
    <PageShell>
      <SectionTitle eyebrow="Ambitions — not achievements" title={c.future} subtitle="Where I’m going, and the foundations I’m building to get there." />
      <ol className="divide-y divide-border border-y border-border">
        {AMBITIONS.map((ambition, index) => (
          <li key={ambition}><Reveal className="grid gap-3 py-7 sm:grid-cols-[6rem_1fr] sm:items-baseline"><span className="font-mono text-sm text-primary">{String(index + 1).padStart(2, "0")}</span><p className="font-display text-2xl font-medium sm:text-4xl">{ambition}</p></Reveal></li>
        ))}
      </ol>
      <Reveal className="mx-auto mt-20 max-w-5xl"><Photo src={visionStudio} alt="Stéphane YEMELI in the YEMELINK recording studio" className="aspect-video" /><p className="mt-5 text-center font-display text-xl">{t.common.motto}</p></Reveal>
    </PageShell>
  );
}