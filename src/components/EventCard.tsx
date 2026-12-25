import Link from "next/link";
import { formatMoney } from "@/lib/format";
import type { EventItem } from "@/lib/types";
import { LocalDate } from "./LocalDate";
import { EventStatusBadge } from "./StatusBadge";
import { TicketCard, type StripTone } from "./TicketCard";

/** Matches EventStatusBadge. */
function eventStrip(event: EventItem, started: boolean): StripTone {
  if (event.status === "CANCELLED") return "danger";
  if (started) return "muted";
  return event.availableSeats === 0 ? "warning" : "primary";
}

/** A cancelled or started event is off sale, so its seat count means nothing. */
function isOnSale(event: EventItem, started: boolean): boolean {
  return event.status === "SCHEDULED" && !started;
}

interface EventCardProps {
  event: EventItem;
  href: string;
  /** Worked out by the page: the start time has passed. */
  started?: boolean;
}

/** One event in the list. The whole card links to the event. */
export function EventCard({ event, href, started = false }: EventCardProps) {
  return (
    <TicketCard
      interactive
      strip={eventStrip(event, started)}
      footer={
        <>
          <span className="font-bold text-primary">{formatMoney(event.price)}</span>
          <span className="text-sm text-ink-muted">
            {isOnSale(event, started) ? `${event.availableSeats} seats left` : "Not on sale"}
          </span>
        </>
      }
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 font-semibold wrap-break-word">
          <Link href={href} className="after:absolute after:inset-0 after:rounded-xl">
            {event.title}
          </Link>
        </h3>
        <EventStatusBadge event={event} started={started} />
      </div>
      <p className="text-sm">{event.venue}</p>
      <p className="text-sm text-ink-muted">
        <LocalDate value={event.startsAt} />
      </p>
    </TicketCard>
  );
}

/** The full event on its own page: adds the description and total seats. */
export function EventDetailCard({ event, started = false }: { event: EventItem; started?: boolean }) {
  return (
    <TicketCard
      strip={eventStrip(event, started)}
      footer={
        <>
          <span className="font-bold text-primary">{formatMoney(event.price)} / ticket</span>
          {/* Exactly what the API returned; the browser never subtracts seats. */}
          <span className="text-sm text-ink-muted">
            {isOnSale(event, started) ? `${event.availableSeats} of ${event.totalSeats} seats left` : "Not on sale"}
          </span>
        </>
      }
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="min-w-0 text-2xl font-bold tracking-tight wrap-break-word">{event.title}</h2>
        <EventStatusBadge event={event} started={started} />
      </div>
      <p>{event.venue}</p>
      <p className="text-sm text-ink-muted">
        <LocalDate value={event.startsAt} />
      </p>
      {event.description && <p className="max-w-prose pt-2 text-sm whitespace-pre-line">{event.description}</p>}
    </TicketCard>
  );
}
