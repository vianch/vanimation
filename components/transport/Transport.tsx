"use client";

import type { ReactElement } from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { TransportControlButton } from "@/components/transport/TransportControlButton";
import { ConfirmModal } from "@/components/ui/Modal/ConfirmModal";
import { I18nNamespaces } from "@/lib/constants/i18n.constants";
import { usePlaybackStore } from "@/stores/usePlaybackStore";
import { useProjectStore } from "@/stores/useProjectStore";
import type { TransportProps } from "@/types/components";

export const Transport = ({ sequence }: TransportProps): ReactElement => {
  const { t } = useTranslation(I18nNamespaces.Transport);
  const { t: tCommon } = useTranslation(I18nNamespaces.Common);
  const playing = usePlaybackStore((store) => store.playing);
  const step = usePlaybackStore((store) => store.step);
  const togglePlay = usePlaybackStore((store) => store.togglePlay);
  const stepBack = usePlaybackStore((store) => store.stepBack);
  const stepForward = usePlaybackStore((store) => store.stepForward);
  const goToStart = usePlaybackStore((store) => store.goToStart);
  const goToEnd = usePlaybackStore((store) => store.goToEnd);
  const clearFrames = useProjectStore((store) => store.clearFrames);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const frameCount = sequence.frames.length;
  const hasFrames = frameCount > 0;

  const handleConfirmClear = (): void => {
    clearFrames(sequence.id);
    setConfirmOpen(false);
  };

  return (
    <div
      className="flex items-center gap-2 px-3 py-2 border-t"
      style={{
        borderColor: "var(--color-rule)",
        background: "var(--color-panel)",
      }}
    >
      <TransportControlButton
        ariaLabel={t("controls.goToStart")}
        disabled={!hasFrames}
        icon="skip-start"
        onClick={() => goToStart(frameCount)}
      />
      <TransportControlButton
        ariaLabel={t("controls.stepBack")}
        disabled={!hasFrames}
        icon="step-back"
        onClick={() => stepBack(frameCount)}
      />
      <TransportControlButton
        ariaLabel={playing ? t("controls.pause") : t("controls.play")}
        disabled={!hasFrames}
        icon={playing ? "pause" : "play"}
        onClick={togglePlay}
        pressed={playing}
      />
      <TransportControlButton
        ariaLabel={t("controls.stepForward")}
        disabled={!hasFrames}
        icon="step-forward"
        onClick={() => stepForward(frameCount)}
      />
      <TransportControlButton
        ariaLabel={t("controls.goToEnd")}
        disabled={!hasFrames}
        icon="skip-end"
        onClick={() => goToEnd(frameCount)}
      />
      <TransportControlButton
        ariaLabel={t("timeline.clearAll")}
        disabled={!hasFrames}
        icon="trash"
        onClick={() => setConfirmOpen(true)}
      />

      <div className="flex-1" />

      <span className="text-xs opacity-70">
        {hasFrames ? t("stepLabel", { step: step + 1, total: frameCount }) : null}
      </span>
      <span className="font-display text-xs uppercase tracking-widest">
        {t("fpsLabel", { fps: sequence.framesPerSecond })}
      </span>

      <ConfirmModal
        open={confirmOpen}
        title={t("timeline.clearAll")}
        message={t("timeline.clearAllConfirm")}
        acceptLabel={tCommon("modal.accept")}
        closeLabel={tCommon("modal.close")}
        onAccept={handleConfirmClear}
        onClose={() => setConfirmOpen(false)}
      />
    </div>
  );
};
