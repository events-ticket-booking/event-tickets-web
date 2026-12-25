/** Mirrors the API's EventResponse and BookingResponse. Instants are ISO-8601 strings. */

export type EventStatus = "SCHEDULED" | "CANCELLED";
export type BookingStatus = "CONFIRMED" | "CANCELLED";

/** Named EventItem because `Event` is already a browser type. */
export interface EventItem {
  id: number;
  title: string;
  description: string | null;
  venue: string;
  startsAt: string;
  price: number;
  totalSeats: number;
  availableSeats: number;
  status: EventStatus;
}

export interface Booking {
  id: number;
  eventId: number;
  eventTitle: string;
  eventStartsAt: string;
  userId: number;
  userEmail: string;
  userFullName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  status: BookingStatus;
  createdAt: string;
  cancelledAt: string | null;
}
