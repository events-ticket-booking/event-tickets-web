import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export type StripTone = "primary" | "warning" | "danger" | "muted";

const strips: Record<StripTone, string> = {
  primary: "bg-primary",
  warning: "bg-warning",
  danger: "bg-danger",
  muted: "bg-line",
};

interface TicketCardProps {
  strip: StripTone;
  children: ReactNode;
  /** Row under the tear line: price, seats, actions. */
  footer: ReactNode;
  /** The whole card is clickable; `children` must then contain a link with `after:absolute after:inset-0`. */
  interactive?: boolean;
}

/** Card shaped like a ticket stub: status strip on the left, details, dashed tear line, footer. */
export function TicketCard({ strip, children, footer, interactive = false }: TicketCardProps) {
  return (
    <article
      className={cx(
        "relative flex overflow-hidden rounded-xl border border-line-soft bg-card",
        interactive && "transition-shadow hover:border-line hover:shadow-md",
      )}
    >
      <div className={cx("w-2 shrink-0", strips[strip])} />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex-1 space-y-1 p-4">{children}</div>
        <div className="mx-4 border-t border-dashed border-line" />
        <div className="flex min-h-13 items-center justify-between gap-3 px-4 py-1.5">{footer}</div>
      </div>
    </article>
  );
}
