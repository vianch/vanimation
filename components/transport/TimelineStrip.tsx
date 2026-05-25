"use client";

import type { DragEvent, ReactElement } from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/icon/Icon";
import { I18nNamespaces } from "@/lib/constants/i18n.constants";
import { StepBadgePrefix } from "@/lib/constants/sheet.constants";
import { TimelineTilePx } from "@/lib/constants/transport.constants";
import { frameAt } from "@/lib/grid/frameMath";
import { reorder } from "@/lib/utils/arrays.utils";
import { useProjectStore } from "@/stores/useProjectStore";
import { usePlaybackStore } from "@/stores/usePlaybackStore";
import type { TimelineStripProps } from "@/types/components";

export const TimelineStrip = ({ sequence }: TimelineStripProps): ReactElement => {
  const { t } = useTranslation(I18nNamespaces.Transport);
  const project = useProjectStore((store) => store);
  const reorderFrames = useProjectStore((store) => store.reorderFrames);
  const removeFrameAtStep = useProjectStore((store) => store.removeFrameAtStep);
  const seekToStep = usePlaybackStore((store) => store.seekToStep);
  const currentStep = usePlaybackStore((store) => store.step);
  const [draggingStep, setDraggingStep] = useState<number | null>(null);

  if (sequence.frames.length === 0) {
    return (
      <div
        className="px-3 py-3 border-t text-xs opacity-70"
        style={{ borderColor: "var(--color-rule)" }}
      >
        {t("timeline.empty")}
      </div>
    );
  }

  const handleDragStart = (event: DragEvent<HTMLDivElement>, step: number): void => {
    setDraggingStep(step);
    event.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>): void => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>, targetStep: number): void => {
    event.preventDefault();
    if (draggingStep === null || draggingStep === targetStep) {
      setDraggingStep(null);
      return;
    }
    reorderFrames(sequence.id, reorder(sequence.frames, draggingStep, targetStep));
    setDraggingStep(null);
  };

  return (
    <div
      className="px-3 py-3 border-t overflow-x-auto"
      style={{ borderColor: "var(--color-rule)" }}
    >
      <div className="flex items-center gap-1">
        {sequence.frames.map((frame, step) => {
          const rect = frameAt(
            frame.row,
            frame.column,
            project.grid,
            project.spriteWidth,
            project.spriteHeight,
          );
          const isActive = step === currentStep;
          const tileScale =
            rect.width === 0 ? 1 : TimelineTilePx / Math.max(rect.width, rect.height);

          return (
            <div
              key={`${frame.index}-${step}`}
              draggable
              onDragStart={(event) => handleDragStart(event, step)}
              onDragOver={handleDragOver}
              onDrop={(event) => handleDrop(event, step)}
              onClick={() => seekToStep(step, sequence.frames.length)}
              role="button"
              tabIndex={0}
              aria-label={t("timeline.removeFrame", { step: step + 1 })}
              className="relative shrink-0 rounded border flex flex-col items-center cursor-grab active:cursor-grabbing"
              style={{
                width: TimelineTilePx,
                height: TimelineTilePx,
                borderColor: isActive ? "var(--color-accent)" : "var(--color-rule-2)",
                background: "var(--color-panel-2)",
                opacity: draggingStep === step ? 0.4 : 1,
              }}
            >
              <div
                className="pixelated"
                style={{
                  width: rect.width * tileScale,
                  height: rect.height * tileScale,
                  backgroundImage: `url(${project.spriteUrl})`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: `-${rect.x * tileScale}px -${rect.y * tileScale}px`,
                  backgroundSize: `${project.spriteWidth * tileScale}px ${
                    project.spriteHeight * tileScale
                  }px`,
                  imageRendering: "pixelated",
                  marginTop: 4,
                }}
              />
              <span
                className="font-display text-[10px] leading-none absolute bottom-0.5 right-1"
                style={{ color: "var(--color-ink-2)" }}
              >
                {StepBadgePrefix}
                {step + 1}
              </span>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  removeFrameAtStep(sequence.id, step);
                }}
                aria-label={t("timeline.removeFrame", { step: step + 1 })}
                className="absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center rounded-full opacity-80 hover:opacity-100"
                style={{ background: "var(--color-danger)", color: "var(--color-accent-ink)" }}
              >
                <Icon name="x" size={10} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
