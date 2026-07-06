import React from "react";
import { useLanguage } from "@/i18n/LanguageProvider";

export type DashboardTabKey = "overview" | "analytics" | "payouts" | "tools";

// Key order only — labels are looked up from t.dashboard.tabs at render time
// so they stay in sync with the active language.
export const DASHBOARD_TABS: { key: DashboardTabKey }[] = [
  { key: "overview" },
  { key: "analytics" },
  { key: "payouts" },
  { key: "tools" },
];

export interface DashboardTabsProps {
  active: DashboardTabKey;
  onChange: (key: DashboardTabKey) => void;
  className?: string;
}

/** Overview / Analytics / Payouts / Tools tab strip — active = black text + black underline. */
export function DashboardTabs({ active, onChange, className = "" }: DashboardTabsProps) {
  const { t } = useLanguage();
  return (
    <div className={`flex items-center gap-5 border-b border-ink/10 ${className}`.trim()}>
      {DASHBOARD_TABS.map((tab) => {
        const isActive = tab.key === active;
        return (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            className={`relative pb-2.5 text-sm font-semibold transition-colors ${
              isActive ? "text-ink" : "text-taupe"
            }`}
          >
            {t.dashboard.tabs[tab.key]}
            {isActive && (
              <span className="absolute left-0 right-0 -bottom-px h-[2px] bg-ink rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
}
