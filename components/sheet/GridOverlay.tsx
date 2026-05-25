"use client";

import type { ReactElement } from "react";
import { FrameCell } from "@/components/sheet/FrameCell";
import { allFrameCoordinates } from "@/lib/grid/frameMath";
import type { GridOverlayProps } from "@/types/components";

export const GridOverlay = ({
  grid,
  onSelectFrame,
  scale,
  sheetHeight,
  sheetWidth,
  stepByIndex,
}: GridOverlayProps): ReactElement => {
  const coordinates = allFrameCoordinates(grid);
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ width: sheetWidth * scale, height: sheetHeight * scale }}
    >
      <div className="absolute inset-0 pointer-events-auto">
        {coordinates.map((coordinate) => (
          <FrameCell
            key={coordinate.index}
            coordinate={coordinate}
            grid={grid}
            onSelect={onSelectFrame}
            scale={scale}
            sheetHeight={sheetHeight}
            sheetWidth={sheetWidth}
            step={stepByIndex.get(coordinate.index) ?? null}
          />
        ))}
      </div>
    </div>
  );
};
