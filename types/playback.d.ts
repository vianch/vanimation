import { Direction, EasingKind, LoopMode } from "@/lib/constants/playback.constants";

export { Direction, EasingKind, LoopMode };

type CubicBezierEasing = {
  readonly kind: EasingKind.CubicBezier;
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
};

type SimpleEasing = {
  readonly kind: Exclude<EasingKind, EasingKind.CubicBezier>;
};

export type EasingMode = CubicBezierEasing | SimpleEasing;

export type KeyframeBundle = {
  readonly animationName: string;
  readonly css: string;
  readonly durationSeconds: number;
  readonly iterationCount: string;
  readonly direction: string;
  readonly timingFunction: string;
  readonly frameWidth: number;
  readonly frameHeight: number;
};

export type PlaybackState = {
  readonly step: number;
  readonly cursor: number;
  readonly playing: boolean;
  readonly finished: boolean;
};

export type AdvanceInput = {
  readonly state: PlaybackState;
  readonly elapsedMs: number;
  readonly framesPerSecond: number;
  readonly frameCount: number;
  readonly loop: LoopMode;
  readonly direction: Direction;
};
