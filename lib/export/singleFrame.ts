import { canvasToPngBlob, createPixelatedCanvas, loadSpriteBitmap } from "@/lib/export/canvas";
import { frameAt } from "@/lib/grid/frameMath";
import { slugifyFileName } from "@/lib/utils/strings.utils";
import type { GridConfiguration, Sequence } from "@/types/domain";
import type { ScaleFactor } from "@/types/ui";

export type SingleFrameInput = {
  readonly grid: GridConfiguration;
  readonly scale: ScaleFactor;
  readonly sequence: Sequence;
  readonly spriteHeight: number;
  readonly spriteUrl: string;
  readonly spriteWidth: number;
  readonly step: number;
};

export type SingleFrameResult = {
  readonly blob: Blob;
  readonly fileName: string;
};

export const exportSingleFrame = async ({
  grid,
  scale,
  sequence,
  spriteHeight,
  spriteUrl,
  spriteWidth,
  step,
}: SingleFrameInput): Promise<SingleFrameResult> => {
  if (sequence.frames.length === 0) {
    throw new Error("Sequence has no frames to export");
  }

  const clampedStep = Math.min(Math.max(0, step), sequence.frames.length - 1);
  const frame = sequence.frames[clampedStep]!;
  const rect = frameAt(frame.row, frame.column, grid, spriteWidth, spriteHeight);

  const outputWidth = rect.width * scale;
  const outputHeight = rect.height * scale;
  const { canvas, context } = createPixelatedCanvas(outputWidth, outputHeight);

  const bitmap = await loadSpriteBitmap(spriteUrl);
  context.drawImage(
    bitmap,
    rect.x,
    rect.y,
    rect.width,
    rect.height,
    0,
    0,
    outputWidth,
    outputHeight,
  );
  bitmap.close();

  const blob = await canvasToPngBlob(canvas);
  const fileName = `${slugifyFileName(sequence.name)}-frame-${clampedStep + 1}.png`;
  return { blob, fileName };
};
