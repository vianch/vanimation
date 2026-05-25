import { describe, expect, it } from "vitest";
import { easingToTimingFunction, isPixelExact } from "@/lib/animation/easing";
import { EasingKind } from "@/lib/constants/playback.constants";

describe("easingToTimingFunction", () => {
  it("emits step-end for stepped easing so frames snap instead of interpolating", () => {
    expect(easingToTimingFunction({ kind: EasingKind.Steps }, 8)).toBe("step-end");
  });

  it("returns CSS keyword for simple kinds", () => {
    expect(easingToTimingFunction({ kind: EasingKind.Linear }, 1)).toBe("linear");
    expect(easingToTimingFunction({ kind: EasingKind.EaseInOut }, 1)).toBe("ease-in-out");
  });

  it("formats cubic-bezier values", () => {
    const timing = easingToTimingFunction(
      { kind: EasingKind.CubicBezier, x1: 0.1, y1: 0.2, x2: 0.3, y2: 0.4 },
      1,
    );
    expect(timing).toBe("cubic-bezier(0.1, 0.2, 0.3, 0.4)");
  });
});

describe("isPixelExact", () => {
  it("is true for steps", () => {
    expect(isPixelExact({ kind: EasingKind.Steps })).toBe(true);
  });

  it("is false for everything else", () => {
    expect(isPixelExact({ kind: EasingKind.Linear })).toBe(false);
  });
});
