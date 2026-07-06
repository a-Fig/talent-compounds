import type { Lang } from "./LanguageProvider";

/**
 * Localized "July 6, 2026" / "6 Tháng 7, 2026" style date label for the
 * booking flow's fixed July 2026 calendar. Not a general date library —
 * scoped to the one hard-coded month the mock booking flow uses.
 */
export function formatJulyDate(day: number, lang: Lang): string {
  return lang === "vi" ? `${day} Tháng 7, 2026` : `July ${day}, 2026`;
}
