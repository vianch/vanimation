"use client";

import type { ReactElement } from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/icon/Icon";
import { SequenceChip } from "@/components/sequence/SequenceChip";
import { ConfirmModal } from "@/components/ui/Modal/ConfirmModal";
import { Tooltip } from "@/components/ui/Tooltip/Tooltip";
import { I18nNamespaces } from "@/lib/constants/i18n.constants";
import { Direction as TooltipDirection } from "@/lib/constants/tooltip.constants";
import { useProjectStore } from "@/stores/useProjectStore";

export const SequenceList = (): ReactElement => {
  const { t } = useTranslation(I18nNamespaces.Sequence);
  const { t: tCommon } = useTranslation(I18nNamespaces.Common);
  const sequences = useProjectStore((store) => store.sequences);
  const activeSequenceId = useProjectStore((store) => store.activeSequenceId);
  const createSequence = useProjectStore((store) => store.createSequence);
  const clearAllSequences = useProjectStore((store) => store.clearAllSequences);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const hasSequences = sequences.length > 0;

  const handleConfirmClear = (): void => {
    clearAllSequences();
    setConfirmClearOpen(false);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xs uppercase tracking-widest opacity-70">{t("title")}</h2>
        <div className="flex items-center gap-1">
          <Tooltip label={t("actions.new")} direction={TooltipDirection.Bottom}>
            <button
              type="button"
              onClick={() => createSequence()}
              aria-label={t("actions.new")}
              className="inline-flex items-center justify-center w-7 h-7 rounded border"
              style={{
                borderColor: "var(--color-rule-2)",
                background: "var(--color-panel-2)",
                color: "var(--color-ink)",
              }}
            >
              <Icon name="plus" size={14} />
            </button>
          </Tooltip>
          <Tooltip label={t("actions.clearAll")} direction={TooltipDirection.Bottom}>
            <button
              type="button"
              onClick={() => setConfirmClearOpen(true)}
              disabled={!hasSequences}
              aria-label={t("actions.clearAll")}
              className="inline-flex items-center justify-center w-7 h-7 rounded border transition-opacity disabled:opacity-40"
              style={{
                borderColor: "var(--color-rule-2)",
                background: "var(--color-panel-2)",
                color: "var(--color-danger)",
              }}
            >
              <Icon name="trash" size={14} />
            </button>
          </Tooltip>
        </div>
      </div>

      {hasSequences ? (
        <ul className="flex flex-col gap-1">
          {sequences.map((sequence) => (
            <li key={sequence.id}>
              <SequenceChip active={sequence.id === activeSequenceId} sequence={sequence} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs opacity-70">{t("empty")}</p>
      )}

      <ConfirmModal
        open={confirmClearOpen}
        title={t("actions.clearAll")}
        message={t("actions.clearAllConfirm")}
        acceptLabel={tCommon("modal.accept")}
        closeLabel={tCommon("modal.close")}
        onAccept={handleConfirmClear}
        onClose={() => setConfirmClearOpen(false)}
      />
    </div>
  );
};
