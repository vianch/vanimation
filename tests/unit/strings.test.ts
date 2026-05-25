import { describe, expect, it } from "vitest";
import { cssAnimationIdentifier, slugifyFileName } from "@/lib/utils/strings.utils";

describe("slugifyFileName", () => {
  it("lowercases and replaces non-alphanumeric runs with dashes", () => {
    expect(slugifyFileName("Walk Cycle 01!")).toBe("walk-cycle-01");
  });

  it("preserves underscores", () => {
    expect(slugifyFileName("walk_cycle")).toBe("walk_cycle");
  });

  it("falls back to 'sequence' for empty input", () => {
    expect(slugifyFileName("!!!")).toBe("sequence");
  });
});

describe("cssAnimationIdentifier", () => {
  it("strips underscores (CSS identifiers cannot start with them safely)", () => {
    expect(cssAnimationIdentifier("Walk_Cycle")).toBe("walk-cycle");
  });

  it("falls back to 'sequence' for empty input", () => {
    expect(cssAnimationIdentifier("")).toBe("sequence");
  });
});
