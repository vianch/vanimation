import { describe, expect, it } from "vitest";
import {
  allFrameCoordinates,
  coordFromIndex,
  frameAt,
  frameSize,
  indexFromCoord,
} from "@/lib/grid/frameMath";
import type { GridConfiguration } from "@/types/domain";

const simpleGrid: GridConfiguration = {
  rows: 4,
  columns: 4,
  offsetX: 0,
  offsetY: 0,
  padding: 0,
};

const paddedGrid: GridConfiguration = {
  rows: 2,
  columns: 2,
  offsetX: 2,
  offsetY: 2,
  padding: 4,
};

describe("frameSize", () => {
  it("divides the sheet evenly when there is no offset or padding", () => {
    expect(frameSize(simpleGrid, 256, 256)).toEqual({ width: 64, height: 64 });
  });

  it("accounts for padding and per-frame offset", () => {
    // (32 - 4*2 - 2*1) / 2 == 11
    expect(frameSize(paddedGrid, 32, 32)).toEqual({ width: 11, height: 11 });
  });
});

describe("frameAt", () => {
  it("returns the pixel rect for the given cell", () => {
    expect(frameAt(2, 3, simpleGrid, 256, 256)).toEqual({
      x: 192,
      y: 128,
      width: 64,
      height: 64,
    });
  });

  it("respects padding and offset for non-origin cells", () => {
    const rect = frameAt(1, 1, paddedGrid, 32, 32);
    expect(rect.x).toBe(4 + (11 + 2));
    expect(rect.y).toBe(4 + (11 + 2));
  });
});

describe("indexFromCoord / coordFromIndex", () => {
  it("round-trips coordinates", () => {
    const flat = indexFromCoord(2, 3, 4);
    expect(coordFromIndex(flat, 4)).toEqual({ row: 2, column: 3 });
  });
});

describe("allFrameCoordinates", () => {
  it("emits rows*columns entries in row-major order", () => {
    const entries = allFrameCoordinates(simpleGrid);
    expect(entries).toHaveLength(simpleGrid.rows * simpleGrid.columns);
    expect(entries[0]).toMatchObject({ row: 0, column: 0 });
    expect(entries[entries.length - 1]).toMatchObject({ row: 3, column: 3 });
  });
});
