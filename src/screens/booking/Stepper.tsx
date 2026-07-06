import React from "react";
import { useT } from "@/i18n/LanguageProvider";
import { STEPS, type Step } from "./types";

export interface StepperProps {
  currentStep: Step;
  furthestIndex: number;
  onStepTap: (step: Step) => void;
}

/**
 * 4-step header: Service -> Studio -> Payment -> Confirm.
 * Completed = gold check circle, current = outlined black, future = numbered
 * taupe circle, thin connector lines. Completed steps are tappable to jump
 * back; current/future are not.
 */
export function Stepper({ currentStep, furthestIndex, onStepTap }: StepperProps) {
  const t = useT();
  const currentIndex = STEPS.indexOf(currentStep);

  return (
    <div className="flex items-center mb-6 px-0.5">
      {STEPS.map((step, i) => {
        const isCompleted = i < currentIndex;
        const isCurrent = i === currentIndex;
        const isTappable = isCompleted && i <= furthestIndex;
        const isLast = i === STEPS.length - 1;

        return (
          <React.Fragment key={step}>
            <button
              type="button"
              onClick={isTappable ? () => onStepTap(step) : undefined}
              disabled={!isTappable}
              className="flex flex-col items-center gap-1.5 flex-shrink-0 disabled:cursor-default"
              aria-current={isCurrent ? "step" : undefined}
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold transition-colors ${
                  isCompleted
                    ? "bg-gold text-ink"
                    : isCurrent
                    ? "border-[1.5px] border-ink text-ink bg-transparent"
                    : "bg-taupe/25 text-taupe"
                }`}
              >
                {isCompleted ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path
                      d="M2 6.2l2.6 2.6L10 3.2"
                      stroke="#0B0B0C"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  i + 1
                )}
              </span>
              <span
                className={`text-[10px] font-semibold uppercase tracking-wide ${
                  isCurrent ? "text-ink" : isCompleted ? "text-ink/70" : "text-taupe"
                }`}
              >
                {t.booking.stepLabels[step]}
              </span>
            </button>
            {!isLast && (
              <span
                className={`flex-1 h-px mx-1.5 mb-4 ${
                  i < currentIndex ? "bg-gold" : "bg-ink/10"
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
