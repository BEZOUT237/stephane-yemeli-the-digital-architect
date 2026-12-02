import { Link } from "@tanstack/react-router";
import { useI18n } from "@/i18n/I18nProvider";
import { socials, yemelinkLinks } from "@/components/socials";
import { NAV_ITEMS } from "@/components/portfolio/nav";
import { useNavLabel } from "@/components/portfolio/useNavLabel";

export function Footer() {
  const { t } = useI18n();
  const label = useNavLabel();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="font-display text-4xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
          <span className="gradient-text">{t.common.motto}</span>
        </p>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display font-semibold">Stéphane YEMELI</p>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">{t.footer.tagline}</p>
          </div>
          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-primary">{t.footer.navigate}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-muted-foreground">
              {NAV_ITEMS.map((item) => <li key={item.to}><Link to={item.to} className="hover:text-foreground">{label(item.to)}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-primary">{t.footer.yemelink}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-muted-foreground">
              {yemelinkLinks.map((link) => <li key={link.url}><a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">{link.name}</a></li>)}
            </ul>
          </div>
          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-primary">{t.footer.connect}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <li key={social.name}>
                    <a href={social.url} target={social.url.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" aria-label={social.name} className="grid size-11 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground">
                      <Icon className="size-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <p className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">© 2026 Stéphane YEMELI · YEMELINK. {t.footer.rights}</p>
      </div>
    </footer>
  );
}