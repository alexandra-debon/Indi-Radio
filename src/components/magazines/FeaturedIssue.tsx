import cover from "@/assets/indi-art-culture-n01-cover.jpg.asset.json";
import musicCover from "@/assets/indi-music-culture-n01-cover.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { UNIVERSE_MAGAZINE_URL } from "@/lib/indi-universe";
import { ShoppingBag } from "lucide-react";

export const SUBSCRIBE_URL = UNIVERSE_MAGAZINE_URL;

const TXT = {
  fr: {
    badge: "N°1 · Novembre 2026",
    title: "InDi(E) ArT CulTuRe N°1",
    lead: "En couverture : bESS, l'indescriptible humanité du rock.",
    toc: "Nick Drake, le voyageur du temps · Soho, sauvé par les artistes · Le visage de Sia a un nom · Inconnu à cette adresse · Nostalgeek",
    cta: "S'abonner et acheter le magazine",
    alt: "Couverture du magazine InDi(E) ArT CulTuRe N°1 avec bESS",
  },
  en: {
    badge: "Issue 1 · November 2026",
    title: "InDi(E) ArT CulTuRe Issue 1",
    lead: "Cover story: bESS, the indescribable humanity of rock.",
    toc: "Nick Drake, the time traveller · Soho, saved by artists · Sia's face has a name · Address Unknown · Nostalgeek",
    cta: "Subscribe and buy the magazine",
    alt: "Cover of InDi(E) ArT CulTuRe magazine issue 1 featuring bESS",
  },
} as const;

const MUSIC_TXT = {
  fr: {
    badge: "Nouveau · N°1 · Novembre 2026",
    title: "InDi(E) MuSic CulTuRe N°1",
    lead: "En couverture : Simon Ferrante, le grand entretien.",
    toc: "Animal 404 · Dossier : les artistes révélés par les réseaux sociaux · DrëNalinZ · Qui êtes-vous, Mr Nichols ? · Légendes : Karen Dalton · Alenko · Dominik Büchele",
    cta: "S'abonner et acheter le magazine",
    alt: "Couverture du magazine InDi(E) MuSic CulTuRe N°1 avec Simon Ferrante",
  },
  en: {
    badge: "New · Issue 1 · November 2026",
    title: "InDi(E) MuSic CulTuRe Issue 1",
    lead: "Cover story: Simon Ferrante, the full interview.",
    toc: "Animal 404 · Feature: artists revealed by social media · DrëNalinZ · Who are you, Mr Nichols? · Legends: Karen Dalton · Alenko · Dominik Büchele",
    cta: "Subscribe and buy the magazine",
    alt: "Cover of InDi(E) MuSic CulTuRe magazine issue 1 featuring Simon Ferrante",
  },
} as const;

const ISSUES = [
  { id: "music-n01", cover: musicCover, width: 720, height: 1019, text: MUSIC_TXT },
  { id: "art-n01", cover, width: 1358, height: 1920, text: TXT },
] as const;

export function FeaturedIssue() {
  const { lang } = useLang();
  return (
    <div className="space-y-6">
      {ISSUES.map((issue) => {
        const t = issue.text[lang === "en" ? "en" : "fr"];
        return (
    <section key={issue.id} className="card-brut grid gap-4 p-4 sm:grid-cols-[minmax(0,220px)_1fr] sm:items-center">
      <a href={SUBSCRIBE_URL} target="_blank" rel="noopener noreferrer" className="mx-auto block w-full max-w-[260px]">
        <img src={issue.cover.url} alt={t.alt} width={issue.width} height={issue.height} className="w-full rounded shadow-lg" loading="eager" />
      </a>
      <div className="space-y-3">
        <span className="inline-block rounded bg-primary px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-primary-foreground">
          {t.badge}
        </span>
        <h2 className="text-2xl font-bold leading-tight">{t.title}</h2>
        <p className="text-sm font-semibold">{t.lead}</p>
        <p className="text-sm text-muted-foreground">{t.toc}</p>
        <Button asChild size="lg">
          <a href={SUBSCRIBE_URL} target="_blank" rel="noopener noreferrer">
            <ShoppingBag className="size-4" /> {t.cta}
          </a>
        </Button>
      </div>
    </section>
        );
      })}
    </div>
  );
}
