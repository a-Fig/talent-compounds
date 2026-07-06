import React from "react";

export interface DateRangePillProps {
  label: string;
  className?: string;
}

/** Cream pill that reads like a dropdown control. Non-functional in v0. */
export function DateRangePill({ label, className = "" }: DateRangePillProps) {
  return (
    <button
      type="button"
      className={`inline-flex items-center gap-1.5 rounded-full bg-cream shadow-soft-sm px-4 py-2 text-xs font-semibold text-ink ${className}`.trim()}
    >
      {label}
      <span className="text-taupe text-[10px]" aria-hidden="true">
        ▾
      </span>
    </button>
  );
}
