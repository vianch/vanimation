export const enum ExportEngine {
  FfmpegWasm = "ffmpeg-wasm",
  Fflate = "fflate",
  GifJs = "gif.js",
  Native = "native",
  WebCodecs = "webcodecs",
}

export const enum ExportFormat {
  Css = "css",
  Gif = "gif",
  HtmlBundle = "html-bundle",
  SingleFrame = "single-frame",
  SpriteStrip = "sprite-strip",
}

export const ExportResultKind = {
  Blob: "blob",
  Clipboard: "clipboard",
} as const;
