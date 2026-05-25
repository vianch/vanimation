import { canvasToPngBlob, createPixelatedCanvas, loadSpriteBitmap } from "@/lib/export/canvas";
import { frameAt } from "@/lib/grid/frameMath";
import { slugifyFileName } from "@/lib/utils/strings.utils";
import type { GridConfiguration, Sequence } from "@/types/domain";

export type SpriteStripInput = {
  readonly grid: GridConfiguration;
  readonly sequence: Sequence;
  readonly spriteHeight: number;
  readonly spriteUrl: string;
  readonly spriteWidth: number;
};

export type SpriteStripResult = {
  readonly blob: Blob;
  readonly fileName: string;
};

export const exportSpriteStrip = async ({
  grid,
  sequence,
  spriteHeight,
  spriteUrl,
  spriteWidth,
}: SpriteStripInput): Promise<SpriteStripResult> => {
  if (sequence.frames.length === 0) {
    throw new Error("Sequence has no frames to export");
  }

  const firstFrame = sequence.frames[0]!;
  const firstRect = frameAt(firstFrame.row, firstFrame.column, grid, spriteWidth, spriteHeight);
  const frameWidth = firstRect.width;
  const frameHeight = firstRect.height;

  const { canvas, context } = createPixelatedCanvas(
    frameWidth * sequence.frames.length,
    frameHeight,
  );

  const bitmap = await loadSpriteBitmap(spriteUrl);
  sequence.frames.forEach((frame, index) => {
    const rect = frameAt(frame.row, frame.column, grid, spriteWidth, spriteHeight);
    context.drawImage(
      bitmap,
      rect.x,
      rect.y,
      rect.width,
      rect.height,
      index * frameWidth,
      0,
      frameWidth,
      frameHeight,
    );
  });
  bitmap.close();

  const blob = await canvasToPngBlob(canvas);
  const fileName = `${slugifyFileName(sequence.name)}-strip.png`;
  return { blob, fileName };
};
