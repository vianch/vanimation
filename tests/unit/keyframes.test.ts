import { describe, expect, it } from "vitest";
import { buildAnimationShorthand, generateKeyframes } from "@/lib/animation/keyframes";
import { Direction, EasingKind, LoopMode } from "@/lib/constants/playback.constants";
import { frameIndex } from "@/lib/utils/id.utils";
import { sequenceId } from "@/lib/utils/id.utils";
import type { GridConfiguration, Sequence } from "@/types/domain";

const grid: GridConfiguration = {
  rows: 4,
  columns: 4,
  offsetX: 0,
  offsetY: 0,
  padding: 0,
};

const buildSequence = (overrides: Partial<Sequence> = {}): Sequence => ({
  id: sequenceId("seq-test"),
  name: "Walk",
  frames: [
    { row: 0, column: 0, index: frameIndex(0) },
    { row: 0, column: 1, index: frameIndex(1) },
    { row: 0, column: 2, index: frameIndex(2) },
    { row: 0, column: 3, index: frameIndex(3) },
  ],
  framesPerSecond: 8,
  easing: { kind: EasingKind.Steps },
  loop: LoopMode.Loop,
  direction: Direction.Forward,
  ...overrides,
});

describe("generateKeyframes", () => {
  it("emits an @keyframes block referencing the sequence name", () => {
    const bundle = generateKeyframes(buildSequence(), grid, 256, 256);
    expect(bundle.animationName).toBe("sprite-walk");
    expect(bundle.css).toContain("@keyframes sprite-walk");
  });

  it("uses step-end for stepped easing", () => {
    const bundle = generateKeyframes(buildSequence(), grid, 256, 256);
    expect(bundle.timingFunction).toBe("step-end");
  });

  it("emits 'reverse' direction for reverse loops", () => {
    const bundle = generateKeyframes(
      buildSequence({ direction: Direction.Reverse }),
      grid,
      256,
      256,
    );
    expect(bundle.direction).toBe("reverse");
  });

  it("emits 'alternate' for ping-pong", () => {
    const bundle = generateKeyframes(buildSequence({ loop: LoopMode.PingPong }), grid, 256, 256);
    expect(bundle.direction).toBe("alternate");
  });

  it("sets iteration count to 1 for once, infinite otherwise", () => {
    expect(
      generateKeyframes(buildSequence({ loop: LoopMode.Once }), grid, 256, 256).iterationCount,
    ).toBe("1");
    expect(
      generateKeyframes(buildSequence({ loop: LoopMode.Loop }), grid, 256, 256).iterationCount,
    ).toBe("infinite");
  });

  it("returns an empty body for empty sequences", () => {
    const bundle = generateKeyframes(buildSequence({ frames: [] }), grid, 256, 256);
    expect(bundle.css).toContain("@keyframes sprite-walk {}");
    expect(bundle.durationSeconds).toBe(0);
  });
});

describe("buildAnimationShorthand", () => {
  it("composes name, duration, timing, iteration, and direction", () => {
    const bundle = generateKeyframes(buildSequence(), grid, 256, 256);
    expect(buildAnimationShorthand(bundle)).toBe(
      `${bundle.animationName} ${bundle.durationSeconds}s ${bundle.timingFunction} ${bundle.iterationCount} ${bundle.direction}`,
    );
  });
});
