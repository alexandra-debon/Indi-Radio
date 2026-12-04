import cover from "@/assets/uncut-by-indi.jpeg.asset.json";
import { useLang } from "@/lib/i18n";
import { UNCUT_EPISODE } from "@/lib/jovanna-podcast";
import { LinkedShowLink } from "@/components/podcast/ShowPodcastEpisodes";
import { ExternalLink } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { InAppPodcastPlayer } from "@/components/podcast/InAppPodcastPlayer";

const INSTAGRAM_URL = "https://www.instagram.com/if.music.official/";

export const UNCUT_TXT = {
  fr: {
    badge: "Nouveau · Épisode 01",
    title: UNCUT_EPISODE.title,
    host: "Une émission d’entretiens animée par Melody Alex. Patrick · Sans coupe ni montage",
    date: "Publié le 26 novembre 2026 · 30 min 41 s",
    description:
      "UnCuT by InDi, l’émission d’entretiens d’InDi RaDio animée par Melody Alex. Patrick. Épisode 01 : If After Midnight, interprète et illustratrice qui mêle musique et dessin. Ses titres « L’Ombre Bleue », « Il me dit… » et « Soror », sa famille musicale, ses études à l’École Estienne, ses influences et un premier EP prévu en 2027. Entretien également paru dans InDi(E) ArT CulTuRe N°1.",
    instagram: "If After Midnight sur Instagram : @if.music.official",
    sheet: "Fiche de l’épisode",
    alt: "Pochette du podcast UnCuT by InDi, animé par Melody Alex. Patrick",
  },
  en: {
    badge: "New · Episode 01",
    title: "UnCuT by InDi – Ep. 01 – If After Midnight",
    host: "An interview show hosted by Melody Alex. Patrick · No cuts, no editing",
    date: "Published on 26 November 2026 · 30 min 41 s",
    description:
      "UnCuT by InDi, InDi RaDio’s interview show hosted by Melody Alex. Patrick. Episode 01: If After Midnight, a performer and illustrator blending music and drawing — her songs, her musical family, her studies at École Estienne, her influences and a first EP planned for 2027. Also featured in InDi(E) ArT CulTuRe issue 1.",
    instagram: "If After Midnight on Instagram: @if.music.official",
    sheet: "Episode page",
    alt: "Cover of the UnCuT by InDi podcast hosted by Melody Alex. Patrick",
  },
} as const;

export function FeaturedUncutPodcast({ showSheetLink = true, titleAs = "h2" }: { showSheetLink?: boolean; titleAs?: "h1" | "h2" }) {
  const { lang } = useLang();
  const t = UNCUT_TXT[lang === "en" ? "en" : "fr"];
  const TitleTag = titleAs;
  return (
    <section className="grid gap-5 border-b pb-6 sm:grid-cols-[minmax(0,240px)_1fr] sm:items-center">
      <div className="mx-auto block w-full max-w-[280px]">
        <img src={cover.url} alt={t.alt} width={1920} height={1920} className="aspect-square w-full rounded object-contain" loading="lazy" />
      </div>
      <div className="min-w-0 space-y-3">
        <p className="text-xs font-bold uppercase text-primary">{t.badge}</p>
        <TitleTag className="text-2xl font-bold leading-tight">{t.title}</TitleTag>
        <p className="text-sm font-semibold">{t.host}</p>
        <p className="text-xs text-muted-foreground">{t.date}</p>
        <p className="text-sm">{t.description}</p>
        <LinkedShowLink episodeTitle={UNCUT_EPISODE.showTitle} />
        <InAppPodcastPlayer episode={UNCUT_EPISODE} showChapters={false} />
        <div className="flex flex-wrap gap-3 text-xs">
          {showSheetLink && (
            <Link to="/podcasts/episode/$slug" params={{ slug: UNCUT_EPISODE.slug }} className="font-semibold text-primary underline">{t.sheet}</Link>
          )}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted-foreground underline">
            {t.instagram} <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
