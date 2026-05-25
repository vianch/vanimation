"use client";

import type { ChangeEvent, ReactElement } from "react";
import type { SelectProps } from "@/types/components";

export const Select = <Value extends string>({
  ariaLabel,
  onChange,
  options,
  value,
}: SelectProps<Value>): ReactElement => {
  const handleChange = (event: ChangeEvent<HTMLSelectElement>): void => {
    onChange(event.target.value as Value);
  };

  return (
    <select
      aria-label={ariaLabel}
      value={value}
      onChange={handleChange}
      className="h-8 rounded border px-2 text-xs outline-none"
      style={{
        background: "var(--color-panel-2)",
        borderColor: "var(--color-rule-2)",
        color: "var(--color-ink)",
      }}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};
