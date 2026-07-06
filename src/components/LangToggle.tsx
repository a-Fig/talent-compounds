import React from "react";
import { useLanguage } from "@/i18n/LanguageProvider";

export interface LangToggleProps {
  className?: string;
}

/**
 * Compact pill segmented control "EN | VI". Active segment styled with the
 * existing gold/ink tokens (matches Chip's selected treatment). Accessible:
 * role="group" with an aria-label, aria-pressed per segment.
 */
export function LangToggle({ className = "" }: LangToggleProps) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.langToggle.label}
      className={`inline-flex items-center rounded-full border border-ink/15 bg-cream p-0.5 text-xs font-semibold ${className}`.trim()}
    >
      <button
        type="button"
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}
        className={`px-2.5 py-1 rounded-full transition-colors ${
          lang === "en" ? "bg-gold/25 text-ink" : "text-taupe"
        }`}
      >
        {t.langToggle.en}
      </button>
      <button
        type="button"
        aria-pressed={lang === "vi"}
        onClick={() => setLang("vi")}
        className={`px-2.5 py-1 rounded-full transition-colors ${
          lang === "vi" ? "bg-gold/25 text-ink" : "text-taupe"
        }`}
      >
        {t.langToggle.vi}
      </button>
    </div>
  );
}

export default LangToggle;
