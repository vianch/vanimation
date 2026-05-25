"use client";

import type { ChangeEvent, KeyboardEvent, ReactElement } from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/icon/Icon";
import { I18nNamespaces } from "@/lib/constants/i18n.constants";
import { KeyNames } from "@/lib/constants/ui.constants";
import { useProjectStore } from "@/stores/useProjectStore";
import type { SequenceChipProps } from "@/types/components";

export const SequenceChip = ({ active, sequence }: SequenceChipProps): ReactElement => {
  const { t } = useTranslation(I18nNamespaces.Sequence);
  const setActiveSequence = useProjectStore((store) => store.setActiveSequence);
  const renameSequence = useProjectStore((store) => store.renameSequence);
  const duplicateSequence = useProjectStore((store) => store.duplicateSequence);
  const removeSequence = useProjectStore((store) => store.removeSequence);

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(sequence.name);

  const beginEdit = (): void => {
    setActiveSequence(sequence.id);
    setDraft(sequence.name);
    setEditing(true);
  };

  const commit = (): void => {
    const next = draft.trim();
    if (next.length > 0 && next !== sequence.name) {
      renameSequence(sequence.id, next);
    }
    setEditing(false);
  };

  const cancel = (): void => {
    setDraft(sequence.name);
    setEditing(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === KeyNames.Enter) {
      event.preventDefault();
      commit();
      return;
    }
    if (event.key === KeyNames.Escape) {
      event.preventDefault();
      cancel();
    }
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setDraft(event.target.value);
  };

  return (
    <div
      className="group flex items-center gap-2 rounded border px-2 py-2"
      style={{
        background: active ? "var(--color-panel-2)" : "transparent",
        borderColor: active ? "var(--color-accent)" : "var(--color-rule)",
      }}
    >
      <button
        type="button"
        onClick={() => setActiveSequence(sequence.id)}
        aria-label={sequence.name}
        className="flex items-center justify-center"
      >
        <span
          aria-hidden="true"
          className="inline-block w-2 h-2 rounded-full"
          style={{ background: active ? "var(--color-accent)" : "var(--color-rule-2)" }}
        />
      </button>

      <div className="flex flex-col flex-1 min-w-0">
        {editing ? (
          <input
            type="text"
            autoFocus
            value={draft}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onBlur={commit}
            aria-label={t("actions.rename")}
            placeholder={t("actions.renamePlaceholder")}
            className="font-display text-xs uppercase tracking-wider bg-transparent outline-none border-b w-full"
            style={{ color: "var(--color-ink)", borderColor: "var(--color-accent)" }}
          />
        ) : (
          <button
            type="button"
            onClick={beginEdit}
            aria-label={t("actions.rename")}
            className="font-display text-xs uppercase tracking-wider text-left truncate"
            style={{ color: "var(--color-ink)" }}
          >
            {sequence.name}
          </button>
        )}
        <span className="text-[10px] opacity-70 truncate" style={{ color: "var(--color-ink-2)" }}>
          {t("chip.frames", { count: sequence.frames.length })} ·{" "}
          {t("chip.fps", { fps: sequence.framesPerSecond })}
        </span>
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100">
        <button
          type="button"
          onClick={() => duplicateSequence(sequence.id)}
          aria-label={t("actions.duplicate")}
          className="inline-flex items-center justify-center w-6 h-6 rounded"
          style={{ color: "var(--color-ink-2)" }}
        >
          <Icon name="copy" size={12} />
        </button>
        <button
          type="button"
          onClick={() => removeSequence(sequence.id)}
          aria-label={t("actions.delete")}
          className="inline-flex items-center justify-center w-6 h-6 rounded"
          style={{ color: "var(--color-danger)" }}
        >
          <Icon name="trash" size={12} />
        </button>
      </div>
    </div>
  );
};
