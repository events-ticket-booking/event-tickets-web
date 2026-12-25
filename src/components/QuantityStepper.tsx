"use client";

interface QuantityStepperProps {
  quantity: number;
  min?: number;
  max: number;
  onQuantityChange: (quantity: number) => void;
  disabled?: boolean;
}

/** − quantity +. Stops at `min` and `max`. */
export function QuantityStepper({ quantity, min = 1, max, onQuantityChange, disabled = false }: QuantityStepperProps) {
  const button =
    "grid size-11 place-items-center rounded-lg border border-line bg-card text-xl text-primary " +
    "not-disabled:hover:bg-primary-soft disabled:border-line-soft disabled:text-line";
  return (
    <div role="group" aria-label="Number of tickets" className="flex items-center gap-3">
      <button
        type="button"
        aria-label="Fewer tickets"
        className={button}
        disabled={disabled || quantity <= min}
        onClick={() => onQuantityChange(quantity - 1)}
      >
        −
      </button>
      <output aria-live="polite" className="min-w-8 text-center text-xl font-semibold tabular-nums">
        {quantity}
      </output>
      <button
        type="button"
        aria-label="More tickets"
        className={button}
        disabled={disabled || quantity >= max}
        onClick={() => onQuantityChange(quantity + 1)}
      >
        +
      </button>
      <span className="text-sm text-ink-muted">max {max}</span>
    </div>
  );
}
