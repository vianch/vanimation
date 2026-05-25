import { buildAnimationShorthand, generateKeyframes } from "@/lib/animation/keyframes";
import { cssAnimationIdentifier } from "@/lib/utils/strings.utils";
import type { GridConfiguration, Sequence } from "@/types/domain";

const SpriteAssetName = "sprite.png" as const;

export type CssSnippetInput = {
  readonly grid: GridConfiguration;
  readonly sequence: Sequence;
  readonly spriteHeight: number;
  readonly spriteWidth: number;
};

export const buildCssSnippet = ({
  grid,
  sequence,
  spriteHeight,
  spriteWidth,
}: CssSnippetInput): string => {
  const bundle = generateKeyframes(sequence, grid, spriteWidth, spriteHeight);
  const className = `sprite-${cssAnimationIdentifier(sequence.name)}`;
  const shorthand = buildAnimationShorthand(bundle);
  const usage = [
    `.${className} {`,
    `  width: ${bundle.frameWidth}px;`,
    `  height: ${bundle.frameHeight}px;`,
    `  background: url("${SpriteAssetName}") no-repeat;`,
    `  image-rendering: pixelated;`,
    `  animation: ${shorthand};`,
    `}`,
  ].join("\n");

  return [
    `/* vanimation — ${sequence.name} (${sequence.frames.length} frames @ ${sequence.framesPerSecond} fps) */`,
    bundle.css,
    "",
    usage,
    "",
  ].join("\n");
};

export const copyCssSnippetToClipboard = async (input: CssSnippetInput): Promise<string> => {
  const text = buildCssSnippet(input);
  if (typeof navigator === "undefined" || !navigator.clipboard) {
    throw new Error("Clipboard API unavailable");
  }
  await navigator.clipboard.writeText(text);
  return text;
};
