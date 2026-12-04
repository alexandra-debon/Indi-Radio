import type { Lang } from "./dict";

export type SeoEntry = {
  title: string;
  description: string;
};

export type SeoBundle = Record<Lang, SeoEntry>;

// Static routes (exact pathname match). Dynamic routes handled by prefix map below.
export const STATIC_SEO: Record<string, SeoBundle> = {
  "/": {
    fr: {
      title: "InDi RaDio - Hub InDi ArT CulTuRe - Radio 100% musique indé sans pub - réseau social",
      description:
        "InDi RaDio, le Hub InDi ArT CulTuRe : radio gratuite 24/7 100 % musique indé sans pub et réseau social des artistes et auditeurs indépendants.",
    },
    en: {
      title: "InDi RaDio - InDi ArT CulTuRe Hub - 100% Ad-Free Indie Music Radio - Social Network",
      description:
        "InDi RaDio, the InDi ArT CulTuRe hub: free 24/7 independent music radio, 100% indie music and culture, ad-free, no news.",
    },
  },
  "/about": {
    fr: {
      title: "À propos — Radio gratuite 24/7 de la musique indépendante InDi RaDio",
      description: "InDi RaDio, radio gratuite 24/7 de la musique indépendante, sans pub, sans info. Découvre la mission, l'équipe et le réseau social musique d'InDi ArT CulTuRe.",
    },
    en: {
      title: "About — Free 24/7 Independent Music Radio InDi RaDio",
      description: "InDi RaDio, free independent music radio 24/7 ad-free, no news. Discover the mission, team and music social network behind InDi ArT CulTuRe.",
    },
  },
  "/actus": {
    fr: { title: "Blog InDi ArT CulTuRe — Radio 24/7 de la musique indépendante InDi RaDio", description: "Toute l'actu de la scène indépendante et du réseau social musique InDi ArT CulTuRe sur la radio 24/7 de la musique indépendante." },
    en: { title: "Blog InDi ArT CulTuRe — 24/7 Independent Music Radio InDi RaDio", description: "All the news from the independent scene and the InDi RaDio music social network on 24/7 independent music radio." },
  },
  "/podcasts": {
    fr: { title: "InDi RaDio - Podcasts et émissions - Radio 100% musique indé sans pub", description: "Écoute les podcasts d'InDi RaDio : interviews, émissions et chroniques d'artistes indépendants sur la radio 24/7 de la musique indépendante." },
    en: { title: "InDi RaDio - Podcasts & Shows - 100% Ad-Free Indie Music Radio", description: "Listen to InDi RaDio podcasts: interviews, shows and columns from independent artists on the 24/7 independent music radio." },
  },
  "/emissions": {
    fr: { title: "Émissions — Radio 24/7 de la musique indépendante InDi RaDio", description: "Retrouve toutes les émissions d'InDi RaDio et leurs épisodes en replay sur la radio 24/7 de la musique indépendante, sans pub." },
    en: { title: "Shows — 24/7 Independent Music Radio InDi RaDio", description: "Browse every InDi RaDio show and catch up on episodes on 24/7 independent music radio." },
  },
  "/chroniques": {
    fr: { title: "Chroniques — Radio 24/7 de la musique indépendante InDi RaDio", description: "Les chroniques audio d'InDi RaDio : coups de cœur, critiques et découvertes sur la radio 24/7 de la musique indépendante, sans pub." },
    en: { title: "Columns — 24/7 Independent Music Radio InDi RaDio", description: "InDi RaDio audio columns: favorites, reviews and discoveries on 24/7 independent music radio." },
  },
  "/magazines": {
    fr: { title: "InDi RaDio - Magazine InDi ArT CulTuRe - Musique et culture indé", description: "Feuillette le magazine interactif Indi Art Culture, le magazine de la radio 24/7 de la musique indépendante et du réseau social musique." },
    en: { title: "InDi RaDio - InDi ArT CulTuRe Magazine - Indie Music & Culture", description: "Flip through the interactive Indi Art Culture magazine, the 24/7 independent music radio and music social network magazine." },
  },
  "/clips": {
    fr: { title: "Clip Addict — Radio 24/7 de la musique indépendante InDi RaDio", description: "La playlist vidéo des clips indépendants sélectionnés par InDi RaDio sur la radio 24/7 de la musique indépendante, sans pub." },
    en: { title: "Clip Addict — 24/7 Independent Music Radio InDi RaDio", description: "The video playlist of independent music clips curated by InDi RaDio on 24/7 independent music radio ad-free." },
  },
  "/redak-village": {
    fr: { title: "RéDaK'Village — Les articles de la communauté InDi RaDio", description: "RéDaK'Village : l'espace d'écriture de la communauté InDi RaDio. Articles sur la musique indé et la culture indé signés par les auditeurs, artistes et médias." },
    en: { title: "RéDaK'Village — Articles by the InDi RaDio community", description: "RéDaK'Village: the writing space of the InDi RaDio community. Articles about indie music and indie culture written by listeners, artists and media." },
  },
  "/chart": {
    fr: { title: "Top 25 des titres — Radio 24/7 de la musique indépendante InDi RaDio", description: "Le classement des 25 titres les plus aimés par la communauté de la radio 24/7 de la musique indépendante InDi RaDio." },
    en: { title: "Top 25 Tracks — 24/7 Independent Music Radio InDi RaDio", description: "The chart of the 25 most-loved tracks by the 24/7 independent music radio community InDi RaDio." },
  },
  "/top": {
    fr: { title: "Top podcasts & chroniques — Radio 24/7 de la musique indépendante InDi RaDio", description: "Les podcasts et chroniques les plus écoutés sur la radio 24/7 de la musique indépendante InDi RaDio." },
    en: { title: "Top podcasts & columns — 24/7 Independent Music Radio InDi RaDio", description: "The most-listened podcasts and columns on InDi RaDio, the 24/7 independent music radio and music social network." },
  },
  "/top-users": {
    fr: { title: "Top 25 utilisateurs — Radio 24/7 de la musique indépendante InDi RaDio", description: "Les 25 utilisateurs les plus actifs de la communauté InDi RaDio, le réseau social musique de la radio 24/7 de la musique indépendante." },
    en: { title: "Top 25 Users — 24/7 Independent Music Radio InDi RaDio", description: "The 25 most active users in the InDi RaDio music social network community on 24/7 independent music radio." },
  },
  "/dedicaces": {
    fr: { title: "Dédicaces — Radio 24/7 de la musique indépendante InDi RaDio", description: "Envoie une dédicace à l'antenne d'InDi RaDio, la radio 24/7 de la musique indépendante, sans pub." },
    en: { title: "Dedications & Music on Demand — 24/7 Independent Music Radio InDi RaDio", description: "Pick a track and send your dedication on air on InDi RaDio, the ad-free 24/7 independent music radio." },
  },
  "/contact": {
    fr: { title: "Contact — Radio 24/7 de la musique indépendante InDi RaDio", description: "Contacte l'équipe InDi RaDio, la radio 24/7 de la musique indépendante, sans pub, et InDi ArT CulTuRe." },
    en: { title: "Contact — 24/7 Independent Music Radio InDi RaDio", description: "Get in touch with the InDi RaDio team on 24/7 independent music radio ad-free, and InDi ArT CulTuRe." },
  },
  "/soumission-artistes": {
    fr: { title: "Soumission artistes — Radio 24/7 de la musique indépendante InDi RaDio", description: "Artistes indépendants : proposez vos titres à la diffusion sur la radio 24/7 de la musique indépendante InDi RaDio." },
    en: { title: "Artist submissions — 24/7 Independent Music Radio InDi RaDio", description: "Independent artists: submit your tracks to be played on InDi RaDio, the 24/7 independent music radio and music social network." },
  },
  "/newsletter": {
    fr: { title: "Newsletter — Radio 24/7 de la musique indépendante InDi RaDio", description: "Inscris-toi à la newsletter InDi RaDio, la radio 24/7 de la musique indépendante, sans pub, et reste connecté à la scène indé." },
    en: { title: "Newsletter — 24/7 Independent Music Radio InDi RaDio", description: "Subscribe to the InDi RaDio newsletter on 24/7 independent music radio ad-free, and stay tuned to the indie scene." },
  },
  "/privacy": {
    fr: { title: "Politique de confidentialité — Radio 24/7 de la musique indépendante InDi RaDio", description: "Comment InDi RaDio, la radio 24/7 de la musique indépendante, protège et traite tes données personnelles." },
    en: { title: "Privacy Policy — 24/7 Independent Music Radio InDi RaDio", description: "How InDi RaDio, the 24/7 independent music radio, protects and processes your personal data." },
  },
  "/terms": {
    fr: { title: "Conditions d'utilisation — Radio 24/7 de la musique indépendante InDi RaDio", description: "Les conditions générales d'utilisation d'InDi RaDio, la radio 24/7 de la musique indépendante et le réseau social musique." },
    en: { title: "Terms of Use — 24/7 Independent Music Radio InDi RaDio", description: "The terms of use for InDi RaDio, the 24/7 independent music radio." },
  },
  "/auth": {
    fr: { title: "Connexion — InDi RaDio", description: "Connecte-toi à ton compte InDi RaDio." },
    en: { title: "Sign in — InDi RaDio", description: "Sign in to your InDi RaDio account." },
  },
  "/reset-password": {
    fr: { title: "Réinitialiser le mot de passe — InDi RaDio", description: "Réinitialise ton mot de passe InDi RaDio." },
    en: { title: "Reset password — InDi RaDio", description: "Reset your InDi RaDio password." },
  },
  "/playlists": {
    fr: { title: "Playlists InDi RaDio — Radio 24/7 de la musique indépendante", description: "IndéGraal, InDiscovery et playlists thématiques : les sélections Spotify et Apple Music de la radio 24/7 de la musique indépendante." },
    en: { title: "InDi RaDio Playlists — 24/7 Independent Music Radio", description: "IndéGraal, InDiscovery and themed playlists: the Spotify and Apple Music selections of the 24/7 independent music radio." },
  },
  "/coups-de-coeur": {
    fr: { title: "Coups de cœur — Radio 24/7 de la musique indépendante InDi RaDio", description: "Les coups de cœur de la rédaction InDi RaDio : titres et albums indépendants à découvrir sur la radio 24/7 de la musique indépendante." },
    en: { title: "Editor's Picks — 24/7 Independent Music Radio InDi RaDio", description: "InDi RaDio editorial favorites: independent tracks and albums to discover on the 24/7 independent music radio, ad-free." },
  },
  "/artistes": {
    fr: { title: "InDi RaDio - Galerie des artistes indépendants - Radio 100% musique indé", description: "Découvre les artistes indépendants certifiés présents sur InDi RaDio, la radio 24/7 de la musique indépendante et son réseau social musique." },
    en: { title: "InDi RaDio - Independent Artist Gallery - 100% Indie Music Radio", description: "Meet the certified independent artists featured on InDi RaDio, the 24/7 independent music radio and its music social network." },
  },
};

