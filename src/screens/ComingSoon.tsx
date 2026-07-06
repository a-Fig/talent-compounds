import React from "react";
import { Wordmark } from "@/components";
import { useT } from "@/i18n/LanguageProvider";

export type ComingSoonLabelKey = "bookings" | "messages" | "saved" | "notFound";

export interface ComingSoonProps {
  labelKey: ComingSoonLabelKey;
}

export function ComingSoon({ labelKey }: ComingSoonProps) {
  const t = useT();
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 px-8 text-center">
      <Wordmark size="sm" />
      <p className="font-serif text-xl text-ink">{t.comingSoon.labels[labelKey]}</p>
      <p className="text-sm text-taupe">{t.comingSoon.subtitle}</p>
    </div>
  );
}

export default ComingSoon;
