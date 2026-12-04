import { ArrowUpRight, Compass } from "lucide-react";
import { useT } from "@/lib/i18n";
import {
  UNIVERSE_MAGAZINE_URL,
  UNIVERSE_PRICING_URL,
  UNIVERSE_RADIO_URL,
  UNIVERSE_URL,
} from "@/lib/indi-universe";

/** Entrée du menu : sort vers le site principal (contour + flèche sortante). */
export function UniverseNavLink({ onNavigate }: { onNavigate?: () => void }) {
  const t = useT();
  return (
    <a
      href={UNIVERSE_URL}
      target="_blank"
      rel="noopener"
      onClick={onNavigate}
      data-universe-link="menu"
      className="mt-3 flex items-center gap-3 rounded-md border border-dashed border-primary/60 px-3 py-2.5 text-sm font-semibold transition-colors duration-300 ease-out hover:border-primary hover:bg-primary/10 motion-reduce:transition-none"
    >
      <Compass className="size-4 shrink-0 text-primary" />
      <span className="min-w-0 flex-1 truncate">{t("universe.title")}</span>
      <ArrowUpRight className="size-3.5 shrink-0 text-primary" aria-hidden />
    </a>
  );
}

/** Carte de la page d'accueil, placée sous le lecteur radio. */
export function UniverseCard() {
  const t = useT();
  return (
    <section
      data-universe-link="card"
      className="card-brut relative overflow-hidden bg-linear-to-br from-primary/15 via-background to-background p-4 sm:p-5"
    >
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
        <div className="flex min-w-0 items-start gap-3">
          <div className="grid size-10 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground shadow-sm">
            <Compass className="size-5" />
          </div>
          <div className="min-w-0 space-y-1">
            <h2 className="font-display text-lg font-black uppercase leading-tight tracking-wide">
              {t("universe.title")}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{t("universe.body")}</p>
          </div>
        </div>
        <a
          href={UNIVERSE_URL}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(255,215,0,0.25)] motion-reduce:transition-none"
        >
          {t("universe.title")}
          <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </div>
    </section>
  );
}

/** Pied de page éditorial, en bas du contenu de chaque page (hors barre fixe du lecteur). */
export function UniverseFooter() {
  const t = useT();
  const link = "underline decoration-primary/50 underline-offset-2 hover:text-primary";
  return (
    <aside
      data-universe-link="footer"
      className="mt-10 space-y-2 border-t border-border pt-4 text-center text-xs leading-relaxed text-muted-foreground"
    >
      <p>
        {t("universe.footer.line")}{" "}
        <a href={UNIVERSE_URL} target="_blank" rel="noopener" className="font-semibold text-foreground hover:text-primary">
          {t("universe.title")}&nbsp;→
        </a>
      </p>
      <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        <a href={UNIVERSE_MAGAZINE_URL} target="_blank" rel="noopener" className={link}>{t("universe.footer.magazines")}</a>
        <a href={UNIVERSE_RADIO_URL} target="_blank" rel="noopener" className={link}>{t("universe.footer.radio")}</a>
        <a href={UNIVERSE_PRICING_URL} target="_blank" rel="noopener" className={link}>{t("universe.footer.pricing")}</a>
      </p>
    </aside>
  );
}
