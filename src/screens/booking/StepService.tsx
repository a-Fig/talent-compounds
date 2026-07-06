import React from "react";
import { Card, Photo } from "@/components";
import type { Service } from "@/data";
import { formatUSD } from "@/lib/format";
import { useLanguage } from "@/i18n/LanguageProvider";
import { WhenPicker } from "./WhenPicker";
import type { TimeChoice, WhenMode } from "./types";

export interface StepServiceProps {
  services: Service[];
  selectedService: Service | null;
  onSelectService: (service: Service) => void;
  whenMode: WhenMode;
  onWhenModeChange: (mode: WhenMode) => void;
  day: number | null;
  onDayChange: (day: number) => void;
  time: TimeChoice | null;
  onTimeChange: (time: TimeChoice) => void;
}

export function StepService({
  services,
  selectedService,
  onSelectService,
  whenMode,
  onWhenModeChange,
  day,
  onDayChange,
  time,
  onTimeChange,
}: StepServiceProps) {
  const { t, lang } = useLanguage();
  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="font-serif text-lg font-bold text-ink mb-3">{t.booking.chooseService}</p>
        <div className="flex flex-col gap-2.5">
          {services.map((service) => {
            const selected = selectedService?.id === service.id;
            return (
              <Card
                as="button"
                key={service.id}
                onClick={() => onSelectService(service)}
                padded={false}
                className={`w-full text-left flex items-center gap-3 p-3 border-2 transition-colors ${
                  selected ? "border-gold" : "border-transparent"
                }`}
                aria-pressed={selected}
              >
                <Photo
                  src={service.photo}
                  alt=""
                  aspectRatio="1/1"
                  rounded="rounded-xl"
                  className="w-16 h-16 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-ink truncate">{service.name[lang]}</p>
                  <p className="text-xs text-taupe mt-0.5">
                    {service.durationMin} {t.common.min}
                  </p>
                  <p className="text-sm font-bold text-ink mt-1 tabular-nums">
                    {formatUSD(service.price)}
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

      <WhenPicker
        whenMode={whenMode}
        onWhenModeChange={onWhenModeChange}
        day={day}
        onDayChange={onDayChange}
        time={time}
        onTimeChange={onTimeChange}
      />
    </div>
  );
}
