export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

export const wrap = (value: number, length: number): number => ((value % length) + length) % length;
