import { localizedStaticMeta } from "@/lib/og-static-head";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect } from "react";
import { Headphones } from "lucide-react";
import { EpisodeRow } from "@/components/EpisodeRow";
import { ShareButton } from "@/components/share/ShareButton";
import { ContentLikeButton, ContentRatingSection, ContentCommentsSection } from "@/components/content/ContentReactions";
import ogPodcasts from "@/assets/og-podcasts.jpg";
import { useT } from "@/lib/i18n";
import { TranslatedText } from "@/components/i18n/TranslatedText";
import { breadcrumbLd, HOME_CRUMB, SITE_ORIGIN } from "@/lib/seo-breadcrumb";
import { SmartImg } from "@/components/media/SmartImg";
import { FeaturedJovannaPodcast } from "@/components/FeaturedJovannaPodcast";
import { OfflineEpisodesList } from "@/components/podcast/OfflineEpisodesList";
import { UpcomingJovannaPodcast } from "@/components/podcast/UpcomingJovannaPodcast";
import jovannaCover from "@/assets/jovanna-episode-01-cover.jpg.asset.json";
import { JOVANNA_EPISODE, jovannaListeningUrl, UNCUT_EPISODE, uncutListeningUrl } from "@/lib/jovanna-podcast";
import { FeaturedUncutPodcast, UNCUT_TXT } from "@/components/FeaturedUncutPodcast";
import uncutCover from "@/assets/uncut-by-indi.jpeg.asset.json";

function uncutEpisodeLd(lang: string) {
  const en = lang === "en";
  const url = uncutListeningUrl(lang);
  const t = UNCUT_TXT[en ? "en" : "fr"];
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "PodcastEpisode",
      name: `${t.title} | InDi RaDio`,
      episodeNumber: UNCUT_EPISODE.episode,
      datePublished: UNCUT_EPISODE.publishedAt,
      timeRequired: `PT${Math.floor(UNCUT_EPISODE.durationSeconds / 60)}M${UNCUT_EPISODE.durationSeconds % 60}S`,
      inLanguage: "fr",
      url,
      image: `${SITE_ORIGIN}${uncutCover.url}`,
      description: t.description,
      actor: { "@type": "Person", name: UNCUT_EPISODE.host },
      potentialAction: { "@type": "ListenAction", target: url },
      partOfSeries: { "@type": "PodcastSeries", name: UNCUT_EPISODE.showTitle, url, publisher: { "@type": "Organization", name: "InDi RaDio" } },
    }),
  };
}

function jovannaEpisodeLd(lang: string) {
  const en = lang === "en";
  const url = jovannaListeningUrl(lang);
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "PodcastEpisode",
      name: `${JOVANNA_EPISODE.title} – ${en ? "Episode" : "Épisode"} 01 | InDi RaDio`,
      episodeNumber: JOVANNA_EPISODE.episode,
      datePublished: JOVANNA_EPISODE.publishedAt,
      timeRequired: `PT${Math.floor(JOVANNA_EPISODE.durationSeconds / 60)}M${JOVANNA_EPISODE.durationSeconds % 60}S`,
      inLanguage: "fr",
      url,
      image: `${SITE_ORIGIN}${jovannaCover.url}`,
      description: en
        ? "C’était mieux demain, hosted by Jovanna on InDi RaDio: independent music, discoveries and raw culture. Episode 01 with SLIFT, Shilpa Ray, Metro Verlaine, Loa Mercury and Rodolphe Burger."
        : "C’était mieux demain, l’émission de Jovanna sur InDi RaDio : musique indépendante, découvertes et culture brute. Épisode 01 avec SLIFT, Shilpa Ray, Metro Verlaine, Loa Mercury et Rodolphe Burger.",
      actor: { "@type": "Person", name: JOVANNA_EPISODE.host },
      potentialAction: { "@type": "ListenAction", target: url },
      partOfSeries: { "@type": "PodcastSeries", name: JOVANNA_EPISODE.title, url, publisher: { "@type": "Organization", name: "InDi RaDio" } },
    }),
  };
}

const OG_PODCASTS = `https://www.radio.indi-art-culture.com${ogPodcasts}`;
const SITE = "https://www.radio.indi-art-culture.com";

export const Route = createFileRoute("/podcasts")({
  head: async ({ match }) => ({
    meta: await localizedStaticMeta("/podcasts", match.search, [
      { title: "InDi RaDio - Podcasts et émissions - Radio 100% musique indé sans pub" },
      { name: "description", content: "Écoute les podcasts d'InDi RaDio : interviews, émissions et chroniques d'artistes indépendants sur la radio 24/7 de la musique indépendante." },
      { name: "keywords", content: "C'était mieux demain, Jovanna, podcast Jovanna, UnCuT by InDi, Melody Alex. Patrick, If After Midnight, radio musique indépendante, podcasts indépendants, interviews artistes indépendants, radio sans pub, InDi RaDio" },
      { property: "og:title", content: "InDi RaDio - Podcasts et émissions - Radio 100% musique indé sans pub" },
      { property: "og:description", content: "Écoute les podcasts d'InDi RaDio : interviews, émissions et chroniques d'artistes indépendants sur la radio 24/7 de la musique indépendante." },
      { property: "og:url", content: "https://www.radio.indi-art-culture.com/podcasts" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_PODCASTS },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "InDi RaDio - Podcasts et émissions - Radio 100% musique indé sans pub" },
      { name: "twitter:description", content: "Écoute les podcasts d'InDi RaDio : interviews, émissions et chroniques d'artistes indépendants sur la radio 24/7 de la musique indépendante." },
      { name: "twitter:image", content: OG_PODCASTS },
    ]),
    links: [{ rel: "canonical", href: "https://www.radio.indi-art-culture.com/podcasts" }],
    scripts: [
      breadcrumbLd([
        HOME_CRUMB,
        { name: "Podcasts", url: `${SITE_ORIGIN}/podcasts` },
      ]),
      jovannaEpisodeLd((match.search as { hl?: string } | undefined)?.hl === "en" ? "en" : "fr"),
      uncutEpisodeLd((match.search as { hl?: string } | undefined)?.hl === "en" ? "en" : "fr"),
    ],
  }),
  component: PodcastsPage,
});

