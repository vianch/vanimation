import type { ScaleFactor } from "@/types/ui";

export const enum BackgroundMode {
  Checker = "checker",
  Solid = "solid",
  Transparent = "transparent",
}

export const enum MobileTab {
  Preview = "preview",
  Settings = "settings",
  Sheet = "sheet",
}

export const enum PropertiesSection {
  Background = "background",
  Export = "export",
  Grid = "grid",
  Timing = "timing",
}

export const enum SheetTab {
  Preview = "preview",
  Sheet = "sheet",
}

export const enum ThemeMode {
  Dark = "dark",
  Light = "light",
}

export const enum KeyNames {
  ArrowDown = "ArrowDown",
  ArrowLeft = "ArrowLeft",
  ArrowRight = "ArrowRight",
  ArrowUp = "ArrowUp",
  Backspace = "Backspace",
  Comma = ",",
  D = "d",
  Delete = "Delete",
  Enter = "Enter",
  Escape = "Escape",
  Period = ".",
  Space = " ",
  Tab = "Tab",
}

export const DefaultBackgroundColor = "#1e1e3f" as const;
export const DefaultScale: ScaleFactor = 4;

export const ScaleOptions: ReadonlyArray<ScaleFactor> = [1, 2, 4, 6, 8];

export const FpsClamp = {
  Max: 60,
  Min: 1,
} as const;

export const GridLimits = {
  MaxColumns: 64,
  MaxOffset: 256,
  MaxPadding: 256,
  MaxRows: 64,
  MinColumns: 1,
  MinOffset: -64,
  MinPadding: 0,
  MinRows: 1,
} as const;
