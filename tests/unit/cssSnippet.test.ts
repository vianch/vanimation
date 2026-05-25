import { describe, expect, it } from "vitest";
import { buildCssSnippet } from "@/lib/export/cssSnippet";
import { Direction, EasingKind, LoopMode } from "@/lib/constants/playback.constants";
import { frameIndex, sequenceId } from "@/lib/utils/id.utils";
import type { GridConfiguration, Sequence } from "@/types/domain";

const grid: GridConfiguration = {
  rows: 2,
  columns: 2,
  offsetX: 0,
  offsetY: 0,
  padding: 0,
};

const sequence: Sequence = {
  id: sequenceId("seq-snip"),
  name: "Idle",
  frames: [
    { row: 0, column: 0, index: frameIndex(0) },
    { row: 0, column: 1, index: frameIndex(1) },
  ],
  framesPerSecond: 4,
  easing: { kind: EasingKind.Steps },
  loop: LoopMode.Loop,
  direction: Direction.Forward,
};

describe("buildCssSnippet", () => {
  it("includes the @keyframes block and a .sprite-{name} usage block", () => {
    const snippet = buildCssSnippet({
      grid,
      sequence,
      spriteHeight: 64,
      spriteWidth: 64,
    });
    expect(snippet).toContain("@keyframes sprite-idle");
    expect(snippet).toContain(".sprite-idle {");
    expect(snippet).toContain('background: url("sprite.png") no-repeat');
    expect(snippet).toContain("image-rendering: pixelated");
  });
});
