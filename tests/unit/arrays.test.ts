import { describe, expect, it } from "vitest";
import { reorder } from "@/lib/utils/arrays.utils";

describe("reorder", () => {
  it("moves an item forward", () => {
    expect(reorder([1, 2, 3, 4], 0, 2)).toEqual([2, 3, 1, 4]);
  });

  it("moves an item backward", () => {
    expect(reorder(["a", "b", "c", "d"], 3, 1)).toEqual(["a", "d", "b", "c"]);
  });

  it("returns the original array when fromIndex is out of bounds", () => {
    const input: ReadonlyArray<number> = [1, 2, 3];
    expect(reorder(input, 9, 0)).toBe(input);
  });

  it("does not mutate the input", () => {
    const input: ReadonlyArray<number> = [1, 2, 3];
    reorder(input, 0, 2);
    expect(input).toEqual([1, 2, 3]);
  });
});
