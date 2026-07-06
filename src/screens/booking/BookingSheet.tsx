import React, { useState } from "react";
import { Sheet, Button, Card } from "@/components";
import type { Creator } from "@/data";
import { PLATFORM_FEE_RATE } from "@/data";
import { formatUSD } from "@/lib/format";

export interface BookingSheetProps {
  creator: Creator;
  open: boolean;
  onClose: () => void;
}

type Step = "service" | "studio" | "payment" | "confirm";
const STEPS: Step[] = ["service", "studio", "payment", "confirm"];

/**
 * Stub for the 4-step Book & Pay flow (Service -> Studio -> Payment ->
 * Confirm), opened as a Sheet from CreatorProfile. Screen agents build out
 * the real stepper UI, calendar, studio radio cards, etc. — this stub
 * proves step state, fee math, and the Sheet contract work end to end.
 */
export function BookingSheet({ creator, open, onClose }: BookingSheetProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const service = creator.services[0];
  const platformFee = service ? service.price * PLATFORM_FEE_RATE : 0;
  const total = service ? service.price + platformFee : 0;

  const step = STEPS[stepIndex];
  const isLast = stepIndex === STEPS.length - 1;

  function handleClose() {
    setStepIndex(0);
    onClose();
  }

  return (
    <Sheet
      open={open}
      onClose={handleClose}
      title="Book Your Appointment"
      footer={
        <Button
          fullWidth
          onClick={() => (isLast ? handleClose() : setStepIndex((i) => i + 1))}
        >
          {isLast ? "🔒 Confirm & Pay" : "Next"}
        </Button>
      }
    >
      <p className="text-center text-xs text-taupe mb-4">
        Booking sheet — stub (foundation proof)
      </p>

      <div className="flex items-center justify-center gap-2 mb-5">
        {STEPS.map((s, i) => (
          <span
            key={s}
            className={`w-2 h-2 rounded-full ${
              i <= stepIndex ? "bg-gold" : "bg-ink/15"
            }`}
          />
        ))}
      </div>

      <p className="text-center text-sm font-semibold text-ink capitalize mb-4">
        Step {stepIndex + 1} of {STEPS.length}: {step}
      </p>

      {service && (
        <Card className="mb-3">
          <p className="text-sm font-semibold text-ink">{service.name}</p>
          <p className="text-xs text-taupe mt-1">{service.durationMin} min</p>
          <p className="text-sm font-bold text-ink mt-2">{formatUSD(service.price)}</p>
        </Card>
      )}

      {step === "payment" || step === "confirm" ? (
        <Card>
          <div className="flex items-center justify-between text-sm py-1">
            <span className="text-taupe">Service Price</span>
            <span className="text-ink">{formatUSD(service?.price ?? 0)}</span>
          </div>
          <div className="flex items-center justify-between text-sm py-1">
            <span className="text-taupe">Platform Fee</span>
            <span className="text-ink">{formatUSD(platformFee)}</span>
          </div>
          <div className="flex items-center justify-between text-sm py-2 mt-1 border-t border-ink/10 font-bold">
            <span>Total</span>
            <span>{formatUSD(total)}</span>
          </div>
        </Card>
      ) : null}
    </Sheet>
  );
}

export default BookingSheet;
