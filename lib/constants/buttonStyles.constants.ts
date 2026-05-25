import type { CSSProperties } from "react";
import { ButtonSize, ButtonVariant } from "@/lib/constants/components.constants";

export const ButtonSizeClass: Readonly<Record<ButtonSize, string>> = {
  [ButtonSize.Lg]: "h-11 px-5 text-sm",
  [ButtonSize.Md]: "h-9 px-4 text-xs",
  [ButtonSize.Sm]: "h-7 px-3 text-[11px]",
};

export const ButtonVariantStyle: Readonly<Record<ButtonVariant, CSSProperties>> = {
  [ButtonVariant.Outlined]: {
    background: "transparent",
    borderColor: "var(--color-rule-2)",
    color: "var(--color-ink)",
  },
  [ButtonVariant.Primary]: {
    background: "var(--color-accent)",
    borderColor: "var(--color-accent)",
    color: "var(--color-accent-ink)",
  },
  [ButtonVariant.Secondary]: {
    background: "var(--color-panel)",
    borderColor: "var(--color-rule-2)",
    color: "var(--color-ink)",
  },
};
