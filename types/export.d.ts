import type { ExportEngine, ExportFormat } from "@/lib/constants/export.constants";
import type { SequenceId } from "./branded";

export type { ExportEngine, ExportFormat };

export type ExportProgress = {
  readonly format: ExportFormat;
  readonly engine: ExportEngine;
  readonly encoded: number;
  readonly total: number;
};

export type ExportJob = {
  readonly id: string;
  readonly sequenceId: SequenceId;
  readonly format: ExportFormat;
  readonly engine: ExportEngine;
  readonly startedAt: number;
};

export type ExportResult =
  | { readonly kind: "blob"; readonly blob: Blob; readonly fileName: string }
  | { readonly kind: "clipboard"; readonly text: string };
