import type { Direction, LoopMode } from "@/lib/constants/playback.constants";
import type { FrameIndex, SequenceId } from "./branded";
import type { EasingMode } from "./playback";

export type FrameCoordinate = {
  readonly row: number;
  readonly column: number;
  readonly index: FrameIndex;
};

export type GridConfiguration = {
  readonly rows: number;
  readonly columns: number;
  readonly offsetX: number;
  readonly offsetY: number;
  readonly padding: number;
};

export type Sequence = {
  readonly id: SequenceId;
  readonly name: string;
  readonly frames: ReadonlyArray<FrameCoordinate>;
  readonly framesPerSecond: number;
  readonly easing: EasingMode;
  readonly loop: LoopMode;
  readonly direction: Direction;
};

export type Project = {
  readonly spriteUrl: string;
  readonly spriteWidth: number;
  readonly spriteHeight: number;
  readonly fileName: string;
  readonly grid: GridConfiguration;
  readonly sequences: ReadonlyArray<Sequence>;
  readonly activeSequenceId: SequenceId | null;
};