function PodcastsPage() {
  const t = useT();
  const [openId, setOpenId] = useState<string | null>(null);
  const { data: podcasts = [] } = useQuery({
    queryKey: ["podcasts"],
    queryFn: async () => {
      const { data } = await supabase.from("podcasts").select("*").order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  useEffect(() => {
    if (!podcasts.length) return;
    const scripts: HTMLScriptElement[] = [];
    for (const p of podcasts) {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.setAttribute("data-podcast-ld", p.id);
      s.text = JSON.stringify({
        "@context": "https://schema.org",
        "@type": ["PodcastSeries", "AudioPodcast"],
        name: p.title,
        description: p.description ?? p.title,
        url: `${SITE}/podcasts#podcast-${p.id}`,
        image: p.cover_url || OG_PODCASTS,
        inLanguage: "fr-FR",
        publisher: { "@id": `${SITE}/#org` },
        ...(p.external_url ? { sameAs: p.external_url } : {}),
      });
      document.head.appendChild(s);
      scripts.push(s);
    }
    return () => scripts.forEach((s) => s.remove());
  }, [podcasts]);

  return (
    <div className="space-y-4">
      <h1 className="section-title">{t("page.podcasts.title")}</h1>
      <UpcomingJovannaPodcast />
      <FeaturedJovannaPodcast />
      <FeaturedUncutPodcast />
      <OfflineEpisodesList />
      <div className="grid grid-cols-2 gap-3">
        {podcasts.map((p) => (
          <div key={p.id} className="card-brut relative overflow-hidden">
            <div className="absolute right-1.5 top-1.5 z-10">
              <ShareButton
                target={{
                  url: `/podcasts#podcast-${p.id}`,
                  title: `${p.title} — Podcasts Indi Radio`,
                  text: p.description ?? p.title,
                }}
                className="bg-background/80 backdrop-blur"
              />
            </div>
            <button onClick={() => setOpenId(openId === p.id ? null : p.id)} id={`podcast-${p.id}`} className="block w-full scroll-mt-24 text-left">
            <div className="aspect-square bg-muted">
              {p.cover_url ? (
                <SmartImg
                  src={p.cover_url}
                  width={400}
                  height={400}
                  responsive={[200, 400, 600]}
                  alt={p.title}
                  className="size-full object-cover"
                />
              ) : (
                <div className="grid size-full place-items-center"><Headphones className="size-8 text-muted-foreground" /></div>
              )}
            </div>
            <div className="p-2">
              <TranslatedText as="div" className="truncate text-sm font-semibold" entityType="podcast" entityKey={p.id} field="title" text={p.title} />
              {p.description && (
                <TranslatedText as="div" className="line-clamp-2 text-xs text-muted-foreground" entityType="podcast" entityKey={p.id} field="description" text={p.description} />
              )}
              {p.duration_seconds ? (
                <div className="mt-0.5 text-[10px] font-medium uppercase tracking-widest text-primary">
                  {Math.round(p.duration_seconds / 60)} min
                </div>
              ) : null}
            </div>
            </button>
          </div>
        ))}
      </div>

      {openId && <PodcastEpisodes podcastId={openId} />}
    </div>
  );
}

function PodcastEpisodes({ podcastId }: { podcastId: string }) {
  const t = useT();
  const { data: episodes = [] } = useQuery({
    queryKey: ["episodes", podcastId],
    queryFn: async () => {
      const { data } = await supabase.from("episodes").select("*").eq("podcast_id", podcastId).order("published_at", { ascending: false });
      return data ?? [];
    },
  });

  return (
    <section className="space-y-2">
      <div className="card-brut space-y-3 p-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary">{t("page.podcasts.rate")}</h2>
          <ContentLikeButton contentType="podcast" contentId={podcastId} />
        </div>
        <ContentRatingSection contentType="podcast" contentId={podcastId} />
        <div className="border-t pt-3">
          <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">{t("page.podcasts.commentsTitle")}</h3>
          <ContentCommentsSection contentType="podcast" contentId={podcastId} />
        </div>
      </div>
      <h2 className="text-sm font-bold uppercase tracking-widest text-primary">{t("page.podcasts.episodes")}</h2>
      {episodes.length === 0 && <div className="card-brut p-3 text-sm text-muted-foreground">{t("page.podcasts.noEpisode")}</div>}
      {episodes.map((ep) => <EpisodeRow key={ep.id} ep={ep} />)}
    </section>
  );
}