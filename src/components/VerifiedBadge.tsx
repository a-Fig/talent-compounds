import React from "react";
import { useT } from "@/i18n/LanguageProvider";

export interface VerifiedBadgeProps {
  size?: number;
  className?: string;
}

export function VerifiedBadge({ size = 18, className = "" }: VerifiedBadgeProps) {
  const t = useT();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      className={className}
      aria-label={t.common.verified}
      role="img"
    >
      <path
        d="M10 1.5l2.1 1.4 2.5-.3 1 2.3 2.2 1.2-.6 2.5.6 2.5-2.2 1.2-1 2.3-2.5-.3L10 18.5l-2.1-1.4-2.5.3-1-2.3L2.2 14l.6-2.5L2.2 9l2.2-1.2 1-2.3 2.5.3L10 1.5z"
        fill="#D4B98A"
      />
      <path
        d="M6.8 10l2.1 2.1 4.3-4.3"
        stroke="#FAF6EE"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
