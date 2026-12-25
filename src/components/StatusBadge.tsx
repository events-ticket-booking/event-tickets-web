import type { BookingStatus, EventItem } from "@/lib/types";
import { cx } from "@/lib/cx";

export type BadgeTone = "positive" | "neutral" | "warning" | "negative" | "muted";

const tones: Record<BadgeTone, string> = {
  positive: "bg-success-soft text-on-success-soft",
  neutral: "bg-primary-soft text-on-primary-soft",
  warning: "bg-warning-soft text-on-warning-soft",
  negative: "bg-danger-soft text-on-danger-soft",
  muted: "bg-line-soft text-ink-muted",
};

export function StatusBadge({ text, tone }: { text: string; tone: BadgeTone }) {
  return (
    <span className={cx("shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap", tones[tone])}>
      {text}
    </span>
  );
}

/**
 * SCHEDULED, SOLD OUT (scheduled with 0 seats left), STARTED (start time has passed) or CANCELLED.
 * The page works out `started`, so the badge doesn't depend on the clock.
 */
export function EventStatusBadge({ event, started = false }: { event: EventItem; started?: boolean }) {
  if (event.status === "CANCELLED") return <StatusBadge text="CANCELLED" tone="negative" />;
  if (started) return <StatusBadge text="STARTED" tone="muted" />;
  if (event.availableSeats === 0) return <StatusBadge text="SOLD OUT" tone="warning" />;
  return <StatusBadge text="SCHEDULED" tone="neutral" />;
}

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  return <StatusBadge text={status} tone={status === "CONFIRMED" ? "positive" : "negative"} />;
}
