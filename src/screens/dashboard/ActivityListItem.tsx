import React from "react";
import { Photo } from "@/components";
import { formatUSD } from "@/lib/format";
import type { ActivityRow } from "@/data/types";
import { useLanguage } from "@/i18n/LanguageProvider";

export interface ActivityListItemProps {
  row: ActivityRow;
  showDivider: boolean;
}

/** One Recent Activity row: thumbnail, title, source/date, +$amount in gold-tinted positive style. */
export function ActivityListItem({ row, showDivider }: ActivityListItemProps) {
  const { lang } = useLanguage();
  return (
    <div
      className={`flex items-center gap-3 py-3 ${
        showDivider ? "border-b border-ink/10" : ""
      }`}
    >
      <div className="w-12 h-12 flex-shrink-0">
        <Photo src={row.photo} alt="" aspectRatio="1/1" rounded="rounded-xl" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-ink truncate">{row.label[lang]}</p>
        <p className="text-xs text-taupe">{row.source[lang]}</p>
      </div>
      <span className="text-sm font-bold text-gold tabular-nums flex-shrink-0">
        +{formatUSD(row.amount)}
      </span>
    </div>
  );
}
