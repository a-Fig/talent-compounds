import React, { useMemo } from "react";
import type { EarningsPoint } from "@/data/types";
import { useLanguage } from "@/i18n/LanguageProvider";

export interface EarningsChartProps {
  data: EarningsPoint[];
  className?: string;
}

const VIEW_W = 320;
const VIEW_H = 160;
const PAD_L = 34;
const PAD_R = 8;
const PAD_T = 12;
const PAD_B = 22;

const Y_TICKS = [0, 3000, 6000, 9000];

/**
 * Hand-rolled SVG line chart — gold line with a subtle smooth curve, faint
 * taupe gridlines, $ y-axis labels, sparse x-axis date labels, a gold dot on
 * the last point, and an optional soft gold gradient fill under the line.
 * No chart library; this is the screen's craft moment per design-language.md.
 */
export function EarningsChart({ data, className = "" }: EarningsChartProps) {
  const { lang, t } = useLanguage();
  const { linePath, areaPath, points, maxY } = useMemo(() => {
    const maxVal = Math.max(...data.map((d) => d.value), Y_TICKS[Y_TICKS.length - 1]);
    // Round up to the nearest 1000 above the highest tick/value for headroom.
    const topY = Math.max(maxVal * 1.05, Y_TICKS[Y_TICKS.length - 1]);

    const innerW = VIEW_W - PAD_L - PAD_R;
    const innerH = VIEW_H - PAD_T - PAD_B;

    const pts = data.map((d, i) => {
      const x = PAD_L + (data.length === 1 ? innerW : (innerW * i) / (data.length - 1));
      const y = PAD_T + innerH - (d.value / topY) * innerH;
      return { x, y, ...d };
    });

    // Smooth curve via Catmull-Rom -> cubic Bezier conversion.
    const smoothPath = (ptsArr: typeof pts) => {
      if (ptsArr.length < 2) return "";
      let d = `M ${ptsArr[0].x} ${ptsArr[0].y}`;
      for (let i = 0; i < ptsArr.length - 1; i++) {
        const p0 = ptsArr[i - 1] ?? ptsArr[i];
        const p1 = ptsArr[i];
        const p2 = ptsArr[i + 1];
        const p3 = ptsArr[i + 2] ?? p2;
        const cp1x = p1.x + (p2.x - p0.x) / 6;
        const cp1y = p1.y + (p2.y - p0.y) / 6;
        const cp2x = p2.x - (p3.x - p1.x) / 6;
        const cp2y = p2.y - (p3.y - p1.y) / 6;
        d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
      }
      return d;
    };

    const line = smoothPath(pts);
    const last = pts[pts.length - 1];
    const first = pts[0];
    const area = line
      ? `${line} L ${last.x} ${VIEW_H - PAD_B} L ${first.x} ${VIEW_H - PAD_B} Z`
      : "";

    return { linePath: line, areaPath: area, points: pts, maxY: topY };
  }, [data]);

  const innerH = VIEW_H - PAD_T - PAD_B;
  const last = points[points.length - 1];

  // Sparse x labels: first, ~1/3, ~2/3, last (May 1 / 10 / 20 / 31 in practice).
  const xLabelIdx = useMemo(() => {
    if (data.length <= 4) return data.map((_, i) => i);
    const idx = new Set<number>([
      0,
      Math.round((data.length - 1) / 3),
      Math.round(((data.length - 1) * 2) / 3),
      data.length - 1,
    ]);
    return Array.from(idx).sort((a, b) => a - b);
  }, [data]);

  return (
    <div className={className}>
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        width="100%"
        height="auto"
        role="img"
        aria-label={t.dashboard.earningsChartLabel}
      >
        <defs>
          <linearGradient id="earningsFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D4B98A" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#D4B98A" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Faint horizontal gridlines + y-axis labels */}
        {Y_TICKS.map((tick) => {
          const y = PAD_T + innerH - (tick / maxY) * innerH;
          return (
            <g key={tick}>
              <line
                x1={PAD_L}
                y1={y}
                x2={VIEW_W - PAD_R}
                y2={y}
                stroke="#A89A8B"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <text
                x={PAD_L - 6}
                y={y}
                textAnchor="end"
                dominantBaseline="middle"
                fontSize="9"
                fill="#A89A8B"
              >
                {tick === 0 ? "$0" : `$${tick / 1000}K`}
              </text>
            </g>
          );
        })}

        {/* Soft gold gradient area fill under the line */}
        {areaPath && <path d={areaPath} fill="url(#earningsFill)" />}

        {/* Gold line, smooth curve */}
        {linePath && (
          <path
            d={linePath}
            fill="none"
            stroke="#D4B98A"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Gold-filled dot on the last point */}
        {last && (
          <>
            <circle cx={last.x} cy={last.y} r="7" fill="#D4B98A" fillOpacity="0.22" />
            <circle cx={last.x} cy={last.y} r="3.5" fill="#D4B98A" stroke="#FAF6EE" strokeWidth="1.5" />
          </>
        )}

        {/* Sparse x-axis date labels */}
        {xLabelIdx.map((i) => {
          const p = points[i];
          if (!p) return null;
          const anchor = i === 0 ? "start" : i === points.length - 1 ? "end" : "middle";
          return (
            <text
              key={i}
              x={p.x}
              y={VIEW_H - 6}
              textAnchor={anchor}
              fontSize="9"
              fill="#A89A8B"
            >
              {p.date[lang]}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
