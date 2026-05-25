"use client";

import type { ReactElement } from "react";
import type { SegmentedControlProps } from "@/types/components";

export const SegmentedControl = <Value extends string>({
  ariaLabel,
  onChange,
  options,
  value,
}: SegmentedControlProps<Value>): ReactElement => (
  <div
    role="tablist"
    aria-label={ariaLabel}
    className="inline-flex items-center rounded border p-0.5 gap-0.5"
    style={{ borderColor: "var(--color-rule)", background: "var(--color-panel)" }}
  >
    {options.map((option) => {
      const isActive = option.value === value;
      return (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={isActive}
          onClick={() => onChange(option.value)}
          className="font-display text-[11px] uppercase tracking-widest px-3 py-1 rounded transition-colors"
          style={{
            background: isActive ? "var(--color-accent)" : "transparent",
            color: isActive ? "var(--color-accent-ink)" : "var(--color-ink-2)",
          }}
        >
          {option.label}
        </button>
      );
    })}
  </div>
);
