import React from "react";
import { Card, Photo } from "@/components";
import type { Service } from "@/data";
import { formatUSD } from "@/lib/format";

export interface StepPaymentProps {
  service: Service;
  dateTimeLabel: string;
  platformFeeRate: number;
}

export function StepPayment({ service, dateTimeLabel, platformFeeRate }: StepPaymentProps) {
  const platformFee = service.price * platformFeeRate;
  const total = service.price + platformFee;

  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="font-serif text-lg font-bold text-ink mb-3">Service Summary</p>
        <Card className="flex items-center gap-3">
          <Photo
            src={service.photo}
            alt={service.name}
            aspectRatio="1/1"
            rounded="rounded-xl"
            className="w-16 h-16 flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-ink truncate">{service.name}</p>
            <p className="text-xs text-taupe mt-0.5">
              {service.durationMin} min · {dateTimeLabel}
            </p>
            <p className="text-sm font-bold text-ink mt-1 tabular-nums">
              {formatUSD(service.price)}
            </p>
          </div>
        </Card>
      </div>

      <div>
        <p className="font-serif text-lg font-bold text-ink mb-3">Transparent Payment</p>
        <Card>
          <div className="flex items-center justify-between text-sm py-1.5">
            <span className="text-taupe">Service Price</span>
            <span className="text-ink tabular-nums">{formatUSD(service.price, { cents: true })}</span>
          </div>
          <div className="flex items-center justify-between text-sm py-1.5">
            <span className="text-taupe">Platform Fee</span>
            <span className="text-ink tabular-nums">{formatUSD(platformFee, { cents: true })}</span>
          </div>
          <div className="flex items-center justify-between text-base py-2.5 mt-1 border-t border-ink/10 font-bold text-ink">
            <span>Total</span>
            <span className="tabular-nums">{formatUSD(total, { cents: true })}</span>
          </div>
        </Card>
      </div>

      <div>
        <p className="font-serif text-lg font-bold text-ink mb-3">Payment Method</p>
        <Card
          as="button"
          className="w-full flex items-center gap-3 text-left"
          aria-disabled="true"
        >
          <span className="w-9 h-6 rounded-md bg-ink flex-shrink-0 flex items-center justify-center">
            <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
              <rect x="0.5" y="0.5" width="17" height="11" rx="1.5" stroke="#FAF6EE" strokeWidth="0.8" />
              <rect x="0.5" y="3" width="17" height="2" fill="#FAF6EE" />
            </svg>
          </span>
          <span className="flex-1 text-sm font-semibold text-ink">•••• 4242</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M6 3l5 5-5 5"
              stroke="#A89A8B"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Card>
      </div>
    </div>
  );
}
