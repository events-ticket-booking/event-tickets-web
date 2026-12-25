import { cx } from "@/lib/cx";

/** Decorative; the parent says what is loading. */
export function Spinner({ size = "large" }: { size?: "small" | "large" }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "inline-block animate-spin rounded-full border-current border-t-transparent",
        size === "small" ? "size-5 border-2" : "size-10 border-4",
      )}
    />
  );
}