/**
 * Repli pour les routes dynamiques (correspondance par plus long préfixe).
 * Ces libellés sont volontairement génériques : ils ne servent QUE si la page
 * n'a pas fourni son propre titre/description issus du contenu réel.
 */
export const PREFIX_SEO: Array<{ prefix: string; bundle: SeoBundle }> = [
  { prefix: "/actus/", bundle: {
    fr: { title: "Article — Blog InDi ArT CulTuRe", description: "Article indépendant publié sur le Blog InDi ArT CulTuRe d'InDi RaDio." },
    en: { title: "Article — Blog InDi ArT CulTuRe", description: "Independent article published on the InDi ArT CulTuRe Blog by InDi RaDio." },
  } },
  { prefix: "/emissions/", bundle: {
    fr: { title: "Émission — InDi RaDio", description: "Découvre cette émission d'InDi RaDio et ses épisodes." },
    en: { title: "Show — InDi RaDio", description: "Discover this InDi RaDio show and its episodes." },
  } },
  { prefix: "/episodes/", bundle: {
    fr: { title: "Épisode — InDi RaDio", description: "Écoute cet épisode en replay sur InDi RaDio." },
    en: { title: "Episode — InDi RaDio", description: "Listen to this episode on demand on InDi RaDio." },
  } },
  { prefix: "/chroniques/", bundle: {
    fr: { title: "Chronique — InDi RaDio", description: "Chronique audio publiée sur InDi RaDio." },
    en: { title: "Column — InDi RaDio", description: "Audio column published on InDi RaDio." },
  } },
  { prefix: "/magazines/", bundle: {
    fr: { title: "Magazine — Indi Art Culture", description: "Numéro interactif du magazine Indi Art Culture." },
    en: { title: "Magazine — Indi Art Culture", description: "Interactive issue of the Indi Art Culture magazine." },
  } },
  { prefix: "/clips/", bundle: {
    fr: { title: "Clip — InDi RaDio", description: "Clip vidéo indépendant sélectionné par InDi RaDio." },
    en: { title: "Clip — InDi RaDio", description: "Independent music video curated by InDi RaDio." },
  } },
  { prefix: "/p/", bundle: {
    fr: { title: "Publication — InDi RaDio", description: "Publication du mur social InDi RaDio." },
    en: { title: "Post — InDi RaDio", description: "Post from the InDi RaDio social wall." },
  } },
  { prefix: "/tag/", bundle: {
    fr: { title: "Hashtag — InDi RaDio", description: "Toutes les publications autour de ce hashtag sur InDi RaDio." },
    en: { title: "Hashtag — InDi RaDio", description: "All posts tagged with this hashtag on InDi RaDio." },
  } },
  { prefix: "/u/", bundle: {
    fr: { title: "Profil — InDi RaDio", description: "Profil public d'un membre de la communauté InDi RaDio." },
    en: { title: "Profile — InDi RaDio", description: "Public profile of an InDi RaDio community member." },
  } },
  { prefix: "/playlists/", bundle: {
    fr: { title: "Playlist — InDi RaDio", description: "Playlist de la scène indépendante sélectionnée par InDi RaDio." },
    en: { title: "Playlist — InDi RaDio", description: "Independent scene playlist curated by InDi RaDio." },
  } },
];

export interface SeoMatch {
  bundle: SeoBundle;
  /** true = libellé générique de repli (route dynamique). */
  fallback: boolean;
}

/** Longueur maximale affichée par Google pour une description. */
export const DESCRIPTION_MAX = 155;

/** Tronque proprement une description sur une frontière de mot. */
export function clampDescription(input: string, max = DESCRIPTION_MAX): string {
  const text = input.replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  return text.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}

export function resolveSeoMatch(pathname: string): SeoMatch | null {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const exact = STATIC_SEO[clean];
  if (exact) return { bundle: exact, fallback: false };
  // longest prefix wins
  let best: SeoBundle | null = null;
  let bestLen = -1;
  for (const { prefix, bundle } of PREFIX_SEO) {
    if (pathname.startsWith(prefix) && prefix.length > bestLen) {
      best = bundle;
      bestLen = prefix.length;
    }
  }
  return best ? { bundle: best, fallback: true } : null;
}

export function resolveSeo(pathname: string): SeoBundle | null {
  return resolveSeoMatch(pathname)?.bundle ?? null;
}