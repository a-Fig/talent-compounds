import React from "react";

export type DashboardTabKey = "overview" | "analytics" | "payouts" | "tools";

export interface DashboardTabDef {
  key: DashboardTabKey;
  label: string;
}

export const DASHBOARD_TABS: DashboardTabDef[] = [
  { key: "overview", label: "Overview" },
  { key: "analytics", label: "Analytics" },
  { key: "payouts", label: "Payouts" },
  { key: "tools", label: "Tools" },
];

export interface DashboardTabsProps {
  active: DashboardTabKey;
  onChange: (key: DashboardTabKey) => void;
  className?: string;
}

/** Overview / Analytics / Payouts / Tools tab strip — active = black text + black underline. */
export function DashboardTabs({ active, onChange, className = "" }: DashboardTabsProps) {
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
            {tab.label}
            {isActive && (
              <span className="absolute left-0 right-0 -bottom-px h-[2px] bg-ink rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
}
