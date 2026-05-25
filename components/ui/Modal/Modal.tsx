"use client";

import type { MouseEvent, ReactElement } from "react";
import { useEffect, useRef } from "react";

import { ButtonVariant } from "@/lib/constants/components.constants";
import { EventNames } from "@/lib/constants/events.constants";
import { KeyNames } from "@/lib/constants/ui.constants";
import { focusBoundary } from "@/lib/utils/focusTrap.utils";

import { Icon } from "@/components/icon/Icon";
import { Button } from "@/components/ui/Button/Button";

import type { ModalProps } from "@/types/components";

const FallbackCloseLabel = "Close" as const;

export const Modal = ({
  acceptLabel,
  cancelLabel,
  children,
  closeAriaLabel,
  disableBackdropClose = false,
  onAccept,
  onCancel,
  onClose,
  open,
  title,
}: ModalProps): ReactElement | null => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const dismiss = onClose ?? onCancel;

  useEffect(() => {
    if (!open) {
      return;
    }
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const container = containerRef.current;
    if (container) {
      const { first } = focusBoundary(container);
      if (first) {
        first.focus();
      }
    }

    const handleKey = (event: KeyboardEvent): void => {
      if (event.key === KeyNames.Escape) {
        if (!disableBackdropClose && dismiss) {
          dismiss();
        }
        return;
      }
      if (event.key !== KeyNames.Tab || !containerRef.current) {
        return;
      }
      const { first, last } = focusBoundary(containerRef.current);
      if (!first || !last) {
        return;
      }
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
        return;
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener(EventNames.KeyDown, handleKey);
    return () => {
      window.removeEventListener(EventNames.KeyDown, handleKey);
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
      }
    };
  }, [open, dismiss, disableBackdropClose]);

  if (!open) {
    return null;
  }

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>): void => {
    if (event.target !== event.currentTarget) {
      return;
    }
    if (disableBackdropClose || !dismiss) {
      return;
    }
    dismiss();
  };

  const showCancel = Boolean(onCancel && cancelLabel);
  const showAccept = Boolean(onAccept && acceptLabel);
  const showFooter = showCancel || showAccept;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0, 0, 0, 0.55)" }}
    >
      <div
        ref={containerRef}
        className="relative w-full max-w-md rounded-md border shadow-2xl"
        style={{
          background: "var(--color-panel-2)",
          borderColor: "var(--color-rule-2)",
          color: "var(--color-ink)",
        }}
      >
        <header
          className="flex items-center justify-between border-b px-4 py-3"
          style={{ borderColor: "var(--color-rule)" }}
        >
          <h2 className="font-display text-xs uppercase tracking-widest">{title}</h2>
          {dismiss ? (
            <button
              type="button"
              onClick={dismiss}
              aria-label={closeAriaLabel ?? cancelLabel ?? FallbackCloseLabel}
              className="inline-flex items-center justify-center w-7 h-7 rounded opacity-70 hover:opacity-100"
            >
              <Icon name="x" size={14} />
            </button>
          ) : null}
        </header>
        <div className="px-4 py-4">{children}</div>
        {showFooter ? (
          <footer
            className="flex items-center justify-end gap-2 border-t px-4 py-3"
            style={{ borderColor: "var(--color-rule)" }}
          >
            {showCancel && onCancel ? (
              <Button variant={ButtonVariant.Outlined} onClick={onCancel}>
                {cancelLabel}
              </Button>
            ) : null}
            {showAccept && onAccept ? (
              <Button variant={ButtonVariant.Primary} onClick={onAccept}>
                {acceptLabel}
              </Button>
            ) : null}
          </footer>
        ) : null}
      </div>
    </div>
  );
};
