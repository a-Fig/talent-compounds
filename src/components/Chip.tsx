import React from "react";

export interface ChipProps {
  label: string;
  icon?: React.ReactNode;
  selected?: boolean;
  uppercase?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Chip({
  label,
  icon,
  selected = false,
  uppercase = false,
  onClick,
  className = "",
}: ChipProps) {
  const interactive = typeof onClick === "function";
  const Tag = interactive ? "button" : "span";

  return (
    <Tag
      onClick={onClick}
      aria-pressed={interactive ? selected : undefined}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
        selected
          ? "border-gold bg-gold/15 text-ink"
          : "border-ink/15 bg-cream text-ink"
      } ${uppercase ? "uppercase tracking-wide" : ""} ${
        interactive ? "cursor-pointer active:scale-[0.97]" : ""
      } ${className}`.trim()}
    >
      {icon}
      {label}
    </Tag>
  );
}
