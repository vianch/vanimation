import type { GridConfiguration, Project } from "@/types/domain";
import { Direction, EasingKind, LoopMode } from "@/lib/constants/playback.constants";

export const DefaultGrid: GridConfiguration = {
  rows: 4,
  columns: 4,
  offsetX: 0,
  offsetY: 0,
  padding: 0,
};

export const DefaultSequenceTiming = {
  framesPerSecond: 12,
  easing: { kind: EasingKind.Steps },
  loop: LoopMode.Loop,
  direction: Direction.Forward,
} as const;

export const EmptyProject: Project = {
  spriteUrl: "",
  spriteWidth: 0,
  spriteHeight: 0,
  fileName: "",
  grid: DefaultGrid,
  sequences: [],
  activeSequenceId: null,
};
