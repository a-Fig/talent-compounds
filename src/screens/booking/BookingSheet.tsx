import React, { useEffect, useMemo, useState } from "react";
import { Sheet, Button } from "@/components";
import type { Creator } from "@/data";
import { PLATFORM_FEE_RATE, studios as allStudios } from "@/data";
import { useLanguage } from "@/i18n/LanguageProvider";
import { formatJulyDate } from "@/i18n/dates";
import { Stepper } from "./Stepper";
import { StepService } from "./StepService";
import { StepStudio } from "./StepStudio";
import { StepPayment } from "./StepPayment";
import { StepConfirm } from "./StepConfirm";
import {
  INITIAL_BOOKING_STATE,
  STEPS,
  type BookingState,
  type Step,
} from "./types";

export interface BookingSheetProps {
  creator: Creator;
  open: boolean;
  onClose: () => void;
  /**
   * Service id to start pre-selected on the Service step, e.g. when opened
   * from a specific service row on the Creator Profile. Omit (sticky "Book
   * now") to start with no service selected.
   */
  preselectServiceId?: string;
}

const LOCK_ICON = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="inline-block -mt-0.5 mr-1.5">
    <rect x="2.5" y="6.2" width="9" height="6" rx="1.4" stroke="#FAF6EE" strokeWidth="1.3" />
    <path
      d="M4.3 6.2V4.3a2.7 2.7 0 015.4 0v1.9"
      stroke="#FAF6EE"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Full "BOOK YOUR APPOINTMENT" flow: 4-step stepper (Service -> Studio ->
 * Payment -> Confirm) rendered inside the shared Sheet. Owns all flow state
 * internally; resets when the sheet fully closes so re-opening always
 * starts fresh.
 */
export function BookingSheet({ creator, open, onClose, preselectServiceId }: BookingSheetProps) {
  const { t, lang } = useLanguage();
  const [stepIndex, setStepIndex] = useState(0);
  const [furthestIndex, setFurthestIndex] = useState(0);
  const [booking, setBooking] = useState<BookingState>(INITIAL_BOOKING_STATE);

  const step: Step = STEPS[stepIndex];
  const isLast = stepIndex === STEPS.length - 1;

  const creatorStudios = useMemo(() => {
    const matched = allStudios.filter((s) => creator.studioIds.includes(s.id));
    return matched.length > 0 ? matched : allStudios;
  }, [creator.studioIds]);

  // Re-initialize on every open (not just mount) so re-opening the sheet for
  // a different service always reflects the latest preselectServiceId,
  // even though state already resets to INITIAL_BOOKING_STATE on close.
  useEffect(() => {
    if (!open) return;
    const preselected = preselectServiceId
      ? creator.services.find((s) => s.id === preselectServiceId) ?? null
      : null;
    setBooking((b) => ({ ...b, service: preselected ?? b.service }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, preselectServiceId, creator.services]);

  const timeLabel = (time: BookingState["time"]): string => {
    if (!time) return "";
    return time === "morning" || time === "afternoon" || time === "evening"
      ? t.booking.timeChips[time]
      : time;
  };

  const dateTimeLabel =
    booking.day && booking.time
      ? `${formatJulyDate(booking.day, lang)} · ${timeLabel(booking.time)}`
      : booking.day
      ? formatJulyDate(booking.day, lang)
      : "";

  const canContinueService = Boolean(booking.service && booking.day && booking.time);
  const canContinueStudio = Boolean(booking.studio);

  function resetState() {
    setStepIndex(0);
    setFurthestIndex(0);
    setBooking(INITIAL_BOOKING_STATE);
  }

  function handleClose() {
    resetState();
    onClose();
  }

  function goToStep(target: Step) {
    const targetIndex = STEPS.indexOf(target);
    if (targetIndex <= furthestIndex) {
      setStepIndex(targetIndex);
    }
  }

  function goNext() {
    if (isLast) {
      handleClose();
      return;
    }
    const nextIndex = stepIndex + 1;
    setStepIndex(nextIndex);
    setFurthestIndex((f) => Math.max(f, nextIndex));
  }

  function goBack() {
    setStepIndex((i) => Math.max(0, i - 1));
  }

  const primaryLabel =
    step === "payment" ? (
      <>
        {LOCK_ICON}
        {t.booking.confirmAndPay}
      </>
    ) : step === "confirm" ? (
      t.booking.done
    ) : (
      t.booking.continue_
    );

  const primaryDisabled =
    (step === "service" && !canContinueService) || (step === "studio" && !canContinueStudio);

  return (
    <Sheet
      open={open}
      onClose={handleClose}
      title={t.booking.sheetTitle}
      titleStyle="caps"
      footer={
        <div className="flex flex-col gap-2">
          <Button fullWidth onClick={goNext} disabled={primaryDisabled} className="uppercase tracking-wide">
            {primaryLabel}
          </Button>
          {step === "payment" && (
            <p className="text-center text-[11px] text-taupe">
              {t.booking.securePayments}
            </p>
          )}
        </div>
      }
    >
      <div className="flex items-center gap-2 mb-1 -mt-1">
        {stepIndex > 0 && (
          <button
            type="button"
            onClick={goBack}
            aria-label={t.booking.back}
            className="w-8 h-8 -ml-1 rounded-full flex items-center justify-center flex-shrink-0"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M10 3l-5 5 5 5"
                stroke="#0B0B0C"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </div>

      <Stepper currentStep={step} furthestIndex={furthestIndex} onStepTap={goToStep} />

      {step === "service" && (
        <StepService
          services={creator.services}
          selectedService={booking.service}
          onSelectService={(service) => setBooking((b) => ({ ...b, service }))}
          whenMode={booking.whenMode}
          onWhenModeChange={(whenMode) => setBooking((b) => ({ ...b, whenMode }))}
          day={booking.day}
          onDayChange={(day) => setBooking((b) => ({ ...b, day }))}
          time={booking.time}
          onTimeChange={(time) => setBooking((b) => ({ ...b, time }))}
        />
      )}

      {step === "studio" && (
        <StepStudio
          studios={creatorStudios}
          selectedStudio={booking.studio}
          onSelectStudio={(studio) => setBooking((b) => ({ ...b, studio }))}
        />
      )}

      {step === "payment" && booking.service && (
        <StepPayment
          service={booking.service}
          dateTimeLabel={dateTimeLabel}
          platformFeeRate={PLATFORM_FEE_RATE}
        />
      )}

      {step === "confirm" && booking.service && (
        <StepConfirm
          creatorName={creator.name}
          service={booking.service}
          studio={booking.studio}
          dateTimeLabel={dateTimeLabel}
          platformFeeRate={PLATFORM_FEE_RATE}
        />
      )}
    </Sheet>
  );
}

export default BookingSheet;
