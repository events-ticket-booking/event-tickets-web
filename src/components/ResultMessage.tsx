import { cx } from "@/lib/cx";

/** Inline result of an action: a success ("Booked 2 tickets") or a friendly error. */
export function ResultMessage({ message, isError = false }: { message: string; isError?: boolean }) {
  return (
    <p
      role={isError ? "alert" : "status"}
      className={cx(
        "rounded-lg p-3 text-sm",
        isError ? "bg-danger-soft text-on-danger-soft" : "bg-success-soft text-on-success-soft",
      )}
    >
      {message}
    </p>
  );
}
