import React from "react";
import { Card } from "@/components";

export interface ComingSoonPanelProps {
  title: string;
  description: string;
}

/** Tasteful empty state for the not-yet-built creator tabs (Analytics / Payouts / Tools). */
export function ComingSoonPanel({ title, description }: ComingSoonPanelProps) {
  return (
    <Card className="flex flex-col items-center text-center gap-2 py-10 px-6 mt-4">
      <div className="w-11 h-11 rounded-full bg-gold/15 flex items-center justify-center mb-1">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M10 5.5v5l3 2"
            stroke="#D4B98A"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="10" r="7.5" stroke="#D4B98A" strokeWidth="1.6" />
        </svg>
      </div>
      <p className="font-serif text-lg font-bold text-ink">{title}</p>
      <p className="text-sm text-taupe leading-relaxed max-w-[26ch]">{description}</p>
    </Card>
  );
}
