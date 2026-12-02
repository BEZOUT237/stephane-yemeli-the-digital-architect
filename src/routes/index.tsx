import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Mail } from "lucide-react";
import heroPortrait from "@/assets/hero-portrait.png";
import { HeroScene } from "@/components/portfolio/HeroScene";
import { Lifecycle } from "@/components/portfolio/Lifecycle";
import { ProjectShowcase } from "@/components/portfolio/ProjectShowcase";
import { Eyebrow, Photo, Reveal } from "@/components/portfolio/Reveal";
import { useCopy } from "@/components/portfolio/Copy";
import { useI18n } from "@/i18n/I18nProvider";
import { filterProjects } from "@/lib/portfolio";
import { portfolioHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => portfolioHead("Stéphane YEMELI | Software Engineer, Computer Engineering Student & Founder", "Explore the portfolio of Stéphane YEMELI — Computer Engineering student, software developer, founder of YEMELINK and co-founder of LIVORA.", "/"),
  component: HomePage,
});

function HomePage() {
  const c = useCopy();
  const { t } = useI18n();
  return (
    <main>
      <section className="grain relative -mt-16 flex min-h-[100svh] items-center overflow-hidden pt-16">
        <div className="absolute inset-0 bg-radial-glow" aria-hidden />
        <div className="absolute inset-y-0 right-[-35%] w-[130%] opacity-45 sm:right-[-15%] sm:w-full lg:right-[-8%] lg:w-[64%] lg:opacity-100">
          <HeroScene />
        </div>
        <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden /> {c.available}
            </p>
            <p className="mt-8 font-mono text-sm text-primary">{t.home.greeting}</p>
            <h1 className="mt-3 font-display text-6xl font-semibold leading-[0.9] tracking-tight sm:text-8xl lg:text-9xl">STÉPHANE<br /><span className="gradient-text">YEMELI</span></h1>
            <p className="mt-6 font-mono text-xs uppercase leading-6 tracking-[0.16em] text-muted-foreground sm:text-sm">Computer Engineering Student · Software Developer · Founder of YEMELINK</p>
            <p className="mt-8 max-w-2xl text-balance font-display text-2xl font-medium leading-tight sm:text-4xl">{c.hero}</p>
            <p className="mt-5 max-w-xl text-muted-foreground sm:text-lg">{c.supporting}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/projects" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full gradient-primary px-6 font-semibold text-primary-foreground shadow-glow">{c.work} <ArrowRight className="size-4" /></Link>
              <Link to="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-background/60 px-6 font-semibold backdrop-blur hover:border-primary/60"><Mail className="size-4" /> {c.connect}</Link>
            </div>
            <p className="mt-12 font-mono text-xs tracking-[0.14em] text-muted-foreground">CAMEROON 🇨🇲 → TÜRKİYE 🇹🇷 → THE WORLD 🌍</p>
          </motion.div>
        </div>
        <a href="#introduction" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:flex" aria-label="Scroll to introduction">
          Scroll <ArrowDown className="size-4" />
        </a>
      </section>

      <section id="introduction" className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[0.8fr_1fr] lg:items-center lg:px-8">
        <Reveal className="mx-auto w-full max-w-md"><Photo src={heroPortrait} alt="Stéphane YEMELI in a suit in front of the YEMELINK logo" /></Reveal>
        <Reveal delay={0.08}>
          <Eyebrow>From ideas to architecture</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">From architecture to products.</h2>
          <p className="mt-6 text-lg text-muted-foreground">I build digital products, websites, applications and software systems — and I want to understand the whole journey from problem to working product.</p>
          <blockquote className="mt-8 border-l-2 border-primary pl-5 font-display text-2xl">“{t.common.tagline}”</blockquote>
          <Link to="/about" className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-primary">{t.common.explore} <ArrowRight className="size-4" /></Link>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><Eyebrow>{c.selected}</Eyebrow><h2 className="mt-4 font-display text-4xl font-semibold sm:text-6xl">{c.purpose}</h2></div>
          <Link to="/projects" className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary">{c.viewAll} <ArrowRight className="size-4" /></Link>
        </Reveal>
        <ProjectShowcase items={filterProjects("Products")} />
      </section>

      <section className="border-y border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <Reveal className="mb-12 max-w-3xl"><Eyebrow>How I think</Eyebrow><h2 className="mt-4 font-display text-4xl font-semibold sm:text-6xl">{c.philosophy}</h2><p className="mt-5 text-lg text-muted-foreground">“A working application is not necessarily a well-engineered product.”</p></Reveal>
          <Lifecycle />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-28 text-center sm:px-6">
        <Reveal>
          <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-7xl">{c.contact}</h2>
          <p className="mx-auto mt-6 max-w-2xl text-muted-foreground sm:text-lg">{c.contactText}</p>
          <Link to="/contact" className="mt-9 inline-flex min-h-12 items-center gap-2 rounded-full gradient-primary px-7 font-semibold text-primary-foreground shadow-glow">{c.connect} <ArrowRight className="size-4" /></Link>
        </Reveal>
      </section>
    </main>
  );
}