import React from "react";
import { Card } from "@/components";
import { getCreatorById } from "@/data";
import { lunaDashboard } from "@/data/dashboard";
import { formatUSD, formatDelta } from "@/lib/format";

/**
 * Stub screen — proves the dashboard data wiring (lunaDashboard + Luna's
 * creator record). Screen agents replace the body but should keep reading
 * from src/data/dashboard.ts the same way.
 */
export function Dashboard() {
  const creator = getCreatorById(lunaDashboard.creatorId);

  const stats = [
    { label: "Total Earnings", value: formatUSD(lunaDashboard.totalEarnings), delta: lunaDashboard.deltas.totalEarnings },
    { label: "Followers", value: lunaDashboard.followers.toLocaleString(), delta: lunaDashboard.deltas.followers },
    { label: "Design Sales", value: formatUSD(lunaDashboard.designSales), delta: lunaDashboard.deltas.designSales },
    { label: "Teaching Revenue", value: formatUSD(lunaDashboard.teachingRevenue), delta: lunaDashboard.deltas.teachingRevenue },
  ];

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-6">
      <p className="text-center text-xs text-taupe mb-4">
        Creator Dashboard — stub screen (foundation proof)
      </p>

      <p className="text-sm text-ink">Welcome back,</p>
      <h1 className="font-serif text-2xl font-bold text-ink mb-1">
        {creator?.name ?? "Creator"}
      </h1>
      <p className="text-xs text-taupe mb-4">{lunaDashboard.rangeLabel}</p>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {stats.map((s) => (
          <Card key={s.label}>
            <p className="text-xs text-taupe font-semibold">{s.label}</p>
            <p className="font-serif text-lg font-bold text-ink mt-1">{s.value}</p>
            <p className="text-xs text-gold font-semibold mt-1">
              ▲ {formatDelta(s.delta)} vs prior month
            </p>
          </Card>
        ))}
      </div>

      <p className="font-serif text-lg font-bold text-ink mb-2">Recent Activity</p>
      <div className="flex flex-col gap-2">
        {lunaDashboard.recentActivity.map((row) => (
          <Card key={row.id} className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-ink">{row.label}</p>
              <p className="text-xs text-taupe">{row.source}</p>
            </div>
            <span className="text-sm font-bold text-ink">+{formatUSD(row.amount)}</span>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
