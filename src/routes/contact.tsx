import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import contactTree from "@/assets/contact-tree.jpeg";
import { PageShell } from "@/components/PageShell";
import { CopyEmail } from "@/components/portfolio/CopyEmail";
import { Eyebrow, Photo, Reveal } from "@/components/portfolio/Reveal";
import { useCopy } from "@/components/portfolio/Copy";
import { yemelinkLinks } from "@/components/socials";
import { profile } from "@/lib/portfolio";
import { portfolioHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => portfolioHead("Contact Stéphane YEMELI — Let's Build Something", "Contact Stéphane YEMELI by email, LinkedIn or GitHub for meaningful projects, collaborations and opportunities.", "/contact"),
  component: ContactPage,
});

function ContactPage() {
  const c = useCopy();
  const button = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold";
  return (
    <PageShell>
      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <Reveal>
          <Eyebrow>Contact — let’s build something</Eyebrow>
          <h1 className="mt-4 text-balance font-display text-5xl font-semibold tracking-tight sm:text-7xl">{c.contact}</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{c.contactText}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={`mailto:${profile.email}`} className={`${button} gradient-primary text-primary-foreground shadow-glow`}><Mail className="size-4" /> Email me</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={`${button} border border-border`}><Linkedin className="size-4" /> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={`${button} border border-border`}><Github className="size-4" /> GitHub</a>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"><a href={`mailto:${profile.email}`} className="font-mono text-sm text-primary">{profile.email}</a><CopyEmail /></div>
        </Reveal>
        <Reveal delay={0.08} className="mx-auto w-full max-w-sm"><Photo src={contactTree} alt="Stéphane YEMELI standing outdoors in front of a large tree" /></Reveal>
      </div>
      <section className="mt-28" aria-labelledby="ecosystem-heading">
        <h2 id="ecosystem-heading" className="font-display text-4xl font-semibold sm:text-5xl">YEMELINK ecosystem</h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {yemelinkLinks.map((link) => <li key={link.url}><a href={link.url} target="_blank" rel="noopener noreferrer" className="flex min-h-24 items-start justify-between rounded-2xl border border-border p-5 transition-colors hover:border-primary/60"><span><span className="font-semibold">{link.name}</span><span className="mt-1 block text-xs text-muted-foreground">{link.description}</span></span><ArrowUpRight className="size-4 text-muted-foreground" /></a></li>)}
        </ul>
      </section>
    </PageShell>
  );
}