import type { Booking, EventItem } from "@/lib/types";

/** Fake data for the gallery, the same as the Android app's SampleData.kt. Never sent to the API. */

export const event: EventItem = {
  id: 1,
  title: "Rock Night",
  description: "Live bands all night",
  venue: "City Arena",
  startsAt: "2030-06-01T19:00:00Z",
  price: 25,
  totalSeats: 100,
  availableSeats: 98,
  status: "SCHEDULED",
};

export const soldOutEvent: EventItem = {
  ...event,
  id: 2,
  title: "Jazz Evening",
  venue: "Blue Room",
  availableSeats: 0,
};

export const cancelledEvent: EventItem = {
  ...event,
  id: 3,
  title: "Comedy Show",
  venue: "Main Hall",
  status: "CANCELLED",
};

export const startedEvent: EventItem = {
  ...event,
  id: 4,
  title: "Morning Yoga",
  venue: "Park Stage",
  startsAt: "2026-01-10T07:00:00Z",
};

export const longTitleEvent: EventItem = {
  ...event,
  id: 5,
  title: "International Contemporary Dance and Live Orchestra Festival, Opening Weekend",
  venue: "Riverside Open Air Theatre, North Entrance",
  price: 1250.5,
};

export const booking: Booking = {
  id: 7,
  eventId: 1,
  eventTitle: "Rock Night",
  eventStartsAt: "2030-06-01T19:00:00Z",
  userId: 2,
  userEmail: "alice@example.com",
  userFullName: "Alice Customer",
  quantity: 2,
  unitPrice: 25,
  totalPrice: 50,
  status: "CONFIRMED",
  createdAt: "2026-10-05T14:05:00Z",
  cancelledAt: null,
};

export const cancelledBooking: Booking = {
  ...booking,
  id: 8,
  quantity: 1,
  totalPrice: 25,
  status: "CANCELLED",
  cancelledAt: "2026-10-06T09:00:00Z",
};
