import React from "react";
import { Card, Photo } from "@/components";
import type { Studio } from "@/data";
import { useT } from "@/i18n/LanguageProvider";

export interface StepStudioProps {
  studios: Studio[];
  selectedStudio: Studio | null;
  onSelectStudio: (studio: Studio) => void;
}

export function StepStudio({ studios, selectedStudio, onSelectStudio }: StepStudioProps) {
  const t = useT();
  return (
    <div>
      <p className="font-serif text-lg font-bold text-ink mb-3">{t.booking.chooseStudio}</p>
      <div className="flex flex-col gap-2.5">
        {studios.map((studio) => {
          const selected = selectedStudio?.id === studio.id;
          return (
            <Card
              as="button"
              key={studio.id}
              onClick={() => onSelectStudio(studio)}
              padded={false}
              className={`w-full text-left flex items-center gap-3 p-3 border-2 transition-colors ${
                selected ? "border-gold" : "border-transparent"
              }`}
              aria-pressed={selected}
            >
              <Photo
                src={studio.photo}
                alt=""
                aspectRatio="1/1"
                rounded="rounded-xl"
                className="w-16 h-16 flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-ink truncate">{studio.name}</p>
                <p className="text-xs text-taupe mt-0.5">
                  {studio.area} · {studio.city}
                </p>
              </div>
              <span
                className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                  selected ? "border-gold bg-gold" : "border-ink/15 bg-transparent"
                }`}
                aria-hidden="true"
              >
                {selected && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 6.2l2.6 2.6L10 3.2"
                      stroke="#0B0B0C"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
