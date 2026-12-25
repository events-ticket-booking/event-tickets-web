import Link from "next/link";
import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  /** Shows a back link above the title. */
  back?: { href: string; label: string };
  /** Right side: the page's own actions, such as "New event" or "Edit". */
  actions?: ReactNode;
}

/** Title row at the top of a page's content. */
export function PageHeader({ title, back, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        {back && (
          <Link href={back.href} className="mb-1 inline-block text-sm font-medium text-primary hover:underline">
            <span aria-hidden="true">← </span>
            {back.label}
          </Link>
        )}
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}
