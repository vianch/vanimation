"use client";

import type { ReactElement } from "react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/icon/Icon";
import { I18nNamespaces } from "@/lib/constants/i18n.constants";
import { ThemeMode } from "@/lib/constants/ui.constants";
import { useUiStore } from "@/stores/useUiStore";

export const ThemeToggle = (): ReactElement => {
  const { t } = useTranslation(I18nNamespaces.Ui);
  const theme = useUiStore((store) => store.theme);
  const toggleTheme = useUiStore((store) => store.toggleTheme);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", theme);
    }
  }, [theme]);

  const isDark = theme === ThemeMode.Dark;
  const label = isDark ? t("themeToggle.switchToLight") : t("themeToggle.switchToDark");

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={label}
      className="inline-flex items-center justify-center w-8 h-8 rounded text-[color:var(--color-header-ink)] hover:opacity-80"
    >
      <Icon name={isDark ? "sun" : "moon"} size={16} />
    </button>
  );
};
