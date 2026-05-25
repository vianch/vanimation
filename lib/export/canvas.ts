const PngMimeType = "image/png" as const;

export type Pixelated2DContext = OffscreenCanvasRenderingContext2D | CanvasRenderingContext2D;
export type PixelatedCanvas = OffscreenCanvas | HTMLCanvasElement;

const get2DContext = (canvas: PixelatedCanvas): Pixelated2DContext => {
  if (canvas instanceof OffscreenCanvas) {
    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("Canvas 2D context unavailable");
    }
    context.imageSmoothingEnabled = false;
    return context;
  }
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Canvas 2D context unavailable");
  }
  context.imageSmoothingEnabled = false;
  return context;
};

export const createPixelatedCanvas = (
  width: number,
  height: number,
): { readonly canvas: PixelatedCanvas; readonly context: Pixelated2DContext } => {
  if (typeof OffscreenCanvas !== "undefined") {
    const canvas = new OffscreenCanvas(width, height);
    return { canvas, context: get2DContext(canvas) };
  }
  const canvas = Object.assign(document.createElement("canvas"), { width, height });
  return { canvas, context: get2DContext(canvas) };
};

export const canvasToPngBlob = async (canvas: PixelatedCanvas): Promise<Blob> => {
  if (canvas instanceof OffscreenCanvas) {
    return canvas.convertToBlob({ type: PngMimeType });
  }
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((produced) => {
      if (produced) {
        resolve(produced);
      } else {
        reject(new Error("toBlob returned null"));
      }
    }, PngMimeType);
  });
};

export const loadSpriteBitmap = async (spriteUrl: string): Promise<ImageBitmap> => {
  const response = await fetch(spriteUrl);
  const sourceBlob = await response.blob();
  return createImageBitmap(sourceBlob);
};
