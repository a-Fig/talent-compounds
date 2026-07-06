import React from "react";
import { Card } from "@/components";
import { formatDelta } from "@/lib/format";

export interface StatCardProps {
  label: string;
  value: string;
  delta: number;
  deltaSuffix?: string;
}

/** One tile of the 2x2 stat grid: label, tabular-nums value, gold up-arrow delta chip. */
export function StatCard({ label, value, delta, deltaSuffix }: StatCardProps) {
  return (
    <Card>
      <p className="text-xs text-taupe font-semibold">{label}</p>
      <p className="font-serif text-xl font-bold text-ink mt-1 tabular-nums">{value}</p>
      <span className="inline-flex items-center gap-1 mt-2 rounded-full bg-gold/15 text-ink px-2 py-0.5 text-[11px] font-semibold tabular-nums">
        <span className="text-gold" aria-hidden="true">
          ▲
        </span>
        {formatDelta(delta, deltaSuffix)}
      </span>
    </Card>
  );
}
