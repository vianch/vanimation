import { frameIndex } from "@/lib/utils/id.utils";
import type { FrameCoordinate, GridConfiguration } from "@/types/domain";
import type { FramePixelRect, FrameSize } from "@/types/grid";

const usableExtent = (extent: number, padding: number, count: number, gap: number): number => {
  const inner = extent - padding * 2;
  const totalGap = gap * (count - 1);
  return (inner - totalGap) / count;
};

export const frameSize = (
  config: GridConfiguration,
  sheetWidth: number,
  sheetHeight: number,
): FrameSize => ({
  width: usableExtent(sheetWidth, config.padding, config.columns, config.offsetX),
  height: usableExtent(sheetHeight, config.padding, config.rows, config.offsetY),
});

export const frameAt = (
  row: number,
  column: number,
  config: GridConfiguration,
  sheetWidth: number,
  sheetHeight: number,
): FramePixelRect => {
  const size = frameSize(config, sheetWidth, sheetHeight);
  return {
    x: config.padding + column * (size.width + config.offsetX),
    y: config.padding + row * (size.height + config.offsetY),
    width: size.width,
    height: size.height,
  };
};

export const indexFromCoord = (row: number, column: number, columns: number): number =>
  row * columns + column;

export const coordFromIndex = (
  flatIndex: number,
  columns: number,
): { readonly row: number; readonly column: number } => ({
  row: Math.floor(flatIndex / columns),
  column: flatIndex % columns,
});

export const buildFrameCoordinate = (
  row: number,
  column: number,
  columns: number,
): FrameCoordinate => ({
  row,
  column,
  index: frameIndex(indexFromCoord(row, column, columns)),
});

export const allFrameCoordinates = (config: GridConfiguration): ReadonlyArray<FrameCoordinate> =>
  Array.from({ length: config.rows }).flatMap((_unusedRow, row) =>
    Array.from({ length: config.columns }, (_unusedColumn, column) =>
      buildFrameCoordinate(row, column, config.columns),
    ),
  );
