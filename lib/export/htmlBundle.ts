import { strToU8, zipSync } from "fflate";
import { buildAnimationShorthand, generateKeyframes } from "@/lib/animation/keyframes";
import { canvasToPngBlob, createPixelatedCanvas, loadSpriteBitmap } from "@/lib/export/canvas";
import { BackgroundMode } from "@/lib/constants/ui.constants";
import { cssAnimationIdentifier, slugifyFileName } from "@/lib/utils/strings.utils";
import type { Project, Sequence } from "@/types/domain";

const SpriteAsset = "sprite.png" as const;
const IndexAsset = "index.html" as const;
const StyleAsset = "style.css" as const;
const ZipMimeType = "application/zip" as const;
const HtmlIndent = "  " as const;
const CheckerColorA = "#f4f6f9" as const;
const CheckerColorB = "#ffffff" as const;

export type HtmlBundleInput = {
  readonly backgroundColor: string;
  readonly backgroundMode: BackgroundMode;
  readonly project: Project;
};

export type HtmlBundleResult = {
  readonly blob: Blob;
  readonly fileName: string;
};

const checkerBackgroundCss = `background-color: ${CheckerColorB};
  background-image:
    linear-gradient(45deg, ${CheckerColorA} 25%, transparent 25%),
    linear-gradient(-45deg, ${CheckerColorA} 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, ${CheckerColorA} 75%),
    linear-gradient(-45deg, transparent 75%, ${CheckerColorA} 75%);
  background-size: 16px 16px;
  background-position: 0 0, 0 8px, 8px -8px, -8px 0;`;

const backgroundCss = (mode: BackgroundMode, color: string): string => {
  if (mode === BackgroundMode.Solid) {
    return `background-color: ${color};`;
  }
  if (mode === BackgroundMode.Checker) {
    return checkerBackgroundCss;
  }
  return "background: transparent;";
};

const pickExportableSequence = (project: Project): Sequence | null => {
  const active = project.sequences.find((sequence) => sequence.id === project.activeSequenceId);
  if (active && active.frames.length > 0) {
    return active;
  }
  return project.sequences.find((sequence) => sequence.frames.length > 0) ?? null;
};

const buildStyleSheet = (
  sequence: Sequence,
  project: Project,
  backgroundMode: BackgroundMode,
  backgroundColor: string,
): string => {
  const bundle = generateKeyframes(
    sequence,
    project.grid,
    project.spriteWidth,
    project.spriteHeight,
  );
  const className = `sprite-${cssAnimationIdentifier(sequence.name)}`;
  const shorthand = buildAnimationShorthand(bundle);

  return `html, body {
  margin: 0;
  padding: 0;
  height: 100%;
}
body {
  display: flex;
  align-items: center;
  justify-content: center;
  ${backgroundCss(backgroundMode, backgroundColor)}
}
.${className} {
  width: ${bundle.frameWidth}px;
  height: ${bundle.frameHeight}px;
  background: url("${SpriteAsset}") no-repeat;
  image-rendering: pixelated;
  animation: ${shorthand};
}
${bundle.css}
`;
};

const buildIndexHtml = (sequence: Sequence, project: Project): string => {
  const className = `sprite-${cssAnimationIdentifier(sequence.name)}`;
  const title = project.fileName || sequence.name || "vanimation";
  return [
    "<!doctype html>",
    '<html lang="en">',
    "<head>",
    `${HtmlIndent}<meta charset="utf-8">`,
    `${HtmlIndent}<meta name="viewport" content="width=device-width, initial-scale=1">`,
    `${HtmlIndent}<title>${title}</title>`,
    `${HtmlIndent}<link rel="stylesheet" href="${StyleAsset}">`,
    "</head>",
    "<body>",
    `${HtmlIndent}<div class="${className}" role="img" aria-label="${sequence.name}"></div>`,
    "</body>",
    "</html>",
    "",
  ].join("\n");
};

const renderSpritePng = async (project: Project): Promise<Uint8Array> => {
  const bitmap = await loadSpriteBitmap(project.spriteUrl);
  const { canvas, context } = createPixelatedCanvas(project.spriteWidth, project.spriteHeight);
  context.drawImage(bitmap, 0, 0);
  bitmap.close();
  const blob = await canvasToPngBlob(canvas);
  return new Uint8Array(await blob.arrayBuffer());
};

export const exportHtmlBundle = async ({
  backgroundColor,
  backgroundMode,
  project,
}: HtmlBundleInput): Promise<HtmlBundleResult> => {
  const sequence = pickExportableSequence(project);
  if (!sequence) {
    throw new Error("No sequence with frames to export");
  }

  const spritePng = await renderSpritePng(project);
  const indexHtml = buildIndexHtml(sequence, project);
  const styleSheet = buildStyleSheet(sequence, project, backgroundMode, backgroundColor);

  const zipped = zipSync({
    [IndexAsset]: strToU8(indexHtml),
    [StyleAsset]: strToU8(styleSheet),
    [SpriteAsset]: spritePng,
  });

  const baseName =
    slugifyFileName(sequence.name) ||
    slugifyFileName(project.fileName.replace(/\.[^.]+$/, "")) ||
    "vanimation";
  return {
    blob: new Blob([zipped], { type: ZipMimeType }),
    fileName: `${baseName}-bundle.zip`,
  };
};
