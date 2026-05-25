"use client";

import type { ReactElement, ReactNode } from "react";

type PropertiesFieldProps = {
  readonly children: ReactNode;
  readonly label: string;
};

export const PropertiesField = ({ children, label }: PropertiesFieldProps): ReactElement => (
  <label className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
    <span className="opacity-70 flex-shrink-0" style={{ color: "var(--color-ink-2)" }}>
      {label}
    </span>
    <span className="flex-shrink min-w-0 max-w-full">{children}</span>
  </label>
);
