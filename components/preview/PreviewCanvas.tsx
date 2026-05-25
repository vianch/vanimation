"use client";

import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { buildAnimationShorthand, generateKeyframes } from "@/lib/animation/keyframes";
import { I18nNamespaces } from "@/lib/constants/i18n.constants";
import { Direction, LoopMode } from "@/lib/constants/playback.constants";
import { DefaultSequenceTiming } from "@/lib/constants/project.constants";
import { frameAt } from "@/lib/grid/frameMath";
import { usePlaybackEngine } from "@/lib/hooks/usePlaybackEngine";
import { usePlaybackStore } from "@/stores/usePlaybackStore";
import { useProjectStore } from "@/stores/useProjectStore";
import { useUiStore } from "@/stores/useUiStore";

export const PreviewCanvas = (): ReactElement => {
  const { t } = useTranslation(I18nNamespaces.Workspace);
  const project = useProjectStore((store) => store);
  const scale = useUiStore((store) => store.scale);
  const playing = usePlaybackStore((store) => store.playing);
  const currentStep = usePlaybackStore((store) => store.step);

  const activeSequence = project.sequences.find(
    (sequence) => sequence.id === project.activeSequenceId,
  );

  usePlaybackEngine({
    direction: activeSequence?.direction ?? Direction.Forward,
    frameCount: activeSequence?.frames.length ?? 0,
    framesPerSecond: activeSequence?.framesPerSecond ?? DefaultSequenceTiming.framesPerSecond,
    loop: activeSequence?.loop ?? LoopMode.Loop,
  });

  if (!activeSequence) {
    return (
      <div className="flex-1 flex items-center justify-center bg-checker">
        <p className="text-sm opacity-70">{t("preview.needsSequence")}</p>
      </div>
    );
  }

  if (activeSequence.frames.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center bg-checker">
        <p className="text-sm opacity-70">{t("preview.empty")}</p>
      </div>
    );
  }

  const bundle = generateKeyframes(
    activeSequence,
    project.grid,
    project.spriteWidth,
    project.spriteHeight,
  );

  const animation = buildAnimationShorthand(bundle);
  const safeStep = Math.min(currentStep, activeSequence.frames.length - 1);
  const currentFrame = activeSequence.frames[safeStep] ?? activeSequence.frames[0]!;
  const staticRect = frameAt(
    currentFrame.row,
    currentFrame.column,
    project.grid,
    project.spriteWidth,
    project.spriteHeight,
  );

  return (
    <div className="flex-1 flex items-center justify-center bg-checker overflow-hidden">
      <style>{bundle.css}</style>
      <div
        style={{
          width: bundle.frameWidth * scale,
          height: bundle.frameHeight * scale,
        }}
      >
        <div
          aria-label="animation preview"
          role="img"
          className="pixelated"
          style={{
            width: bundle.frameWidth,
            height: bundle.frameHeight,
            backgroundImage: `url(${project.spriteUrl})`,
            backgroundRepeat: "no-repeat",
            imageRendering: "pixelated",
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            ...(playing
              ? { animation }
              : { backgroundPosition: `-${staticRect.x}px -${staticRect.y}px` }),
          }}
        />
      </div>
    </div>
  );
};
