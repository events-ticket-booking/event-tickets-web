"use client";

import { useId, useState, type ReactNode } from "react";
import { fromLocalInputValue, toLocalInputValue } from "@/lib/format";
import { useIsClient } from "@/lib/useIsClient";
import { cx } from "@/lib/cx";

interface FieldProps {
  label: string;
  disabled?: boolean;
  required?: boolean;
  /** Hint under the field, such as "At least 8 characters". */
  hint?: string;
  /** Replaces the hint and marks the field invalid. */
  error?: string;
}

interface InputAttributes {
  id: string;
  disabled: boolean;
  required: boolean;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
  className: string;
}

/** Label, control and hint/error line, wired together for screen readers. */
function Field({
  label,
  disabled = false,
  required = false,
  hint,
  error,
  children,
}: FieldProps & { children: (attributes: InputAttributes) => ReactNode }) {
  const id = useId();
  const message = error ?? hint;
  return (
    <div className="w-full">
      <label htmlFor={id} className={cx("mb-1 block text-sm font-medium", disabled && "text-ink-muted")}>
        {label}
      </label>
      {children({
        id,
        disabled,
        required,
        "aria-invalid": error !== undefined,
        "aria-describedby": message ? `${id}-message` : undefined,
        className: cx(
          "block min-h-11 w-full rounded-lg border bg-card px-3 py-2 text-base",
          "disabled:cursor-not-allowed disabled:border-line-soft disabled:bg-page disabled:text-ink-muted",
          error ? "border-danger" : "border-line",
        ),
      })}
      {message && (
        <p id={`${id}-message`} className={cx("mt-1 text-sm", error ? "text-danger" : "text-ink-muted")}>
          {message}
        </p>
      )}
    </div>
  );
}

interface AppTextFieldProps extends FieldProps {
  value: string;
  onValueChange: (value: string) => void;
  type?: "text" | "email" | "number";
  autoComplete?: string;
  /** More than 1 makes it a multi-line text area. */
  minLines?: number;
}

export function AppTextField({
  value,
  onValueChange,
  type = "text",
  autoComplete,
  minLines = 1,
  ...field
}: AppTextFieldProps) {
  return (
    <Field {...field}>
      {(attributes) =>
        minLines > 1 ? (
          <textarea {...attributes} rows={minLines} value={value} onChange={(e) => onValueChange(e.target.value)} />
        ) : (
          <input
            {...attributes}
            type={type}
            autoComplete={autoComplete}
            value={value}
            onChange={(e) => onValueChange(e.target.value)}
          />
        )
      }
    </Field>
  );
}

interface PasswordFieldProps extends Omit<FieldProps, "label"> {
  value: string;
  onValueChange: (value: string) => void;
  label?: string;
  /** "new-password" on the register form, so password managers offer to create one. */
  autoComplete?: "current-password" | "new-password";
}

export function PasswordField({
  value,
  onValueChange,
  label = "Password",
  autoComplete = "current-password",
  ...field
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  return (
    <Field label={label} {...field}>
      {(attributes) => (
        <div className="relative">
          <input
            {...attributes}
            className={cx(attributes.className, "pr-16")}
            type={visible ? "text" : "password"}
            autoComplete={autoComplete}
            value={value}
            onChange={(e) => onValueChange(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            disabled={attributes.disabled}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 rounded-lg px-3 text-sm font-semibold text-primary disabled:text-line"
          >
            {visible ? "Hide" : "Show"}
          </button>
        </div>
      )}
    </Field>
  );
}

interface DateTimeFieldProps extends FieldProps {
  /** ISO instant, or null when nothing is picked. */
  value: string | null;
  onValueChange: (value: string | null) => void;
}

/** Date and time picker. Shows the browser's time zone; the value going in and out is a UTC instant. */
export function DateTimeField({ value, onValueChange, ...field }: DateTimeFieldProps) {
  const isClient = useIsClient();
  return (
    <Field {...field}>
      {(attributes) => (
        <input
          {...attributes}
          type="datetime-local"
          value={isClient ? toLocalInputValue(value) : ""}
          onChange={(e) => onValueChange(fromLocalInputValue(e.target.value))}
        />
      )}
    </Field>
  );
}
