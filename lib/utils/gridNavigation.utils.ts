import { KeyNames } from "@/lib/constants/ui.constants";
import type { GridConfiguration } from "@/types/domain";

export type GridCoordinate = { readonly column: number; readonly row: number };

const clampCoordinate = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

export const moveCoordinate = (
  current: GridCoordinate,
  key: string,
  grid: GridConfiguration,
): GridCoordinate | null => {
  if (key === KeyNames.ArrowLeft) {
    return { row: current.row, column: clampCoordinate(current.column - 1, 0, grid.columns - 1) };
  }
  if (key === KeyNames.ArrowRight) {
    return { row: current.row, column: clampCoordinate(current.column + 1, 0, grid.columns - 1) };
  }
  if (key === KeyNames.ArrowUp) {
    return { row: clampCoordinate(current.row - 1, 0, grid.rows - 1), column: current.column };
  }
  if (key === KeyNames.ArrowDown) {
    return { row: clampCoordinate(current.row + 1, 0, grid.rows - 1), column: current.column };
  }
  return null;
};

export const frameCellId = (row: number, column: number): string => `frame-cell-${row}-${column}`;
