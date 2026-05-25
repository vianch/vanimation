"use client";

import type { ReactElement } from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CollapsibleSection } from "@/components/ui/CollapsibleSection/CollapsibleSection";
import { ExportEngine, ExportFormat } from "@/lib/constants/export.constants";
import { I18nNamespaces } from "@/lib/constants/i18n.constants";
import { ToastKind } from "@/lib/constants/toast.constants";
import { copyCssSnippetToClipboard } from "@/lib/export/cssSnippet";
import { downloadBlob } from "@/lib/export/download";
import { exportGif } from "@/lib/export/gif";
import { exportHtmlBundle } from "@/lib/export/htmlBundle";
import { exportSingleFrame } from "@/lib/export/singleFrame";
import { exportSpriteStrip } from "@/lib/export/spriteStrip";
import { generateId } from "@/lib/utils/id.utils";
import { useExportStore } from "@/stores/useExportStore";
import { usePlaybackStore } from "@/stores/usePlaybackStore";
import { useProjectStore } from "@/stores/useProjectStore";
import { useToastStore } from "@/stores/useToastStore";
import { useUiStore } from "@/stores/useUiStore";
import type { SequenceId } from "@/types/branded";

type ExportRow = {
  readonly format: ExportFormat;
  readonly subtitle: string;
  readonly title: string;
};

