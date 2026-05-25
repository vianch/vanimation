export const BlobUrlScheme = "blob:" as const;

export const AcceptedUploadTypes = "image/png,image/webp,image/avif" as const;

export const ParseSheetRequestKind = {
  Parse: "parse",
} as const;

export const ParseSheetResponseKind = {
  Error: "error",
  Ok: "ok",
} as const;

export const SheetScaleClamp = {
  Max: 6,
  Min: 0.25,
} as const;

export const StepBadgePrefix = "·" as const;
