import React from "react";

export interface WordmarkProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap: Record<
  NonNullable<WordmarkProps["size"]>,
  { top: string; bottom: string; bottomTracking: string; gap: string }
> = {
  // "OAK" is only 3 letters, so it needs a bigger jump than the old 6-letter
  // "TALENT" did to read with the same presence. The tagline ("ONE OF A
  // KIND") is longer than the old "COMPOUNDS", so at sm we pull tracking in
  // a notch to keep it from sprawling wider than the mark above it.
  sm: { top: "text-xl", bottom: "text-[7px]", bottomTracking: "tracking-[0.2em]", gap: "gap-0.5" },
  md: { top: "text-2xl", bottom: "text-[10px]", bottomTracking: "tracking-[0.25em]", gap: "gap-1" },
  lg: { top: "text-4xl", bottom: "text-xs", bottomTracking: "tracking-[0.3em]", gap: "gap-1.5" },
};

/** Serif "OAK" over letterspaced "ONE OF A KIND", per brand-guidelines.md logo system. */
export function Wordmark({ size = "md", className = "" }: WordmarkProps) {
  const s = sizeMap[size];
  return (
    <div className={`flex flex-col items-center ${s.gap} ${className}`.trim()}>
      <span className={`font-serif ${s.top} leading-none tracking-[0.15em] text-ink`}>OAK</span>
      <span className={`font-sans ${s.bottom} leading-none ${s.bottomTracking} text-taupe font-semibold whitespace-nowrap`}>
        ONE OF A KIND
      </span>
    </div>
  );
}
