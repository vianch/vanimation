"use client";

import { useEffect } from "react";
import { EventNames } from "@/lib/constants/events.constants";
import { KeyNames } from "@/lib/constants/ui.constants";
import { hasPrimaryModifier, isFormFieldFocused, parseDigit } from "@/lib/utils/keyboard.utils";
import { decileToStep } from "@/lib/utils/scrubber.utils";
import { useExportStore } from "@/stores/useExportStore";
import { usePlaybackStore } from "@/stores/usePlaybackStore";
import { useProjectStore } from "@/stores/useProjectStore";
import type { SequenceId } from "@/types/branded";

const cycleSequenceId = (
  sequenceIds: ReadonlyArray<SequenceId>,
  current: SequenceId | null,
  step: 1 | -1,
): SequenceId | null => {
  if (sequenceIds.length === 0) {
    return current;
  }
  const currentIndex = current ? sequenceIds.indexOf(current) : -1;
  const nextIndex = (currentIndex + step + sequenceIds.length) % sequenceIds.length;
  return sequenceIds[nextIndex] ?? null;
};

export const useKeyboardShortcuts = (): void => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (isFormFieldFocused(event.target)) {
        return;
      }

      const projectStore = useProjectStore.getState();
      const playbackStore = usePlaybackStore.getState();
      const exportStore = useExportStore.getState();
      const activeSequence = projectStore.sequences.find(
        (sequence) => sequence.id === projectStore.activeSequenceId,
      );
      const frameCount = activeSequence?.frames.length ?? 0;

      if (event.key === KeyNames.Escape) {
        if (exportStore.job) {
          exportStore.cancelJob();
          event.preventDefault();
        }
        return;
      }

      if (event.key === KeyNames.Space) {
        playbackStore.togglePlay();
        event.preventDefault();
        return;
      }

      if (event.key === KeyNames.Comma) {
        playbackStore.stepBack(frameCount);
        event.preventDefault();
        return;
      }

      if (event.key === KeyNames.Period) {
        playbackStore.stepForward(frameCount);
        event.preventDefault();
        return;
      }

      const digit = parseDigit(event.key);
      if (digit !== null) {
        playbackStore.seekToStep(decileToStep(digit, frameCount), frameCount);
        event.preventDefault();
        return;
      }

      if (event.key === KeyNames.Tab && !hasPrimaryModifier(event)) {
        const sequenceIds = projectStore.sequences.map((sequence) => sequence.id);
        const direction = event.shiftKey ? -1 : 1;
        const next = cycleSequenceId(sequenceIds, projectStore.activeSequenceId, direction);
        if (next !== null) {
          projectStore.setActiveSequence(next);
          event.preventDefault();
        }
        return;
      }

      if (hasPrimaryModifier(event) && event.key.toLowerCase() === KeyNames.D) {
        if (activeSequence) {
          projectStore.duplicateSequence(activeSequence.id);
          event.preventDefault();
        }
        return;
      }

      if (hasPrimaryModifier(event) && event.key === KeyNames.Backspace) {
        if (activeSequence) {
          projectStore.removeSequence(activeSequence.id);
          event.preventDefault();
        }
      }
    };

    window.addEventListener(EventNames.KeyDown, handleKeyDown);
    return () => window.removeEventListener(EventNames.KeyDown, handleKeyDown);
  }, []);
};
