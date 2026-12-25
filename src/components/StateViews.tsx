import type { ReactNode } from "react";
import { LoadingButton } from "./Buttons";
import { Spinner } from "./Spinner";

const frame = "flex min-h-48 flex-col items-center justify-center gap-4 p-6 text-center";

export function LoadingView({ label = "Loading" }: { label?: string }) {
  return (
    <div role="status" className={`${frame} text-primary`}>
      <Spinner />
      <span className="sr-only">{label}</span>
    </div>
  );
}

/** Empty list, or anything else with nothing to show. `action` offers a next step. */
export function MessageView({ message, action }: { message: string; action?: ReactNode }) {
  return (
    <div className={frame}>
      <p>{message}</p>
      {action}
    </div>
  );
}

export function ErrorView({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div role="alert" className={frame}>
      <p className="text-danger">{message}</p>
      <LoadingButton onClick={onRetry}>Try again</LoadingButton>
    </div>
  );
}
