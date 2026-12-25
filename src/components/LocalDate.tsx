"use client";

import { formatDate } from "@/lib/format";
import { useIsClient } from "@/lib/useIsClient";

/** An API instant in the visitor's time zone. The server's HTML has UTC, swapped once the page loads. */
export function LocalDate({ value }: { value: string }) {
  const isClient = useIsClient();
  return <time dateTime={value}>{isClient ? formatDate(value) : formatDate(value, "UTC")}</time>;
}
