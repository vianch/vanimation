import { easingToTimingFunction } from "@/lib/animation/easing";
import {
  AnimationIteration,
  CssDirection,
  Direction,
  LoopMode,
} from "@/lib/constants/playback.constants";
import { coordFromIndex, frameAt } from "@/lib/grid/frameMath";
import { cssAnimationIdentifier } from "@/lib/utils/strings.utils";
import type { GridConfiguration, Sequence } from "@/types/domain";
import type { KeyframeBundle } from "@/types/playback";

const animationDirection = (sequence: Sequence): string => {
  if (sequence.loop === LoopMode.PingPong) {
    return sequence.direction === Direction.Reverse
      ? CssDirection.AlternateReverse
      : CssDirection.Alternate;
  }
  return sequence.direction === Direction.Reverse ? CssDirection.Reverse : CssDirection.Normal;
};

const iterationCount = (sequence: Sequence): string =>
  sequence.loop === LoopMode.Once ? AnimationIteration.Single : AnimationIteration.Infinite;

export const generateKeyframes = (
  sequence: Sequence,
  grid: GridConfiguration,
  sheetWidth: number,
  sheetHeight: number,
): KeyframeBundle => {
  const frameCount = sequence.frames.length;
  const animationName = `sprite-${cssAnimationIdentifier(sequence.name)}`;
  const timingFunction = easingToTimingFunction(sequence.easing, Math.max(1, frameCount));

  if (frameCount === 0) {
    return {
      animationName,
      css: `@keyframes ${animationName} {}`,
      durationSeconds: 0,
      iterationCount: AnimationIteration.Single,
      direction: CssDirection.Normal,
      timingFunction,
      frameWidth: 0,
      frameHeight: 0,
    };
  }

  const firstFrame = sequence.frames[0]!;
  const sampleRect = frameAt(firstFrame.row, firstFrame.column, grid, sheetWidth, sheetHeight);

  const stops = sequence.frames
    .map((frame, stepIndex) => {
      const rect = frameAt(frame.row, frame.column, grid, sheetWidth, sheetHeight);
      const percent = ((stepIndex / frameCount) * 100).toFixed(4);
      return `  ${percent}% { background-position: -${rect.x}px -${rect.y}px; }`;
    })
    .join("\n");

  const lastFrame = sequence.frames[frameCount - 1]!;
  const lastRect = frameAt(lastFrame.row, lastFrame.column, grid, sheetWidth, sheetHeight);
  const finalStop = `  100% { background-position: -${lastRect.x}px -${lastRect.y}px; }`;

  return {
    animationName,
    css: `@keyframes ${animationName} {\n${stops}\n${finalStop}\n}`,
    durationSeconds: frameCount / sequence.framesPerSecond,
    iterationCount: iterationCount(sequence),
    direction: animationDirection(sequence),
    timingFunction,
    frameWidth: sampleRect.width,
    frameHeight: sampleRect.height,
  };
};

export const buildAnimationShorthand = (bundle: KeyframeBundle): string =>
  `${bundle.animationName} ${bundle.durationSeconds}s ${bundle.timingFunction} ${bundle.iterationCount} ${bundle.direction}`;

export { coordFromIndex };
