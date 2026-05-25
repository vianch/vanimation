"use client";

import GIF from "gif.js";
import { loadSpriteBitmap } from "@/lib/export/canvas";
import { frameAt } from "@/lib/grid/frameMath";
import { slugifyFileName } from "@/lib/utils/strings.utils";
import type { GridConfiguration, Sequence } from "@/types/domain";

const GifWorkerScript = "/gif.worker.js" as const;
const GifWorkerCount = 2;
const GifQuality = 10;
const InfiniteRepeat = 0;

export type GifExportInput = {
  readonly grid: GridConfiguration;
  readonly onProgress?: (fraction: number) => void;
  readonly sequence: Sequence;
  readonly spriteHeight: number;
  readonly spriteUrl: string;
  readonly spriteWidth: number;
};

export type GifExportResult = {
  readonly blob: Blob;
  readonly fileName: string;
};

const buildFrameCanvas = async (
  bitmap: ImageBitmap,
  rect: { readonly x: number; readonly y: number; readonly width: number; readonly height: number },
): Promise<HTMLCanvasElement> => {
  // gif.js draws from HTMLCanvasElement directly, so we always use a real canvas here.
  const canvas = Object.assign(document.createElement("canvas"), {
    width: rect.width,
    height: rect.height,
  });
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Canvas 2D context unavailable");
  }
  context.imageSmoothingEnabled = false;
  context.clearRect(0, 0, rect.width, rect.height);
  context.drawImage(bitmap, rect.x, rect.y, rect.width, rect.height, 0, 0, rect.width, rect.height);
  return canvas;
};

export const exportGif = async ({
  grid,
  onProgress,
  sequence,
  spriteHeight,
  spriteUrl,
  spriteWidth,
}: GifExportInput): Promise<GifExportResult> => {
  if (sequence.frames.length === 0) {
    throw new Error("Sequence has no frames to export");
  }

  const firstFrame = sequence.frames[0]!;
  const firstRect = frameAt(firstFrame.row, firstFrame.column, grid, spriteWidth, spriteHeight);

  const encoder = new GIF({
    workers: GifWorkerCount,
    workerScript: GifWorkerScript,
    width: firstRect.width,
    height: firstRect.height,
    quality: GifQuality,
    transparent: 0,
    repeat: InfiniteRepeat,
  });

  const bitmap = await loadSpriteBitmap(spriteUrl);
  const delayMs = Math.round(1000 / sequence.framesPerSecond);

  await Promise.all(
    sequence.frames.map(async (frame) => {
      const rect = frameAt(frame.row, frame.column, grid, spriteWidth, spriteHeight);
      const canvas = await buildFrameCanvas(bitmap, rect);
      encoder.addFrame(canvas, { delay: delayMs, copy: true });
    }),
  );
  bitmap.close();

  const blob = await new Promise<Blob>((resolve, reject) => {
    encoder.on("finished", resolve);
    encoder.on("abort", () => reject(new Error("GIF export aborted")));
    if (onProgress) {
      encoder.on("progress", onProgress);
    }
    encoder.render();
  });

  return {
    blob,
    fileName: `${slugifyFileName(sequence.name)}.gif`,
  };
};
