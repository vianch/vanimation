export type FrameSize = {
  readonly width: number;
  readonly height: number;
};

export type FramePixelRect = {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
};

export type ParsedSheet = {
  readonly url: string;
  readonly width: number;
  readonly height: number;
  readonly fileName: string;
};

export type ParseSheetRequest = {
  readonly kind: "parse";
  readonly id: string;
  readonly file: Blob;
};

export type ParseSheetOkResponse = {
  readonly kind: "ok";
  readonly id: string;
  readonly width: number;
  readonly height: number;
};

export type ParseSheetErrorResponse = {
  readonly kind: "error";
  readonly id: string;
  readonly message: string;
};

export type ParseSheetResponse = ParseSheetOkResponse | ParseSheetErrorResponse;
