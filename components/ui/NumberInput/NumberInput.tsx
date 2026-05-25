"use client";

import type { ChangeEvent, FocusEvent, KeyboardEvent, ReactElement } from "react";
import { useState } from "react";
import { KeyNames } from "@/lib/constants/ui.constants";
import { clamp } from "@/lib/utils/math.utils";
import type { NumberInputProps } from "@/types/components";

export const NumberInput = ({
  ariaLabel,
  max,
  min,
  onChange,
  step = 1,
  suffix,
  value,
}: NumberInputProps): ReactElement => {
  const [draft, setDraft] = useState<string | null>(null);

  const propString = Number.isFinite(value) ? String(Math.trunc(value)) : "";
  const displayValue = draft !== null ? draft : propString;

  const normalize = (raw: string): string => {
    const digitsAndMinus = raw.replace(/[^0-9-]/g, "");
    const negative = digitsAndMinus.startsWith("-");
    const digits = digitsAndMinus.replace(/-/g, "");
    return negative ? `-${digits}` : digits;
  };

  const commitNumeric = (next: number): void => {
    const lower = min ?? Number.NEGATIVE_INFINITY;
    const upper = max ?? Number.POSITIVE_INFINITY;
    onChange(clamp(next, lower, upper));
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const cleaned = normalize(event.target.value);
    setDraft(cleaned);
    if (cleaned === "" || cleaned === "-") {
      return;
    }
    const parsed = Number(cleaned);
    if (Number.isFinite(parsed)) {
      commitNumeric(parsed);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (event.key !== KeyNames.ArrowUp && event.key !== KeyNames.ArrowDown) {
      return;
    }
    event.preventDefault();
    const current = Number.isFinite(value) ? value : 0;
    const delta = event.key === KeyNames.ArrowUp ? step : -step;
    const factor = event.shiftKey ? 10 : 1;
    const next = current + delta * factor;
    commitNumeric(next);
    setDraft(null);
  };

  const handleFocus = (event: FocusEvent<HTMLInputElement>): void => {
    setDraft(propString);
    event.currentTarget.select();
  };

  const handleBlur = (): void => {
    if (draft === "" || draft === "-") {
      commitNumeric(0);
    }
    setDraft(null);
  };

  return (
    <label
      className="inline-flex items-center gap-1 rounded border px-2 h-8 text-xs"
      style={{ borderColor: "var(--color-rule-2)", background: "var(--color-panel-2)" }}
    >
      <input
        type="text"
        aria-label={ariaLabel}
        value={displayValue}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        inputMode="numeric"
        className="w-full bg-transparent outline-none"
        style={{ color: "var(--color-ink)" }}
      />
      {suffix ? (
        <span className="text-[10px] uppercase opacity-60" style={{ color: "var(--color-ink-2)" }}>
          {suffix}
        </span>
      ) : null}
    </label>
  );
};
