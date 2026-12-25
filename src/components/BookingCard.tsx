import { formatMoney } from "@/lib/format";
import type { Booking } from "@/lib/types";
import { DangerTextButton } from "./Buttons";
import { LocalDate } from "./LocalDate";
import { BookingStatusBadge } from "./StatusBadge";
import { TicketCard } from "./TicketCard";

interface BookingCardProps {
  booking: Booking;
  onCancelClick: () => void;
  /** False while a cancel request runs. */
  cancelEnabled?: boolean;
  /** False once the event has started; the server would refuse. */
  canCancel?: boolean;
  /** Adds who booked, for the admin's list of everyone's bookings. */
  showCustomer?: boolean;
}

/** One booking. Cancel only appears for CONFIRMED bookings that can still be cancelled. */
export function BookingCard({
  booking,
  onCancelClick,
  cancelEnabled = true,
  canCancel = true,
  showCustomer = false,
}: BookingCardProps) {
  const confirmed = booking.status === "CONFIRMED";
  return (
    <TicketCard
      strip={confirmed ? "primary" : "danger"}
      footer={
        <>
          <span className="text-sm font-bold text-primary">
            {booking.quantity} ticket(s) · {formatMoney(booking.totalPrice)}
          </span>
          {confirmed && canCancel && (
            <DangerTextButton onClick={onCancelClick} disabled={!cancelEnabled}>
              Cancel
            </DangerTextButton>
          )}
        </>
      }
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 font-semibold wrap-break-word">{booking.eventTitle}</h3>
        <BookingStatusBadge status={booking.status} />
      </div>
      <p className="text-sm">
        Event <LocalDate value={booking.eventStartsAt} />
      </p>
      {showCustomer && (
        <p className="text-sm font-semibold wrap-break-word">
          {booking.userFullName} · {booking.userEmail}
        </p>
      )}
      <p className="text-xs text-ink-muted">
        Booked <LocalDate value={booking.createdAt} />
      </p>
    </TicketCard>
  );
}
