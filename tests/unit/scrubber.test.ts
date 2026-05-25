import { describe, expect, it } from "vitest";
import { computeTickPositions, decileToStep } from "@/lib/utils/scrubber.utils";

describe("computeTickPositions", () => {
  it("returns an empty array for fewer than two frames", () => {
    expect(computeTickPositions(0)).toEqual([]);
    expect(computeTickPositions(1)).toEqual([]);
  });

  it("returns one position per frame for small counts", () => {
    expect(computeTickPositions(4)).toEqual([0, 1, 2, 3]);
  });

  it("strides ticks for large counts (>32)", () => {
    const ticks = computeTickPositions(100);
    expect(ticks[0]).toBe(0);
    expect(ticks.length).toBeLessThanOrEqual(32);
  });
});

describe("decileToStep", () => {
  it("returns 0 when there is nothing to scrub", () => {
    expect(decileToStep(5, 1)).toBe(0);
  });

  it("places 1 at the start and 9 at the end", () => {
    expect(decileToStep(1, 9)).toBe(0);
    expect(decileToStep(9, 9)).toBe(8);
  });

  it("clamps out-of-range digits", () => {
    expect(decileToStep(0, 9)).toBe(0);
    expect(decileToStep(12, 9)).toBe(8);
  });
});
