"use client";

import { useState, type ReactNode } from "react";
import { AppHeader } from "@/components/AppHeader";
import { BookingCard } from "@/components/BookingCard";
import { AddButton, DangerTextButton, LinkButton, LoadingButton } from "@/components/Buttons";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { EventCard, EventDetailCard } from "@/components/EventCard";
import { PageHeader } from "@/components/PageHeader";
import { QuantityStepper } from "@/components/QuantityStepper";
import { ResultMessage } from "@/components/ResultMessage";
import { ErrorView, LoadingView, MessageView } from "@/components/StateViews";
import { BookingStatusBadge, EventStatusBadge, StatusBadge, type BadgeTone } from "@/components/StatusBadge";
import { AppTextField, DateTimeField, PasswordField } from "@/components/TextFields";
import * as sample from "./sampleData";
import { ThemeSwitch } from "./ThemeSwitch";

const sections = [
  { id: "colors", title: "Colors", content: ColorsSection },
  { id: "headers", title: "Headers", content: HeadersSection },
  { id: "text-fields", title: "Text fields", content: TextFieldsSection },
  { id: "buttons", title: "Buttons", content: ButtonsSection },
  { id: "stepper", title: "Quantity stepper", content: StepperSection },
  { id: "badges", title: "Status badges", content: BadgesSection },
  { id: "event-cards", title: "Event card", content: EventCardsSection },
  { id: "event-detail", title: "Event detail card", content: EventDetailSection },
  { id: "booking-cards", title: "Booking card", content: BookingCardsSection },
  { id: "messages", title: "Messages and dialog", content: MessagesSection },
  { id: "states", title: "Page states", content: StatesSection },
];

