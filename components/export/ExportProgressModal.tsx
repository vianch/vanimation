"use client";

import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { Modal } from "@/components/ui/Modal/Modal";
import { I18nNamespaces } from "@/lib/constants/i18n.constants";
import { useExportStore } from "@/stores/useExportStore";

export const ExportProgressModal = (): ReactElement | null => {
  const { t } = useTranslation(I18nNamespaces.Properties);
  const job = useExportStore((store) => store.job);
  const progress = useExportStore((store) => store.progress);
  const cancelJob = useExportStore((store) => store.cancelJob);

  if (!job) {
    return null;
  }

  const fraction = progress && progress.total > 0 ? progress.encoded / progress.total : 0;
  const percent = Math.round(fraction * 100);

  return (
    <Modal
      open
      title={t("export.modal.title", { format: job.format })}
      onClose={cancelJob}
      onCancel={cancelJob}
      cancelLabel={t("export.modal.cancel")}
      disableBackdropClose
    >
      <div className="flex flex-col gap-3">
        <p className="text-xs opacity-70">
          {t("export.modal.engineLabel", { engine: job.engine })}
        </p>
        <div
          className="h-2 w-full rounded overflow-hidden"
          style={{ background: "var(--color-rule)" }}
        >
          <div
            className="h-2 transition-all"
            style={{ width: `${percent}%`, background: "var(--color-accent)" }}
          />
        </div>
        <p className="text-xs">
          {progress
            ? t("export.modal.progress", { encoded: progress.encoded, total: progress.total })
            : t("export.modal.starting")}
        </p>
      </div>
    </Modal>
  );
};
