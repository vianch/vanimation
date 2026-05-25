"use client";

import type { ReactElement } from "react";
import { Icon } from "@/components/icon/Icon";
import { toastAccentColor, toastIconName } from "@/lib/icons/toastIcons";
import type { ToastDescriptor } from "@/types/stores";

type ToastProps = {
  readonly descriptor: ToastDescriptor;
  readonly onDismiss: () => void;
};

export const Toast = ({ descriptor, onDismiss }: ToastProps): ReactElement => (
  <div
    role="status"
    aria-live="polite"
    className="flex items-center gap-2 rounded border px-3 py-2 shadow-md"
    style={{
      background: "var(--color-panel-2)",
      borderColor: toastAccentColor(descriptor.kind),
      color: "var(--color-ink)",
    }}
  >
    <span
      aria-hidden="true"
      className="inline-flex items-center justify-center w-5 h-5 rounded-full"
      style={{ background: toastAccentColor(descriptor.kind), color: "var(--color-accent-ink)" }}
    >
      <Icon name={toastIconName(descriptor.kind)} size={12} />
    </span>
    <span className="text-xs">{descriptor.message}</span>
    <button
      type="button"
      onClick={onDismiss}
      aria-label="Dismiss notification"
      className="ml-2 opacity-70 hover:opacity-100"
    >
      <Icon name="x" size={12} />
    </button>
  </div>
);
