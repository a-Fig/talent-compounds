import React, { useMemo } from "react";
import { Card } from "@/components";
import type { TimeChoice, WhenMode } from "./types";

export interface WhenPickerProps {
  whenMode: WhenMode;
  onWhenModeChange: (mode: WhenMode) => void;
  day: number | null;
  onDayChange: (day: number) => void;
  time: TimeChoice | null;
  onTimeChange: (time: TimeChoice) => void;
}

const DOW = ["S", "M", "T", "W", "T", "F", "S"];
// July 2026: the 1st falls on a Wednesday (index 3).
const FIRST_DOW = 3;
const DAYS_IN_MONTH = 31;
// Treat days before the 6th as already past, matching the reference demo.
const FIRST_SELECTABLE_DAY = 6;

const TIME_CHOICES: TimeChoice[] = [
  "Morning",
  "Afternoon",
  "Evening",
  "10:00",
  "1:30",
  "4:00",
];

/**
 * Airbnb-style "When?" card: segmented Dates/Flexible toggle, S M T W T F S
 * header row, a July 2026 calendar grid with a selectable day (black circle,
 * white text), then time chips.
 */
export function WhenPicker({
  whenMode,
  onWhenModeChange,
  day,
  onDayChange,
  time,
  onTimeChange,
}: WhenPickerProps) {
  const cells = useMemo(() => {
    const out: Array<{ day: number | null; muted: boolean }> = [];
    for (let e = 0; e < FIRST_DOW; e++) out.push({ day: null, muted: false });
    for (let d = 1; d <= DAYS_IN_MONTH; d++) {
      out.push({ day: d, muted: d < FIRST_SELECTABLE_DAY });
    }
    return out;
  }, []);

  return (
    <Card className="!p-5">
      <h3 className="font-serif text-xl font-bold text-ink mb-4">When?</h3>

      <div className="flex bg-tan rounded-full p-1 mb-5">
        {(["dates", "flexible"] as WhenMode[]).map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => onWhenModeChange(mode)}
            className={`flex-1 rounded-full py-2.5 text-[13px] font-semibold capitalize transition-colors ${
              whenMode === mode ? "bg-cream text-ink shadow-soft-sm" : "text-taupe"
            }`}
          >
            {mode}
          </button>
        ))}
      </div>

      {whenMode === "dates" ? (
        <>
          <div className="grid grid-cols-7 text-center text-xs font-semibold text-taupe mb-2">
            {DOW.map((d, i) => (
              <span key={`${d}-${i}`}>{d}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-y-0.5">
            {cells.map((cell, i) =>
              cell.day === null ? (
                <span key={`empty-${i}`} aria-hidden="true" />
              ) : (
                <button
                  key={cell.day}
                  type="button"
                  disabled={cell.muted}
                  onClick={() => onDayChange(cell.day as number)}
                  className={`aspect-square rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                    cell.muted
                      ? "text-ink/20 cursor-default"
                      : day === cell.day
                      ? "bg-ink text-cream font-bold"
                      : "text-ink hover:bg-ink/5"
                  }`}
                >
                  {cell.day}
                </button>
              )
            )}
          </div>
          <p className="text-center text-xs font-semibold text-taupe mt-3.5">July 2026</p>
        </>
      ) : (
        <p className="text-center text-sm text-taupe py-8">
          Flexible dates — we'll match you within a few days of availability.
        </p>
      )}

      <div className="flex flex-wrap gap-2 mt-5">
        {TIME_CHOICES.map((choice) => (
          <button
            key={choice}
            type="button"
            onClick={() => onTimeChange(choice)}
            className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
              time === choice
                ? "border-ink bg-ink text-cream"
                : "border-ink/15 bg-cream text-ink"
            }`}
          >
            {choice}
          </button>
        ))}
      </div>
    </Card>
  );
}
