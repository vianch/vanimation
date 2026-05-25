"use client";

import type { ChangeEvent, DragEvent, ReactElement } from "react";
import { useCallback, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/icon/Icon";
import { Button } from "@/components/ui/Button/Button";
import { ButtonVariant } from "@/lib/constants/components.constants";
import { DemoGridDefaults } from "@/lib/constants/demo.constants";
import { I18nNamespaces } from "@/lib/constants/i18n.constants";
import { AcceptedUploadTypes } from "@/lib/constants/sheet.constants";
import { createDemoSprite } from "@/lib/demo/proceduralSprite";
import { parseSheetFile } from "@/lib/grid/parseSheet";
import { useProjectStore } from "@/stores/useProjectStore";

export const SheetUpload = (): ReactElement => {
  const { t } = useTranslation(I18nNamespaces.Sheet);
  const loadSheet = useProjectStore((store) => store.loadSheet);
  const updateGrid = useProjectStore((store) => store.updateGrid);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleFile = useCallback(
    async (file: File) => {
      setBusy(true);
      setError(null);
      try {
        const parsed = await parseSheetFile(file);
        loadSheet({
          spriteUrl: parsed.url,
          spriteWidth: parsed.width,
          spriteHeight: parsed.height,
          fileName: parsed.fileName,
        });
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : t("upload.readError"));
      } finally {
        setBusy(false);
      }
    },
    [loadSheet, t],
  );

  const onPick = (event: ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0];
    if (file) {
      void handleFile(file);
    }
  };

  const onDrop = (event: DragEvent<HTMLDivElement>): void => {
    event.preventDefault();
    setDragOver(false);
    const file = event.dataTransfer.files[0];
    if (file) {
      void handleFile(file);
    }
  };

  const loadDemo = useCallback(async () => {
    setBusy(true);
    setError(null);
    try {
      const demo = await createDemoSprite();
      loadSheet({
        spriteUrl: demo.url,
        spriteWidth: demo.width,
        spriteHeight: demo.height,
        fileName: demo.fileName,
      });
      updateGrid(DemoGridDefaults);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t("upload.demoError"));
    } finally {
      setBusy(false);
    }
  }, [loadSheet, updateGrid, t]);

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={onDrop}
      className={`flex flex-col items-center justify-center gap-3 rounded-md border-2 border-dashed p-8 text-center transition-colors ${
        dragOver ? "border-[color:var(--color-accent)]" : "border-[color:var(--color-rule)]"
      }`}
      style={{ background: "var(--color-panel-2)" }}
    >
      <Icon name="upload" size={28} />
      <p className="font-display text-sm uppercase tracking-widest">{t("upload.dragHint")}</p>
      <p className="text-xs opacity-70">{t("upload.formats")}</p>

      <input
        ref={inputRef}
        type="file"
        accept={AcceptedUploadTypes}
        className="sr-only"
        onChange={onPick}
      />

      <div className="flex items-center gap-3 pt-2">
        <Button
          variant={ButtonVariant.Primary}
          loading={busy}
          onClick={() => inputRef.current?.click()}
        >
          {t("upload.chooseFile")}
        </Button>
        <Button variant={ButtonVariant.Outlined} loading={busy} onClick={() => void loadDemo()}>
          {t("upload.loadDemo")}
        </Button>
      </div>

      {error ? (
        <p className="text-xs" style={{ color: "var(--color-danger)" }}>
          {error}
        </p>
      ) : null}
    </div>
  );
};