/** Catalog of every shared component with sample data. Works without the backend. */
export function Gallery() {
  return (
    <>
      <div className="sticky top-0 z-10 border-b border-line-soft bg-card">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6">
          <h1 className="text-lg font-bold">UI components</h1>
          <ThemeSwitch />
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl gap-10 px-4 py-8 sm:px-6">
        <nav aria-label="Components" className="sticky top-24 hidden w-44 shrink-0 self-start lg:block">
          <ul className="space-y-1 text-sm">
            {sections.map(({ id, title }) => (
              <li key={id}>
                <a href={`#${id}`} className="block rounded-md px-2 py-1.5 text-ink-muted hover:text-primary">
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <main className="min-w-0 flex-1 space-y-14">
          {sections.map(({ id, title, content: Content }) => (
            <section key={id} id={id} aria-labelledby={`${id}-title`}>
              <h2 id={`${id}-title`} className="mb-5 border-b border-line-soft pb-2 text-xl font-bold text-primary">
                {title}
              </h2>
              <div className="space-y-6">
                <Content />
              </div>
            </section>
          ))}
        </main>
      </div>
    </>
  );
}

function Example({ name, note, children }: { name: string; note?: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-sm text-ink-muted">
        <code className="font-mono text-ink">{name}</code>
        {note && <span> {note}</span>}
      </p>
      {children}
    </div>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return <div className="overflow-hidden rounded-xl border border-line-soft">{children}</div>;
}

function CardGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}

const swatches = [
  { name: "primary", use: "Actions, scheduled", className: "bg-primary text-on-primary" },
  { name: "primary-soft", use: "Scheduled badge", className: "bg-primary-soft text-on-primary-soft" },
  { name: "success-soft", use: "Confirmed, success", className: "bg-success-soft text-on-success-soft" },
  { name: "warning-soft", use: "Sold out", className: "bg-warning-soft text-on-warning-soft" },
  { name: "danger-soft", use: "Cancelled, errors", className: "bg-danger-soft text-on-danger-soft" },
  { name: "page", use: "Page background", className: "bg-page text-ink" },
  { name: "card", use: "Cards, fields", className: "bg-card text-ink" },
  { name: "line-soft", use: "Borders, started", className: "bg-line-soft text-ink" },
];

function ColorsSection() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {swatches.map(({ name, use, className }) => (
        <li key={name} className={`rounded-lg border border-line-soft p-3 ${className}`}>
          <code className="block font-mono text-sm font-semibold">{name}</code>
          <span className="text-xs">{use}</span>
        </li>
      ))}
    </ul>
  );
}

function HeadersSection() {
  return (
    <>
      <Example name="AppHeader" note="signed in as a customer">
        <Frame>
          <AppHeader
            links={[
              { href: "#headers", label: "Events" },
              { href: "#booking-cards", label: "My bookings" },
            ]}
            currentPath="#headers"
            actions={
              <>
                <span className="text-ink-muted">Alice Customer</span>
                <LinkButton>Log out</LinkButton>
              </>
            }
          />
        </Frame>
      </Example>
      <Example name="AppHeader" note="signed out (browsing events is public)">
        <Frame>
          <AppHeader
            links={[{ href: "#headers", label: "Events" }]}
            currentPath="#headers"
            actions={<LinkButton href="#headers">Log in</LinkButton>}
          />
        </Frame>
      </Example>
      <Example name="PageHeader" note="with an action (admin)">
        <PageHeader title="Events" actions={<AddButton href="#headers">New event</AddButton>} />
      </Example>
      <Example name="PageHeader" note="with a back link">
        <PageHeader title="Edit event" back={{ href: "#headers", label: "Rock Night" }} />
      </Example>
    </>
  );
}

function TextFieldsSection() {
  const [email, setEmail] = useState("customer@tickets.local");
  const [password, setPassword] = useState("");
  const [description, setDescription] = useState(sample.event.description ?? "");
  const [startsAt, setStartsAt] = useState<string | null>(sample.event.startsAt);
  const [emptyStart, setEmptyStart] = useState<string | null>(null);
  const [invalidEmail, setInvalidEmail] = useState("alice@");
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <Example name="AppTextField">
        <AppTextField label="Email" type="email" value={email} onValueChange={setEmail} />
      </Example>
      <Example name="PasswordField" note="with a hint">
        <PasswordField
          value={password}
          onValueChange={setPassword}
          autoComplete="new-password"
          hint="At least 8 characters"
        />
      </Example>
      <Example name="AppTextField" note="error">
        <AppTextField
          label="Email"
          type="email"
          value={invalidEmail}
          onValueChange={setInvalidEmail}
          error="Enter a valid email address"
        />
      </Example>
      <Example name="AppTextField" note="disabled while a request runs">
        <AppTextField label="Email" value={email} onValueChange={setEmail} disabled />
      </Example>
      <Example name="DateTimeField">
        <DateTimeField label="Starts at" value={startsAt} onValueChange={setStartsAt} hint="Your local time" />
      </Example>
      <Example name="DateTimeField" note="empty">
        <DateTimeField label="Starts at" value={emptyStart} onValueChange={setEmptyStart} />
      </Example>
      <div className="sm:col-span-2">
        <Example name="AppTextField" note="multi-line">
          <AppTextField label="Description (optional)" minLines={3} value={description} onValueChange={setDescription} />
        </Example>
      </div>
    </div>
  );
}

function ButtonsSection() {
  const [loading, setLoading] = useState(false);

  function simulateRequest() {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  }

  return (
    <>
      <Example name="LoadingButton" note="click to see it load; then loading, disabled">
        <div className="flex flex-wrap gap-3">
          <LoadingButton onClick={simulateRequest} loading={loading}>
            Book tickets
          </LoadingButton>
          <LoadingButton loading>Book tickets</LoadingButton>
          <LoadingButton disabled>Book tickets</LoadingButton>
        </div>
      </Example>
      <Example name="LoadingButton fullWidth" note="for login and register forms">
        <div className="max-w-sm">
          <LoadingButton fullWidth>Log in</LoadingButton>
        </div>
      </Example>
      <Example name="LinkButton">
        <LinkButton>View my bookings</LinkButton>
        <LinkButton disabled>Disabled</LinkButton>
      </Example>
      <Example name="DangerTextButton">
        <DangerTextButton>Cancel event</DangerTextButton>
        <DangerTextButton disabled>Disabled</DangerTextButton>
      </Example>
      <Example name="AddButton" note="replaces Android's floating button">
        <AddButton href="#buttons">New event</AddButton>
      </Example>
    </>
  );
}

function StepperSection() {
  const [quantity, setQuantity] = useState(2);
  return (
    <>
      <Example name="QuantityStepper" note="stops at 1 and 4">
        <QuantityStepper quantity={quantity} max={4} onQuantityChange={setQuantity} />
      </Example>
      <Example name="QuantityStepper" note="disabled">
        <QuantityStepper quantity={1} max={4} onQuantityChange={setQuantity} disabled />
      </Example>
    </>
  );
}

