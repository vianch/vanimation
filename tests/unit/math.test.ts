import { describe, expect, it } from "vitest";
import { clamp, wrap } from "@/lib/utils/math.utils";

describe("clamp", () => {
  it("clamps below the minimum", () => {
    expect(clamp(-5, 0, 10)).toBe(0);
  });

  it("clamps above the maximum", () => {
    expect(clamp(99, 0, 10)).toBe(10);
  });

  it("passes through values inside the range", () => {
    expect(clamp(4, 0, 10)).toBe(4);
  });
});

describe("wrap", () => {
  it("wraps positive overflow", () => {
    expect(wrap(7, 5)).toBe(2);
  });

  it("wraps negative input back into [0, length)", () => {
    expect(wrap(-1, 5)).toBe(4);
  });

  it("returns 0 for exact multiples", () => {
    expect(wrap(10, 5)).toBe(0);
  });
});