export const ExportSection = (): ReactElement => {
  const { t } = useTranslation(I18nNamespaces.Properties);
  const { t: tCommon } = useTranslation(I18nNamespaces.Common);
  const project = useProjectStore((store) => store);
  const scale = useUiStore((store) => store.scale);
  const backgroundMode = useUiStore((store) => store.backgroundMode);
  const backgroundColor = useUiStore((store) => store.backgroundColor);
  const currentStep = usePlaybackStore((store) => store.step);
  const showToast = useToastStore((store) => store.show);
  const startJob = useExportStore((store) => store.startJob);
  const updateProgress = useExportStore((store) => store.updateProgress);
  const completeJob = useExportStore((store) => store.completeJob);
  const failJob = useExportStore((store) => store.failJob);
  const [busyFormat, setBusyFormat] = useState<ExportFormat | null>(null);

  const activeSequence = project.sequences.find(
    (sequence) => sequence.id === project.activeSequenceId,
  );
  const disabled = !activeSequence || activeSequence.frames.length === 0;

  const reportProgress =
    (format: ExportFormat, engine: ExportEngine) =>
    (fraction: number): void => {
      const total = activeSequence?.frames.length ?? 0;
      updateProgress({
        format,
        engine,
        encoded: Math.min(total, Math.round(fraction * total)),
        total,
      });
    };

  const handleCss = async (): Promise<void> => {
    if (!activeSequence) {
      return;
    }
    await copyCssSnippetToClipboard({
      grid: project.grid,
      sequence: activeSequence,
      spriteHeight: project.spriteHeight,
      spriteWidth: project.spriteWidth,
    });
    showToast({ kind: ToastKind.Success, message: tCommon("toasts.cssCopied") });
  };

  const handleSpriteStrip = async (): Promise<void> => {
    if (!activeSequence) {
      return;
    }
    const result = await exportSpriteStrip({
      grid: project.grid,
      sequence: activeSequence,
      spriteHeight: project.spriteHeight,
      spriteUrl: project.spriteUrl,
      spriteWidth: project.spriteWidth,
    });
    downloadBlob(result.blob, result.fileName);
    showToast({ kind: ToastKind.Success, message: tCommon("toasts.spriteStripDownloaded") });
  };

  const handleSingleFrame = async (): Promise<void> => {
    if (!activeSequence) {
      return;
    }
    const result = await exportSingleFrame({
      grid: project.grid,
      scale,
      sequence: activeSequence,
      spriteHeight: project.spriteHeight,
      spriteUrl: project.spriteUrl,
      spriteWidth: project.spriteWidth,
      step: currentStep,
    });
    downloadBlob(result.blob, result.fileName);
    showToast({
      kind: ToastKind.Success,
      message: tCommon("toasts.frameDownloaded", { step: currentStep + 1 }),
    });
  };

  const handleGif = async (sequenceId: SequenceId): Promise<void> => {
    if (!activeSequence) {
      return;
    }
    startJob({
      id: generateId("job"),
      sequenceId,
      format: ExportFormat.Gif,
      engine: ExportEngine.GifJs,
      startedAt: Date.now(),
    });
    const result = await exportGif({
      grid: project.grid,
      onProgress: reportProgress(ExportFormat.Gif, ExportEngine.GifJs),
      sequence: activeSequence,
      spriteHeight: project.spriteHeight,
      spriteUrl: project.spriteUrl,
      spriteWidth: project.spriteWidth,
    });
    downloadBlob(result.blob, result.fileName);
    completeJob();
    showToast({ kind: ToastKind.Success, message: tCommon("toasts.gifSaved") });
  };

  const handleHtmlBundle = async (): Promise<void> => {
    const result = await exportHtmlBundle({
      backgroundColor,
      backgroundMode,
      project,
    });
    downloadBlob(result.blob, result.fileName);
    showToast({ kind: ToastKind.Success, message: tCommon("toasts.htmlBundleSaved") });
  };

  const runExport = (format: ExportFormat): void => {
    if (!activeSequence) {
      return;
    }
    setBusyFormat(format);
    const sequenceId = activeSequence.id;
    const promise =
      format === ExportFormat.Css
        ? handleCss()
        : format === ExportFormat.SpriteStrip
          ? handleSpriteStrip()
          : format === ExportFormat.SingleFrame
            ? handleSingleFrame()
            : format === ExportFormat.Gif
              ? handleGif(sequenceId)
              : format === ExportFormat.HtmlBundle
                ? handleHtmlBundle()
                : Promise.resolve();
    promise
      .catch((caught) => {
        failJob(caught instanceof Error ? caught.message : "Unknown error");
        showToast({
          kind: ToastKind.Error,
          message: tCommon("toasts.exportFailed", {
            message: caught instanceof Error ? caught.message : "Unknown error",
          }),
        });
      })
      .finally(() => setBusyFormat(null));
  };

  const rows: ReadonlyArray<ExportRow> = [
    {
      format: ExportFormat.Css,
      title: t("export.formats.css"),
      subtitle: t("export.formats.cssSubtitle"),
    },
    {
      format: ExportFormat.SpriteStrip,
      title: t("export.formats.spriteStrip"),
      subtitle: t("export.formats.spriteStripSubtitle"),
    },
    {
      format: ExportFormat.SingleFrame,
      title: t("export.formats.singleFrame"),
      subtitle: t("export.formats.singleFrameSubtitle"),
    },
    {
      format: ExportFormat.Gif,
      title: t("export.formats.gif"),
      subtitle: t("export.formats.gifSubtitle"),
    },
    {
      format: ExportFormat.HtmlBundle,
      title: t("export.formats.htmlBundle"),
      subtitle: t("export.formats.htmlBundleSubtitle"),
    },
  ];

  return (
    <CollapsibleSection title={t("export.title")}>
      <div className="flex flex-col gap-1">
        {rows.map((row) => {
          const rowDisabled = disabled || busyFormat !== null;
          const busy = busyFormat === row.format;
          return (
            <button
              key={row.format}
              type="button"
              disabled={rowDisabled}
              aria-busy={busy || undefined}
              aria-label={row.title}
              onClick={() => runExport(row.format)}
              className="flex flex-col items-start text-left rounded border px-3 py-2 transition-opacity hover:opacity-90 disabled:opacity-40"
              style={{
                borderColor: "var(--color-rule-2)",
                background: "var(--color-panel-2)",
                color: "var(--color-ink)",
              }}
            >
              <span className="font-display text-xs uppercase tracking-widest">{row.title}</span>
              <span className="text-[10px] opacity-70" style={{ color: "var(--color-ink-2)" }}>
                {row.subtitle}
              </span>
            </button>
          );
        })}
      </div>
    </CollapsibleSection>
  );
};
