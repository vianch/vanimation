"use client";

import type { ChangeEvent, ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { I18nNamespaces } from "@/lib/constants/i18n.constants";
import { computeTickPositions } from "@/lib/utils/scrubber.utils";
import { usePlaybackStore } from "@/stores/usePlaybackStore";
import type { ScrubberProps } from "@/types/components";

export const Scrubber = ({ frameCount }: ScrubberProps): ReactElement => {
  const { t } = useTranslation(I18nNamespaces.Transport);
  const step = usePlaybackStore((store) => store.step);
  const seekToStep = usePlaybackStore((store) => store.seekToStep);

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    seekToStep(Number(event.target.value), frameCount);
  };

  const ticks = computeTickPositions(frameCount);
  const maxStep = Math.max(0, frameCount - 1);
  const disabled = frameCount <= 1;

  return (
    <div
      className="flex flex-col gap-1 px-3 py-2 border-t"
      style={{ borderColor: "var(--color-rule)" }}
    >
      <input
        type="range"
        min={0}
        max={maxStep}
        step={1}
        value={step}
        disabled={disabled}
        onChange={handleChange}
        aria-label={t("scrubber.ariaLabel")}
        className="w-full accent-[color:var(--color-accent)]"
      />
      <div className="relative h-2">
        {ticks.map((tickIndex) => {
          const position = maxStep === 0 ? 0 : (tickIndex / maxStep) * 100;
          return (
            <span
              key={tickIndex}
              aria-hidden="true"
              className="absolute top-0 h-2 w-px"
              style={{ left: `${position}%`, background: "var(--color-rule-2)" }}
            />
          );
        })}
      </div>
    </div>
  );
};
