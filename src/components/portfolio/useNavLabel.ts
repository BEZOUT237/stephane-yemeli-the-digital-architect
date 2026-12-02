import { useI18n } from "@/i18n/I18nProvider";
import { useCopy } from "./Copy";

export function useNavLabel() {
  const { t } = useI18n();
  const c = useCopy();
  const labels: Record<string, string> = {
    "/": t.nav.home, "/about": t.nav.about, "/experience": c.experience, "/projects": t.nav.projects,
    "/skills": c.stack, "/beyond": c.beyond, "/vision": t.nav.vision, "/contact": t.nav.contact,
  };
  return (path: string) => labels[path] ?? path;
}