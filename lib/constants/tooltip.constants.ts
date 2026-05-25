import type { CSSProperties } from "react";

export const enum Direction {
  Bottom = "bottom",
  Left = "left",
  Right = "right",
  Top = "top",
}

export const TooltipOffsetPx = 8 as const;

export const TooltipTransform: Readonly<Record<Direction, string>> = {
  [Direction.Bottom]: `translate(-50%, ${TooltipOffsetPx}px)`,
  [Direction.Left]: `translate(calc(-100% - ${TooltipOffsetPx}px), -50%)`,
  [Direction.Right]: `translate(${TooltipOffsetPx}px, -50%)`,
  [Direction.Top]: `translate(-50%, calc(-100% - ${TooltipOffsetPx}px))`,
};

export const TooltipArrowClass: Readonly<Record<Direction, string>> = {
  [Direction.Bottom]: "absolute bottom-full left-1/2 -translate-x-1/2",
  [Direction.Left]: "absolute left-full top-1/2 -translate-y-1/2",
  [Direction.Right]: "absolute right-full top-1/2 -translate-y-1/2",
  [Direction.Top]: "absolute top-full left-1/2 -translate-x-1/2",
};

const TooltipArrowSize = 5 as const;
const TooltipArrowColor = "var(--color-header-bg)" as const;
const TransparentBorder = `${TooltipArrowSize}px solid transparent` as const;
const ArrowBorder = `${TooltipArrowSize}px solid ${TooltipArrowColor}` as const;

export const TooltipArrowStyle: Readonly<Record<Direction, CSSProperties>> = {
  [Direction.Bottom]: {
    borderBottom: ArrowBorder,
    borderLeft: TransparentBorder,
    borderRight: TransparentBorder,
  },
  [Direction.Left]: {
    borderBottom: TransparentBorder,
    borderLeft: ArrowBorder,
    borderTop: TransparentBorder,
  },
  [Direction.Right]: {
    borderBottom: TransparentBorder,
    borderRight: ArrowBorder,
    borderTop: TransparentBorder,
  },
  [Direction.Top]: {
    borderLeft: TransparentBorder,
    borderRight: TransparentBorder,
    borderTop: ArrowBorder,
  },
};
