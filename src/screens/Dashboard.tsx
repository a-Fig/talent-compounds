import React, { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Avatar, Card, LangToggle, SectionHeader } from "@/components";
import { getCreatorById } from "@/data";
import { lunaDashboard } from "@/data/dashboard";
import { formatUSD } from "@/lib/format";
import { useLanguage } from "@/i18n/LanguageProvider";
import { DASHBOARD_TABS, DashboardTabs, type DashboardTabKey } from "./dashboard/DashboardTabs";
import { DateRangePill } from "./dashboard/DateRangePill";
import { StatCard } from "./dashboard/StatCard";
import { EarningsChart } from "./dashboard/EarningsChart";
import { ActivityListItem } from "./dashboard/ActivityListItem";
import { ComingSoonPanel } from "./dashboard/ComingSoonPanel";

const TAB_KEYS = DASHBOARD_TABS.map((t) => t.key);

function isDashboardTabKey(value: string | undefined): value is DashboardTabKey {
  return !!value && (TAB_KEYS as string[]).includes(value);
}

/**
 * Creator Dashboard — Overview / Analytics / Payouts / Tools, per
 * docs/design-language.md §Screens.4. Handles both /dashboard and
 * /dashboard/:tab (route param drives the active tab; unknown/missing
 * params fall back to Overview).
 */
export function Dashboard() {
  const { tab } = useParams<{ tab: string }>();
  const navigate = useNavigate();
  const { t, lang } = useLanguage();
  const creator = getCreatorById(lunaDashboard.creatorId);

  const routeTab = isDashboardTabKey(tab) ? tab : "overview";
  const activeTab = routeTab;

  const handleTabChange = (key: DashboardTabKey) => {
    navigate(key === "overview" ? "/dashboard" : `/dashboard/${key}`);
  };

  const stats = useMemo(
    () => [
      {
        label: t.dashboard.stats.totalEarnings,
        value: formatUSD(lunaDashboard.totalEarnings),
        delta: lunaDashboard.deltas.totalEarnings,
      },
      {
        label: t.dashboard.stats.followers,
        value: lunaDashboard.followers.toLocaleString(),
        delta: lunaDashboard.deltas.followers,
      },
      {
        label: t.dashboard.stats.designSales,
        value: formatUSD(lunaDashboard.designSales),
        delta: lunaDashboard.deltas.designSales,
      },
      {
        label: t.dashboard.stats.teachingRevenue,
        value: formatUSD(lunaDashboard.teachingRevenue),
        delta: lunaDashboard.deltas.teachingRevenue,
      },
    ],
    [t]
  );

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-5 pb-6">
      {/* Header */}
      <button
        type="button"
        onClick={() => navigate("/")}
        className="flex items-center gap-1 text-sm text-taupe mb-3 active:opacity-60 transition-opacity motion-reduce:transition-none"
        aria-label={t.dashboard.backToDiscover}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" />
        </svg>
        {t.dashboard.backToDiscover}
      </button>
      <div className="flex items-start justify-between mb-5">
        <div>
          <p className="text-sm text-taupe">{t.dashboard.welcomeBack}</p>
          <h1 className="font-serif text-2xl font-bold text-ink leading-tight">
            {creator?.name ?? "Creator"}
          </h1>
        </div>
        <div className="flex items-center gap-2.5">
          <LangToggle />
          <Avatar src={creator?.avatar} alt="" size="md" />
        </div>
      </div>

      {/* Tabs */}
      <DashboardTabs active={activeTab} onChange={handleTabChange} className="mb-4" />

      {activeTab === "overview" ? (
        <>
          {/* Date range control */}
          <div className="flex justify-end mb-4">
            <DateRangePill label={lunaDashboard.rangeLabel[lang]} />
          </div>

          {/* 2x2 stat grid */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {stats.map((s) => (
              <StatCard
                key={s.label}
                label={s.label}
                value={s.value}
                delta={s.delta}
                deltaSuffix={t.dashboard.vsPrevSuffix}
              />
            ))}
          </div>

          {/* Earnings Overview — centerpiece chart */}
          <Card className="mb-6">
            <p className="font-serif text-lg font-bold text-ink mb-3">{t.dashboard.earningsOverview}</p>
            <EarningsChart data={lunaDashboard.earningsSeries} />
          </Card>

          {/* Recent Activity */}
          <SectionHeader title={t.dashboard.recentActivity} className="mb-1" />
          <Card padded={false} className="px-4">
            {lunaDashboard.recentActivity.map((row, i) => (
              <ActivityListItem
                key={row.id}
                row={row}
                showDivider={i < lunaDashboard.recentActivity.length - 1}
              />
            ))}
          </Card>
        </>
      ) : (
        <ComingSoonPanel
          title={t.dashboard.comingSoon[activeTab].title}
          description={t.dashboard.comingSoon[activeTab].description}
        />
      )}
    </div>
  );
}

export default Dashboard;
