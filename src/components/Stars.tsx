import React from "react";

export interface StarsProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md";
  className?: string;
}

export function Stars({ rating, reviewCount, size = "sm", className = "" }: StarsProps) {
  const textSize = size === "sm" ? "text-[13px]" : "text-sm";
  return (
    <span className={`inline-flex items-center gap-1 ${textSize} text-ink ${className}`.trim()}>
      <span className="text-gold" aria-hidden="true">
        ★
      </span>
      <span className="font-semibold">{rating.toFixed(1)}</span>
      {typeof reviewCount === "number" && (
        <span className="text-taupe">({reviewCount})</span>
      )}
    </span>
  );
}
