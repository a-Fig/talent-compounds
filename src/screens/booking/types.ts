import type { Service, Studio } from "@/data";

export type Step = "service" | "studio" | "payment" | "confirm";

export const STEPS: Step[] = ["service", "studio", "payment", "confirm"];

export const STEP_LABELS: Record<Step, string> = {
  service: "Service",
  studio: "Studio",
  payment: "Payment",
  confirm: "Confirm",
};

export type WhenMode = "dates" | "flexible";

export type TimeChoice =
  | "Morning"
  | "Afternoon"
  | "Evening"
  | "10:00"
  | "1:30"
  | "4:00";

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

export function formatJulyDate(day: number): string {
  return `July ${day}, 2026`;
}
