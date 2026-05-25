import type { GridConfiguration } from "@/types/domain";

export const DemoFrameSize = 64;
export const DemoColumns = 4;
export const DemoRows = 4;
export const DemoSheetWidth = DemoFrameSize * DemoColumns;
export const DemoSheetHeight = DemoFrameSize * DemoRows;
export const DemoFileName = "demo-bounce.png" as const;
export const DemoMimeType = "image/png" as const;

export const DemoPalette = {
  body: "#fad000",
  highlight: "#ffe04d",
  outline: "#032d60",
  shadow: "#15152e",
  spark: "#ff628c",
} as const;

export const DemoGridDefaults: GridConfiguration = {
  rows: DemoRows,
  columns: DemoColumns,
  offsetX: 0,
  offsetY: 0,
  padding: 0,
};
