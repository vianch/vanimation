declare module "gif.js" {
  type GifOptions = {
    readonly background?: string;
    readonly debug?: boolean;
    readonly dither?: boolean | string;
    readonly height?: number;
    readonly quality?: number;
    readonly repeat?: number;
    readonly transparent?: number | null;
    readonly width?: number;
    readonly workerScript?: string;
    readonly workers?: number;
  };

  type GifFrameOptions = {
    readonly copy?: boolean;
    readonly delay?: number;
    readonly dispose?: number;
  };

  type GifEvent = "abort" | "finished" | "progress" | "start";

  type GifEventHandler = {
    abort: () => void;
    finished: (blob: Blob) => void;
    progress: (progress: number) => void;
    start: () => void;
  };

  export default class GIF {
    constructor(options: GifOptions);
    abort(): void;
    addFrame(
      source: CanvasImageSource | ImageData | CanvasRenderingContext2D,
      options?: GifFrameOptions,
    ): void;
    on<Event extends GifEvent>(event: Event, handler: GifEventHandler[Event]): void;
    render(): void;
  }
}
