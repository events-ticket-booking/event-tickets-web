"use client";

import { useEffect, useId, useRef } from "react";
import { DangerTextButton, LinkButton } from "./Buttons";

interface ConfirmDialogProps {
  title: string;
  text: string;
  confirmText: string;
  dismissText: string;
  onConfirm: () => void;
  onDismiss: () => void;
}

/** Asks before a destructive action. Render it only while open. Esc and a click outside dismiss it. */
export function ConfirmDialog({ title, text, confirmText, dismissText, onConfirm, onDismiss }: ConfirmDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-text`}
      onCancel={onDismiss}
      onClick={(e) => {
        // The inner div covers the whole box, so a click on the dialog itself is on the backdrop.
        if (e.target === e.currentTarget) onDismiss();
      }}
      className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-2xl bg-dialog text-ink shadow-xl backdrop:bg-scrim"
    >
      <div className="p-6">
        <h2 id={`${id}-title`} className="text-lg font-bold">
          {title}
        </h2>
        <p id={`${id}-text`} className="mt-2 text-sm text-ink-muted">
          {text}
        </p>
        <div className="mt-6 flex justify-end gap-2">
          {/* First, so it gets the initial focus: Enter must not cancel anything by accident. */}
          <LinkButton onClick={onDismiss}>{dismissText}</LinkButton>
          <DangerTextButton onClick={onConfirm}>{confirmText}</DangerTextButton>
        </div>
      </div>
    </dialog>
  );
}
