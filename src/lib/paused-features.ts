/**
 * Fonctions mises en pause (pas supprimées) : leur code, leurs tables et leurs données restent en place.
 * Dédicaces : en pause depuis le 04/12/2026, la programmation radio en temps réel ne permet pas de les diffuser.
 * Pour réactiver : passer DEDICATIONS_PAUSED à false, puis remettre /dedicaces dans le sitemap,
 * llms.txt, le manifeste et les listes des scripts SEO.
 */
export const DEDICATIONS_PAUSED = true;

/** Badges impossibles à obtenir tant que la fonction est en pause : masqués, points déjà gagnés conservés. */
export const PAUSED_ACHIEVEMENT_KEYS: readonly string[] = DEDICATIONS_PAUSED ? ["dedicace_1", "dedicace_10"] : [];

export function isAchievementVisible(key: string) {
  return !PAUSED_ACHIEVEMENT_KEYS.includes(key);
}
