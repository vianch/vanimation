"use client";

import type { ReactElement } from "react";
import { Icon } from "@/components/icon/Icon";
import type { TransportControlButtonProps } from "@/types/components";

export const TransportControlButton = ({
  ariaLabel,
  disabled,
  icon,
  onClick,
  pressed,
}: TransportControlButtonProps): ReactElement => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-label={ariaLabel}
    aria-pressed={pressed}
    className="inline-flex items-center justify-center w-8 h-8 rounded border transition-opacity hover:opacity-90 disabled:opacity-50"
    style={{
      borderColor: "var(--color-rule-2)",
      background: "var(--color-panel)",
      color: "var(--color-ink)",
    }}
  >
    <Icon name={icon} size={16} />
  </button>
);
