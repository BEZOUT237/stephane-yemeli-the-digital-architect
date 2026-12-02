import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import aboutThinking from "@/assets/about-thinking.png";
import aboutCool from "@/assets/about-cool.jpeg";
import { PageShell, SectionTitle } from "@/components/PageShell";
import { Eyebrow, Photo, Reveal } from "@/components/portfolio/Reveal";
import { useCopy } from "@/components/portfolio/Copy";
import { useI18n } from "@/i18n/I18nProvider";
import { credentials, profile } from "@/lib/portfolio";
import { portfolioHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => portfolioHead("About Stéphane YEMELI — Builder & Computer Engineering Student", "From Cameroon to Türkiye: Stéphane YEMELI's journey through Computer Engineering, YEMELINK, SkillGap and LIVORA.", "/about"),
  component: AboutPage,
});

const JOURNEY = [
  ["Cameroon", "Where the journey began, with ambitious ideas and curiosity for technology."],
  ["Türkiye", `${profile.degree} at ${profile.university}, ${profile.educationPeriod}, and personal development.`],
  ["First coding projects", "Learning by building websites, applications and interactive experiments."],
  ["YEMELINK", "Starting an independent technology business."],
  ["SkillGap", "Building an AI-powered learning product."],
  ["LIVORA", "Co-founding an international bookstore and e-commerce platform."],
  ["The future", "AI engineering and global technology."],
] as const;

function AboutPage() {
  const c = useCopy();
  const { t } = useI18n();
  const [active, setActive] = useState(0);
  const step = JOURNEY[active] ?? JOURNEY[0];
  return (
    <PageShell>
      <SectionTitle eyebrow="About" title={c.story} subtitle="Computer Engineering student, software builder and entrepreneur passionate about creating technology that solves real problems." />
      <Reveal><p className="max-w-5xl font-display text-3xl font-semibold leading-tight sm:text-5xl lg:text-6xl"><span className="gradient-text">{t.common.tagline}</span></p></Reveal>

      <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-center">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>I grew up in Cameroon with ambitious ideas and a curiosity for technology. I eventually moved to Türkiye, where I began pursuing Computer Engineering at Bolu Abant İzzet Baysal University.</p>
          <p>Alongside my studies, I started building websites, applications and digital products. My interest gradually expanded from writing code to understanding how complete software products are designed, developed, deployed and transformed into businesses.</p>
          <p>Today, I work on projects through YEMELINK and LIVORA while developing my technical foundations in software engineering and artificial intelligence.</p>
          <blockquote className="border-l-2 border-primary pl-5 font-display text-2xl text-foreground">“I don’t want to spend my life only using technology. I want to understand it, engineer it and build what comes next.”</blockquote>
        </Reveal>
        <Reveal delay={0.08} className="mx-auto w-full max-w-sm"><Photo src={aboutThinking} alt="Black-and-white portrait of Stéphane YEMELI looking thoughtful" /></Reveal>
      </div>

      <section className="mt-28" aria-labelledby="journey-title">
        <Reveal><Eyebrow>Timeline</Eyebrow><h2 id="journey-title" className="mt-4 font-display text-4xl font-semibold sm:text-5xl">{c.journey}</h2></Reveal>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <ol className="space-y-2">
            {JOURNEY.map(([title], index) => (
              <li key={title}>
                <button type="button" onClick={() => setActive(index)} aria-pressed={active === index} className={`flex min-h-14 w-full items-center gap-4 rounded-2xl border px-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${active === index ? "border-primary/60 bg-primary/10" : "border-border hover:bg-secondary"}`}>
                  <span className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")}</span><span className="font-medium">{title}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="grid gap-5">
            <div className="rounded-3xl border border-border bg-card p-7" aria-live="polite"><p className="font-mono text-xs text-primary">CHAPTER {String(active + 1).padStart(2, "0")}</p><h3 className="mt-4 font-display text-3xl font-semibold">{step[0]}</h3><p className="mt-3 text-muted-foreground">{step[1]}</p></div>
            <Photo src={aboutCool} alt="Stéphane YEMELI working on a laptop showing the YEMELINK website" className="aspect-[4/3]" />
          </div>
        </div>
      </section>

      <section className="mt-28" aria-labelledby="credentials-title">
        <Reveal><Eyebrow>{c.credentialsSub}</Eyebrow><h2 id="credentials-title" className="mt-4 font-display text-4xl font-semibold sm:text-5xl">{c.credentials}</h2></Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {credentials.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.05} className="rounded-3xl border border-border bg-card p-6">
              <p className="font-mono text-xs text-primary">{item.date}</p><h3 className="mt-5 font-display text-2xl font-semibold">{item.name}</h3><p className="mt-1 text-sm font-medium">{item.issuer}</p><p className="mt-4 text-sm text-muted-foreground">{item.description}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">Continuous learning through Computer Engineering studies, practical software projects, AI and machine learning exploration, and independent technical development.</p>
      </section>

      <Link to="/experience" className="mt-14 inline-flex min-h-12 items-center gap-2 rounded-full gradient-primary px-6 font-semibold text-primary-foreground">{c.experience} <ArrowRight className="size-4" /></Link>
    </PageShell>
  );
}