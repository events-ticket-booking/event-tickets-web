import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

interface NavLink {
  href: string;
  label: string;
}

interface AppHeaderProps {
  links?: NavLink[];
  /** Path of the open page; its link is highlighted. */
  currentPath?: string;
  /** Right side: the signed-in user, "Log in", "Log out". */
  actions?: ReactNode;
}

/** Site header for every page: brand, main navigation, account actions. */
export function AppHeader({ links = [], currentPath, actions }: AppHeaderProps) {
  return (
    <header className="border-b border-line-soft bg-card">
      <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-2 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-primary">
          <TicketMark />
          Event Tickets
        </Link>
        {links.length > 0 && (
          <nav aria-label="Main" className="flex gap-1">
            {links.map((link) => {
              const current = link.href === currentPath;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={cx(
                    "rounded-lg px-3 py-2 text-sm font-medium",
                    current ? "bg-primary-soft text-on-primary-soft" : "text-ink-muted hover:text-ink",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        )}
        {actions && <div className="ml-auto flex items-center gap-2 text-sm">{actions}</div>}
      </div>
    </header>
  );
}

function TicketMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z" />
      <path d="M14 6v12" strokeDasharray="2 2.5" />
    </svg>
  );
}
