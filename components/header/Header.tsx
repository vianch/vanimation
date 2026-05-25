"use client";

import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { ThemeToggle } from "@/components/ui/ThemeToggle/ThemeToggle";
import { I18nNamespaces } from "@/lib/constants/i18n.constants";
import { useProjectStore } from "@/stores/useProjectStore";

export const Header = (): ReactElement => {
  const { t } = useTranslation(I18nNamespaces.Header);
  const fileName = useProjectStore((store) => store.fileName);
  const grid = useProjectStore((store) => store.grid);

  const meta = fileName
    ? t("meta", { fileName, rows: grid.rows, columns: grid.columns })
    : t("emptyMeta");

  return (
    <header
      className="h-14 flex items-center justify-between px-4 border-b"
      style={{
        background: "var(--color-header-bg)",
        color: "var(--color-header-ink)",
        borderColor: "var(--color-header-bg)",
      }}
    >
      <div className="flex items-baseline gap-4">
        <span className="font-display text-xl tracking-widest uppercase">{t("wordmark")}</span>
        <span className="text-xs opacity-70">
          {t("projectLabel")} · {meta}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
      </div>
    </header>
  );
};
