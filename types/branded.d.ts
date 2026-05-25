declare const SequenceIdBrand: unique symbol;
declare const FrameIndexBrand: unique symbol;

export type SequenceId = string & { readonly [SequenceIdBrand]: "SequenceId" };
export type FrameIndex = number & { readonly [FrameIndexBrand]: "FrameIndex" };
