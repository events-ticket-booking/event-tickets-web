import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Spinner } from "./Spinner";

const base = "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors";
const filled = "bg-primary text-on-primary not-disabled:hover:bg-primary/90 disabled:bg-line-soft disabled:text-ink-muted";
const textOnly = "px-3 disabled:text-line";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
}

interface LoadingButtonProps extends ButtonProps {
  loading?: boolean;
  /** Stretches to the container, for forms. */
  fullWidth?: boolean;
}

/** Primary button. While `loading` it shows a spinner, keeps its width and can't be clicked again. */
export function LoadingButton({
  children,
  onClick,
  disabled = false,
  type = "button",
  loading = false,
  fullWidth = false,
}: LoadingButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading}
      className={cx(base, filled, "relative", fullWidth && "w-full")}
    >
      <span className={cx(loading && "opacity-0")}>{children}</span>
      {loading && (
        <span className="absolute inset-0 grid place-items-center">
          <Spinner size="small" />
        </span>
      )}
    </button>
  );
}

type LinkButtonProps = ButtonProps & { href?: string };

/** Plain text button for secondary actions, such as "Log out". With `href` it is a real link. */
export function LinkButton({ children, href, onClick, disabled = false, type = "button" }: LinkButtonProps) {
  const className = cx(base, textOnly, "text-primary not-disabled:hover:bg-primary-soft");
  if (href !== undefined && !disabled) {
    return (
      <Link href={href} onClick={onClick} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={className}>
      {children}
    </button>
  );
}

/** Text button in the danger colour, for destructive actions such as cancelling a booking. */
export function DangerTextButton({ children, onClick, disabled = false, type = "button" }: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cx(base, textOnly, "text-danger not-disabled:hover:bg-danger-soft not-disabled:hover:text-on-danger-soft")}
    >
      {children}
    </button>
  );
}

/** "+" link to a page's main create action, such as "New event". Goes in PageHeader's actions. */
export function AddButton({ children, href }: { children: ReactNode; href: string }) {
  return (
    <Link href={href} className={cx(base, filled)}>
      <span aria-hidden="true" className="text-lg leading-none">
        +
      </span>
      {children}
    </Link>
  );
}
