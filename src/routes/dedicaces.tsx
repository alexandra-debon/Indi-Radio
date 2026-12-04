import { localizedStaticMeta } from "@/lib/og-static-head";
import { createFileRoute } from "@tanstack/react-router";
import { StreamingCenterRequestWidget } from "@/components/dedications/StreamingCenterRequestWidget";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/dedicaces")({
  head: async ({ match }) => ({
    meta: await localizedStaticMeta("/dedicaces", match.search, [
      { title: "Dédicaces — Radio 24/7 de la musique indépendante InDi RaDio" },
      { name: "description", content: "Envoie ta dédicace à l'antenne d'InDi RaDio, la radio 24/7 de la musique indépendante, sans pub." },
      { name: "keywords", content: "radio gratuite, radio musique indépendante, radio sans pub, dédicaces radio, musique à la demande, InDi RaDio" },
      { property: "og:title", content: "Dédicaces — Radio 24/7 de la musique indépendante InDi RaDio" },
      { property: "og:description", content: "Envoie ta dédicace à l'antenne d'InDi RaDio, la radio 24/7 de la musique indépendante, sans pub." },
      { name: "twitter:title", content: "Dédicaces — Radio 24/7 de la musique indépendante InDi RaDio" },
      { name: "twitter:description", content: "Envoie ta dédicace à l'antenne d'InDi RaDio, la radio 24/7 de la musique indépendante, sans pub." },
      { property: "og:url", content: "https://www.radio.indi-art-culture.com/dedicaces" },
      { property: "og:type", content: "website" },
    ]),
    links: [{ rel: "canonical", href: "https://www.radio.indi-art-culture.com/dedicaces" }],
  }),
  component: DedicacesPage,
});

function DedicacesPage() {
  const t = useT();
  return (
    <div className="space-y-4">
      <h1 className="section-title">{t("page.dedications.title")}</h1>
      <p className="text-sm text-muted-foreground">{t("page.dedications.intro")}</p>
      {/* L'ancien formulaire (LegacyDedicationForm) est conservé dans le code, non affiché. */}
      <StreamingCenterRequestWidget />
    </div>
  );
}
