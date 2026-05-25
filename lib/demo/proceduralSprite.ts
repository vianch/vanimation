import {
  DemoColumns,
  DemoFileName,
  DemoFrameSize,
  DemoPalette,
  DemoRows,
  DemoSheetHeight,
  DemoSheetWidth,
} from "@/lib/constants/demo.constants";
import {
  canvasToPngBlob,
  createPixelatedCanvas,
  type Pixelated2DContext,
} from "@/lib/export/canvas";
import type { DemoSpriteResult } from "@/types/demo";

const drawFrame = (
  context: Pixelated2DContext,
  originX: number,
  originY: number,
  step: number,
): void => {
  const bob = Math.sin((step / 16) * Math.PI * 2) * 4;
  const stretch = 1 + Math.cos((step / 16) * Math.PI * 2) * 0.08;
  const centerX = originX + DemoFrameSize / 2;
  const centerY = originY + DemoFrameSize / 2 + bob;
  const radiusX = 18 * stretch;
  const radiusY = 18 / stretch;

  context.fillStyle = DemoPalette.shadow;
  context.beginPath();
  context.ellipse(centerX, originY + DemoFrameSize - 10, 14, 4, 0, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = DemoPalette.body;
  context.beginPath();
  context.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, Math.PI * 2);
  context.fill();

  context.strokeStyle = DemoPalette.outline;
  context.lineWidth = 2;
  context.stroke();

  context.fillStyle = DemoPalette.highlight;
  context.beginPath();
  context.ellipse(centerX - 5, centerY - 6, 4, 5, 0, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = DemoPalette.outline;
  context.beginPath();
  context.arc(centerX - 4, centerY - 4, 1.5, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.arc(centerX + 5, centerY - 4, 1.5, 0, Math.PI * 2);
  context.fill();

  if (step % 4 === 0) {
    context.fillStyle = DemoPalette.spark;
    context.beginPath();
    context.arc(centerX + 16, centerY - 14 + bob * 0.5, 2, 0, Math.PI * 2);
    context.fill();
  }
};

export const createDemoSprite = async (): Promise<DemoSpriteResult> => {
  const { canvas, context } = createPixelatedCanvas(DemoSheetWidth, DemoSheetHeight);
  context.clearRect(0, 0, DemoSheetWidth, DemoSheetHeight);

  Array.from({ length: DemoRows * DemoColumns }).forEach((_unused, index) => {
    const row = Math.floor(index / DemoColumns);
    const column = index % DemoColumns;
    drawFrame(context, column * DemoFrameSize, row * DemoFrameSize, index);
  });

  const blob = await canvasToPngBlob(canvas);

  return {
    url: URL.createObjectURL(blob),
    width: DemoSheetWidth,
    height: DemoSheetHeight,
    fileName: DemoFileName,
  };
};
