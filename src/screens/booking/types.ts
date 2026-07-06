import type { Service, Studio } from "@/data";

export type Step = "service" | "studio" | "payment" | "confirm";

export const STEPS: Step[] = ["service", "studio", "payment", "confirm"];

export type WhenMode = "dates" | "flexible";

// Time-of-day chips (Morning/Afternoon/Evening) are translated via
// t.booking.timeChips; the fixed clock times (10:00/1:30/4:00) are locale-
// invariant digits and render as-is regardless of language.
export type TimeChoice =
  | "morning"
  | "afternoon"
  | "evening"
  | "10:00"
  | "1:30"
  | "4:00";

export const TIME_OF_DAY_CHOICES: readonly TimeChoice[] = ["morning", "afternoon", "evening"];
export const CLOCK_TIME_CHOICES: readonly TimeChoice[] = ["10:00", "1:30", "4:00"];

export interface BookingState {
  service: Service | null;
  whenMode: WhenMode;
  day: number | null; // day of month, July 2026
  time: TimeChoice | null;
  studio: Studio | null;
}

export const INITIAL_BOOKING_STATE: BookingState = {
  service: null,
  whenMode: "dates",
  day: null,
  time: null,
  studio: null,
};
