import type { FrameIndex, SequenceId } from "@/types/branded";

const IdRandomBase = 36;

export const generateId = (prefix: string): string =>
  globalThis.crypto?.randomUUID?.() ??
  `${prefix}-${Date.now()}-${Math.random().toString(IdRandomBase).slice(2)}`;

export const sequenceId = (raw: string): SequenceId => raw as SequenceId;

export const frameIndex = (raw: number): FrameIndex => raw as FrameIndex;

export const createSequenceId = (): SequenceId => generateId("seq") as SequenceId;
