"use client";

import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/icon/Icon";
import { ButtonSizeClass, ButtonVariantStyle } from "@/lib/constants/buttonStyles.constants";
import { ButtonSize, ButtonVariant } from "@/lib/constants/components.constants";
import { I18nNamespaces } from "@/lib/constants/i18n.constants";
import type { ButtonProps } from "@/types/components";

export const Button = ({
  children,
  variant = ButtonVariant.Primary,
  size = ButtonSize.Md,
  loading = false,
  disabled = false,
  iconLeft,
  iconRight,
  className,
  type = "button",
  ...rest
}: ButtonProps): ReactElement => {
  const { t } = useTranslation(I18nNamespaces.Common);
  const isDisabled = disabled || loading;
  const sizeClass = ButtonSizeClass[size];
  const variantStyle = ButtonVariantStyle[variant];

  return (
    <button
      {...rest}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      aria-disabled={isDisabled || undefined}
      className={`font-display uppercase tracking-widest inline-flex items-center justify-center gap-2 rounded border transition-opacity ${sizeClass} ${
        isDisabled ? "opacity-60" : "hover:opacity-90"
      } ${className ?? ""}`.trim()}
      style={variantStyle}
    >
      {iconLeft ? <Icon name={iconLeft} size={14} /> : null}
      <span>{loading ? t("button.loading") : children}</span>
      {iconRight ? <Icon name={iconRight} size={14} /> : null}
    </button>
  );
};
