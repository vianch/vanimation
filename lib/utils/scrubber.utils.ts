import { MaxScrubberTicks } from "@/lib/constants/transport.constants";

export const computeTickPositions = (frameCount: number): ReadonlyArray<number> => {
  if (frameCount <= 1) {
    return [];
  }
  const stride = Math.max(1, Math.ceil(frameCount / MaxScrubberTicks));
  return Array.from({ length: frameCount }, (_unused, index) => index).filter(
    (index) => index % stride === 0,
  );
};

export const decileToStep = (digit: number, frameCount: number): number => {
  if (frameCount <= 1) {
    return 0;
  }
  const clampedDigit = Math.min(Math.max(digit, 1), 9);
  return Math.round(((clampedDigit - 1) / 8) * (frameCount - 1));
};
