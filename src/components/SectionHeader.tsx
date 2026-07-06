import React from "react";
import { useT } from "@/i18n/LanguageProvider";

export interface SectionHeaderProps {
  title: string;
  onSeeAll?: () => void;
  seeAllHref?: string;
  className?: string;
}

export function SectionHeader({ title, onSeeAll, seeAllHref, className = "" }: SectionHeaderProps) {
  const t = useT();
  const showSeeAll = Boolean(onSeeAll || seeAllHref);

  return (
    <div className={`flex items-center justify-between ${className}`.trim()}>
      <h2 className="font-serif text-xl font-bold text-ink leading-tight max-w-[78%]">
        {title}
      </h2>
      {showSeeAll &&
        (seeAllHref ? (
          <a
            href={seeAllHref}
            className="text-gold text-sm font-semibold whitespace-nowrap active:opacity-60 transition-opacity motion-reduce:transition-none"
          >
            {t.common.seeAll}
          </a>
        ) : (
          <button
            onClick={onSeeAll}
            className="text-gold text-sm font-semibold whitespace-nowrap active:opacity-60 transition-opacity motion-reduce:transition-none"
          >
            {t.common.seeAll}
          </button>
        ))}
    </div>
  );
}
