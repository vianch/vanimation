"use client";

import type { ReactElement } from "react";
import { Icon } from "@/components/icon/Icon";
import type { CollapsibleSectionProps } from "@/types/components";

export const CollapsibleSection = ({
  children,
  defaultOpen = true,
  onToggle,
  title,
}: CollapsibleSectionProps): ReactElement => (
  <details
    open={defaultOpen}
    onToggle={(event) => onToggle?.((event.target as HTMLDetailsElement).open)}
    className="border-b"
    style={{ borderColor: "var(--color-rule)" }}
  >
    <summary className="list-none flex items-center justify-between py-3 px-1 select-none">
      <span
        className="font-display text-xs uppercase tracking-widest"
        style={{ color: "var(--color-ink)" }}
      >
        {title}
      </span>
      <Icon
        name="chevron-down"
        size={14}
        className="opacity-60 transition-transform [details[open]_&]:rotate-180"
      />
    </summary>
    <div className="pb-3 px-1 space-y-2">{children}</div>
  </details>
);
