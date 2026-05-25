import { SheetScaleClamp } from "@/lib/constants/sheet.constants";
import { clamp } from "@/lib/utils/math.utils";

export const computeFitScale = (containerWidth: number, sheetWidth: number): number => {
  if (containerWidth === 0 || sheetWidth === 0) {
    return 1;
  }
  const raw = containerWidth / sheetWidth;
  return clamp(raw, SheetScaleClamp.Min, SheetScaleClamp.Max);
};
