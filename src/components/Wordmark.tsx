import React from "react";

export interface WordmarkProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap: Record<NonNullable<WordmarkProps["size"]>, { top: string; bottom: string; gap: string }> = {
  sm: { top: "text-base", bottom: "text-[8px]", gap: "gap-0.5" },
  md: { top: "text-xl", bottom: "text-[10px]", gap: "gap-1" },
  lg: { top: "text-3xl", bottom: "text-xs", gap: "gap-1.5" },
};

/** Serif "TALENT" over letterspaced "COMPOUNDS", per brand-guidelines.md logo system. */
export function Wordmark({ size = "md", className = "" }: WordmarkProps) {
  const s = sizeMap[size];
  return (
    <div className={`flex flex-col items-center ${s.gap} ${className}`.trim()}>
      <span className={`font-serif ${s.top} leading-none tracking-wide text-ink`}>TALENT</span>
      <span className={`font-sans ${s.bottom} leading-none tracking-[0.3em] text-taupe font-semibold`}>
        COMPOUNDS
      </span>
    </div>
  );
}
