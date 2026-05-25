import { Direction } from "@/lib/constants/tooltip.constants";

export type AnchorPoint = {
  readonly x: number;
  readonly y: number;
};

export const computeAnchorPoint = (rect: DOMRect, direction: Direction): AnchorPoint => {
  if (direction === Direction.Top) {
    return { x: rect.left + rect.width / 2, y: rect.top };
  }
  if (direction === Direction.Bottom) {
    return { x: rect.left + rect.width / 2, y: rect.bottom };
  }
  if (direction === Direction.Left) {
    return { x: rect.left, y: rect.top + rect.height / 2 };
  }
  return { x: rect.right, y: rect.top + rect.height / 2 };
};
