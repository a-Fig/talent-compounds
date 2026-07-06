import React, { useEffect, useState } from "react";
import { Card, Photo } from "@/components";
import type { Service, Studio } from "@/data";
import { formatUSD } from "@/lib/format";
import { useLanguage } from "@/i18n/LanguageProvider";

export interface StepConfirmProps {
  creatorName: string;
  service: Service;
  studio: Studio | null;
  dateTimeLabel: string;
  platformFeeRate: number;
}

export function StepConfirm({
  creatorName,
  service,
  studio,
  dateTimeLabel,
  platformFeeRate,
}: StepConfirmProps) {
  const { t, lang } = useLanguage();
  const platformFee = service.price * platformFeeRate;
  const total = service.price + platformFee;

  // Scale-in on mount, done with a plain state flip + CSS transition (no
  // custom keyframes needed). The app-wide prefers-reduced-motion rule in
  // index.css clamps all transition/animation durations to ~0, so this
  // degrades to an instant appearance automatically.
  const [grown, setGrown] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setGrown(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className="flex flex-col items-center text-center pt-6 pb-4">
      <div
        className={`w-20 h-20 rounded-full bg-gold/15 border-2 border-gold flex items-center justify-center mb-6 transition-transform duration-300 ease-out ${
          grown ? "scale-100" : "scale-75"
        }`}
        aria-hidden="true"
      >
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
          <path
            d="M9 17.5l5.2 5.2L25.5 11"
            stroke="#D4B98A"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <h3 className="font-serif text-2xl font-bold text-ink mb-2">{t.booking.booked}</h3>
      <p className="text-sm text-taupe max-w-[260px] leading-relaxed mb-6">
        {t.booking.confirmShortly(creatorName)}
      </p>

      <Card className="w-full text-left">
        <div className="flex items-center gap-3 pb-3 border-b border-ink/10">
          <Photo
            src={service.photo}
            alt={service.name[lang]}
            aspectRatio="1/1"
            rounded="rounded-xl"
            className="w-14 h-14 flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-ink truncate">{service.name[lang]}</p>
            <p className="text-xs text-taupe mt-0.5">
              {service.durationMin} {t.common.min} · {dateTimeLabel}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm py-2 border-b border-ink/10">
          <span className="text-taupe">{t.booking.studioLabel}</span>
          <span className="text-ink font-semibold">{studio ? studio.name : "—"}</span>
        </div>

        <div className="flex items-center justify-between text-base py-2.5 font-bold text-ink">
          <span>{t.booking.total}</span>
          <span className="tabular-nums">{formatUSD(total, { cents: true })}</span>
        </div>
      </Card>
    </div>
  );
}
