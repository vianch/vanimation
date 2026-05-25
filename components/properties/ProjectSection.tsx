"use client";

import type { ChangeEvent, ReactElement } from "react";
import { useCallback, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/Button/Button";
import { CollapsibleSection } from "@/components/ui/CollapsibleSection/CollapsibleSection";
import { ButtonVariant } from "@/lib/constants/components.constants";
import { I18nNamespaces } from "@/lib/constants/i18n.constants";
import { AcceptedUploadTypes } from "@/lib/constants/sheet.constants";
import { ToastKind } from "@/lib/constants/toast.constants";
import { parseSheetFile } from "@/lib/grid/parseSheet";
import { useProjectStore } from "@/stores/useProjectStore";
import { useToastStore } from "@/stores/useToastStore";

export const ProjectSection = (): ReactElement => {
  const { t } = useTranslation(I18nNamespaces.Properties);
  const { t: tSheet } = useTranslation(I18nNamespaces.Sheet);
  const fileName = useProjectStore((store) => store.fileName);
  const spriteUrl = useProjectStore((store) => store.spriteUrl);
  const loadSheet = useProjectStore((store) => store.loadSheet);
  const showToast = useToastStore((store) => store.show);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [busy, setBusy] = useState(false);

  const handlePick = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) {
        return;
      }
      setBusy(true);
      try {
        const parsed = await parseSheetFile(file);
        loadSheet({
          spriteUrl: parsed.url,
          spriteWidth: parsed.width,
          spriteHeight: parsed.height,
          fileName: parsed.fileName,
        });
      } catch (caught) {
        showToast({
          kind: ToastKind.Error,
          message: caught instanceof Error ? caught.message : tSheet("upload.readError"),
        });
      } finally {
        setBusy(false);
        event.target.value = "";
      }
    },
    [loadSheet, showToast, tSheet],
  );

  return (
    <CollapsibleSection title={t("project.title")}>
      <p className="text-xs truncate" style={{ color: "var(--color-ink-2)" }}>
        {fileName || t("project.empty")}
      </p>
      <input
        ref={inputRef}
        type="file"
        accept={AcceptedUploadTypes}
        className="sr-only"
        onChange={handlePick}
      />
      <Button
        variant={ButtonVariant.Outlined}
        loading={busy}
        onClick={() => inputRef.current?.click()}
      >
        {spriteUrl ? t("project.replace") : t("project.upload")}
      </Button>
    </CollapsibleSection>
  );
};
