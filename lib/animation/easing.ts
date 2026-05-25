import { EasingKind } from "@/lib/constants/playback.constants";
import type { EasingMode } from "@/types/playback";

const StepEndTimingFunction = "step-end" as const;

export const easingToTimingFunction = (easing: EasingMode, _stepCount: number): string => {
  if (easing.kind === EasingKind.Steps) {
    return StepEndTimingFunction;
  }
  if (easing.kind === EasingKind.CubicBezier) {
    return `cubic-bezier(${easing.x1}, ${easing.y1}, ${easing.x2}, ${easing.y2})`;
  }
  return easing.kind;
};

export const isPixelExact = (easing: EasingMode): boolean => easing.kind === EasingKind.Steps;
