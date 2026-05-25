"use client";

import type { ReactElement } from "react";
import { useRef } from "react";
import { GridOverlay } from "@/components/sheet/GridOverlay";
import { useElementSize } from "@/lib/hooks/useElementSize";
import { computeFitScale } from "@/lib/utils/scale.utils";
import type { SheetCanvasProps } from "@/types/components";

export const SheetCanvas = ({
  grid,
  onSelectFrame,
  spriteHeight,
  spriteUrl,
  spriteWidth,
  stepByIndex,
}: SheetCanvasProps): ReactElement => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { width } = useElementSize(containerRef);
  const scale = computeFitScale(width, spriteWidth);
  const displayWidth = spriteWidth * scale;
  const displayHeight = spriteHeight * scale;

  return (
    <div ref={containerRef} className="flex-1 overflow-auto bg-checker p-4">
      <div className="relative mx-auto" style={{ width: displayWidth, height: displayHeight }}>
        {spriteUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={spriteUrl}
            alt=""
            width={displayWidth}
            height={displayHeight}
            draggable={false}
            className="pixelated block select-none"
            style={{ width: displayWidth, height: displayHeight }}
          />
        ) : null}
        <GridOverlay
          grid={grid}
          onSelectFrame={onSelectFrame}
          scale={scale}
          sheetHeight={spriteHeight}
          sheetWidth={spriteWidth}
          stepByIndex={stepByIndex}
        />
      </div>
    </div>
  );
};