const badgeTones: BadgeTone[] = ["positive", "neutral", "warning", "negative", "muted"];

function BadgesSection() {
  return (
    <>
      <Example name="EventStatusBadge">
        <div className="flex flex-wrap gap-2">
          <EventStatusBadge event={sample.event} />
          <EventStatusBadge event={sample.soldOutEvent} />
          <EventStatusBadge event={sample.startedEvent} started />
          <EventStatusBadge event={sample.cancelledEvent} />
        </div>
      </Example>
      <Example name="BookingStatusBadge">
        <div className="flex flex-wrap gap-2">
          <BookingStatusBadge status="CONFIRMED" />
          <BookingStatusBadge status="CANCELLED" />
        </div>
      </Example>
      <Example name="StatusBadge" note="all tones">
        <div className="flex flex-wrap gap-2">
          {badgeTones.map((tone) => (
            <StatusBadge key={tone} text={tone.toUpperCase()} tone={tone} />
          ))}
        </div>
      </Example>
    </>
  );
}

function EventCardsSection() {
  return (
    <Example name="EventCard" note="scheduled, sold out, started, cancelled, long text">
      <CardGrid>
        <EventCard event={sample.event} href="#event-cards" />
        <EventCard event={sample.soldOutEvent} href="#event-cards" />
        <EventCard event={sample.startedEvent} href="#event-cards" started />
        <EventCard event={sample.cancelledEvent} href="#event-cards" />
        <EventCard event={sample.longTitleEvent} href="#event-cards" />
      </CardGrid>
    </Example>
  );
}

function EventDetailSection() {
  return (
    <Example name="EventDetailCard" note="on sale, started, cancelled">
      <div className="space-y-4">
        <EventDetailCard event={sample.event} />
        <EventDetailCard event={sample.startedEvent} started />
        <EventDetailCard event={sample.cancelledEvent} />
      </div>
    </Example>
  );
}

function BookingCardsSection() {
  const noop = () => {};
  return (
    <CardGrid>
      <Example name="BookingCard" note="confirmed">
        <BookingCard booking={sample.booking} onCancelClick={noop} />
      </Example>
      <Example name="BookingCard" note="cancel request running">
        <BookingCard booking={sample.booking} onCancelClick={noop} cancelEnabled={false} />
      </Example>
      <Example name="BookingCard" note="cancelled">
        <BookingCard booking={sample.cancelledBooking} onCancelClick={noop} />
      </Example>
      <Example name="BookingCard" note="event started, no Cancel">
        <BookingCard booking={sample.booking} onCancelClick={noop} canCancel={false} />
      </Example>
      <Example name="BookingCard showCustomer" note="admin's list">
        <BookingCard booking={sample.booking} onCancelClick={noop} showCustomer />
      </Example>
    </CardGrid>
  );
}

function MessagesSection() {
  const [showDialog, setShowDialog] = useState(false);
  const close = () => setShowDialog(false);
  return (
    <>
      <Example name="ResultMessage" note="success and error">
        <div className="space-y-3">
          <ResultMessage message="Booked 2 ticket(s). Total $50.00" />
          <ResultMessage message="Only 1 seat(s) left for event 1, requested 3" isError />
        </div>
      </Example>
      <Example name="ConfirmDialog">
        <LinkButton onClick={() => setShowDialog(true)}>Open the dialog</LinkButton>
      </Example>
      {showDialog && (
        <ConfirmDialog
          title="Cancel booking?"
          text="Cancel 2 ticket(s) for Rock Night? The seats go back on sale."
          confirmText="Cancel booking"
          dismissText="Keep"
          onConfirm={close}
          onDismiss={close}
        />
      )}
    </>
  );
}

function StatesSection() {
  return (
    <>
      <Example name="LoadingView">
        <Frame>
          <LoadingView />
        </Frame>
      </Example>
      <Example name="MessageView" note="empty list, with an optional next step">
        <Frame>
          <MessageView
            message="You have no bookings yet."
            action={<LinkButton href="#event-cards">Browse events</LinkButton>}
          />
        </Frame>
      </Example>
      <Example name="ErrorView">
        <Frame>
          <ErrorView message="Can't reach the server. Check your connection and try again." onRetry={() => {}} />
        </Frame>
      </Example>
    </>
  );
}
