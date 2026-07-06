import React from "react";

export interface StickyBarProps {
  left: React.ReactNode;
  right: React.ReactNode;
  className?: string;
}

/** Bottom sticky action bar: left content (e.g. price) + right button (e.g. Book Now). */
export function StickyBar({ left, right, className = "" }: StickyBarProps) {
  return (
    <div
      className={`flex-shrink-0 flex items-center justify-between gap-4 px-5 py-3.5 pb-6 border-t border-ink/10 bg-cream ${className}`.trim()}
    >
      <div className="flex flex-col min-w-0">{left}</div>
      <div className="flex-shrink-0">{right}</div>
    </div>
  );
}
