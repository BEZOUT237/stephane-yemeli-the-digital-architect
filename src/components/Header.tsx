import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Command, Globe, Menu, Moon, Sun, X } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { useTheme } from "@/components/ThemeProvider";
import type { Lang } from "@/i18n/translations";
import { NAV_ITEMS } from "@/components/portfolio/nav";
import { CommandMenu } from "@/components/portfolio/CommandMenu";
import { useNavLabel } from "@/components/portfolio/useNavLabel";

const LANGS: Lang[] = ["en", "fr", "tr"];

export function Header() {
  const { lang, setLang } = useI18n();
  const { theme, toggle } = useTheme();
  const label = useNavLabel();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [palette, setPalette] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const iconButton = "grid size-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-300 ${scrolled || open ? "border-border bg-background/80 backdrop-blur-xl" : "border-transparent bg-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label="Stéphane YEMELI home">
          <span className="grid size-9 place-items-center rounded-full border border-primary/40 bg-primary/10 font-mono text-xs font-bold text-primary">SY</span>
          <span className="hidden font-display text-sm font-semibold tracking-wide sm:inline">STÉPHANE YEMELI</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 xl:flex">
          {NAV_ITEMS.map((item) => (
            <Link key={item.to} to={item.to} aria-current={pathname === item.to ? "page" : undefined} className={`rounded-full px-3 py-2 text-sm transition-colors ${pathname === item.to ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {label(item.to)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setPalette(true)} className="hidden h-10 items-center gap-2 rounded-full border border-border px-3 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground md:inline-flex" aria-label="Open quick navigation">
            <Command className="size-3.5" /> K
          </button>
          <div className="flex items-center rounded-full border border-border p-0.5" role="group" aria-label="Language">
            <Globe className="mx-1.5 hidden size-3.5 text-muted-foreground sm:block" aria-hidden />
            {LANGS.map((code) => (
              <button key={code} type="button" onClick={() => setLang(code)} aria-pressed={lang === code} className={`h-8 min-w-8 rounded-full px-1.5 font-mono text-[11px] transition-colors ${lang === code ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <button type="button" onClick={toggle} className={iconButton} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <button type="button" onClick={() => setOpen((value) => !value)} className={`${iconButton} xl:hidden`} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border px-4 pb-6 pt-3 xl:hidden">
          <ul className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2">
            {NAV_ITEMS.map((item, index) => (
              <li key={item.to}>
                <Link to={item.to} aria-current={pathname === item.to ? "page" : undefined} className={`flex min-h-12 items-center gap-4 rounded-xl px-4 text-base ${pathname === item.to ? "bg-secondary text-foreground" : "text-muted-foreground"}`}>
                  <span className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                  {label(item.to)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <CommandMenu open={palette} setOpen={setPalette} />
    </header>
  );
}