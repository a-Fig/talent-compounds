import React, { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, SectionHeader } from "@/components";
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
import { StudioHeader } from "./dashboard/StudioHeader";

const TAB_KEYS = DASHBOARD_TABS.map((t) => t.key);

function isDashboardTabKey(value: string | undefined): value is DashboardTabKey {
  return !!value && (TAB_KEYS as string[]).includes(value);
}

// Bottom-nav destinations that are NOT part of the Overview/Analytics/
// Payouts/Tools tab strip (see DashboardTabs.tsx) — these are separate
// studio screens reached from BottomNav's creator variant
// (Home/Bookings/Clients/Sales/Menu), not sub-tabs of Overview. Each one
// renders its own studio-styled ComingSoonPanel rather than silently
// falling back to Overview.
const NAV_ONLY_TABS = ["bookings", "clients", "sales"] as const;
type NavOnlyTab = (typeof NAV_ONLY_TABS)[number];

function isNavOnlyTab(value: string | undefined): value is NavOnlyTab {
  return !!value && (NAV_ONLY_TABS as readonly string[]).includes(value);
}

/**
 * Creator Dashboard — Overview / Analytics / Payouts / Tools, per
 * docs/design-language.md §Screens.4. Handles /dashboard and /dashboard/:tab.
 * The :tab param is overloaded across two independent concepts that share
 * the route space: DashboardTabs (analytics/payouts/tools, sub-tabs shown
 * inside this Overview shell) and BottomNav's creator destinations
 * (bookings/clients/sales render here as distinct ComingSoonPanel states;
 * menu renders a fully separate screen, StudioMenu).
 */
export function Dashboard() {
  const { tab } = useParams<{ tab: string }>();
  const navigate = useNavigate();
  const { t, lang } = useLanguage();
  const creator = getCreatorById(lunaDashboard.creatorId);

  const activeTab = isDashboardTabKey(tab) ? tab : "overview";
  const navOnlyTab = isNavOnlyTab(tab) ? tab : undefined;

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
      <StudioHeader name={creator?.name ?? "Creator"} avatar={creator?.avatar} className="mb-5" />

      {navOnlyTab ? (
        // Bottom-nav destinations (Bookings/Clients/Sales) are siblings of
        // Overview, not DashboardTabs sub-tabs — no tab strip here.
        <ComingSoonPanel
          title={t.dashboard.comingSoon[navOnlyTab].title}
          description={t.dashboard.comingSoon[navOnlyTab].description}
        />
      ) : (
        <>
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
        </>
      )}
    </div>
  );
}

export default Dashboard;
