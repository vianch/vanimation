"use client";

import type { KeyboardEvent, ReactElement } from "react";
import { StepBadgePrefix } from "@/lib/constants/sheet.constants";
import { frameAt } from "@/lib/grid/frameMath";
import { focusElementById } from "@/lib/utils/dom.utils";
import { frameCellId, moveCoordinate } from "@/lib/utils/gridNavigation.utils";
import type { FrameCellProps } from "@/types/components";

export const FrameCell = ({
  coordinate,
  grid,
  onSelect,
  scale,
  sheetHeight,
  sheetWidth,
  step,
}: FrameCellProps): ReactElement => {
  const rect = frameAt(coordinate.row, coordinate.column, grid, sheetWidth, sheetHeight);
  const isActive = step !== null;

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>): void => {
    const next = moveCoordinate(coordinate, event.key, grid);
    if (!next) {
      return;
    }
    event.preventDefault();
    focusElementById(frameCellId(next.row, next.column));
  };

  return (
    <button
      type="button"
      id={frameCellId(coordinate.row, coordinate.column)}
      onClick={() => onSelect(coordinate)}
      onKeyDown={handleKeyDown}
      aria-label={`frame ${coordinate.index}`}
      data-frame-index={coordinate.index}
      className="absolute flex items-end justify-end p-0.5 border transition-colors"
      style={{
        left: rect.x * scale,
        top: rect.y * scale,
        width: rect.width * scale,
        height: rect.height * scale,
        background: isActive ? "rgba(0,161,224,0.18)" : "transparent",
        borderColor: isActive ? "var(--color-accent)" : "rgba(255,255,255,0.08)",
      }}
    >
      {isActive ? (
        <span
          className="font-display text-[10px] leading-none px-1 py-0.5 rounded"
          style={{
            background: "var(--color-accent)",
            color: "var(--color-accent-ink)",
          }}
        >
          {StepBadgePrefix}
          {step}
        </span>
      ) : null}
    </button>
  );
};
