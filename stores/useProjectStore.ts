import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DefaultSequenceTiming, EmptyProject } from "@/lib/constants/project.constants";
import { StorageKeys } from "@/lib/constants/storage.constants";
import { createSequenceId } from "@/lib/utils/id.utils";
import { dropBlobUrl } from "@/lib/persistence/rehydrate";
import type { SequenceId } from "@/types/branded";
import type { Sequence } from "@/types/domain";
import type { ProjectStore } from "@/types/stores";

const buildSequence = (name: string): Sequence => ({
  id: createSequenceId(),
  name,
  frames: [],
  framesPerSecond: DefaultSequenceTiming.framesPerSecond,
  easing: DefaultSequenceTiming.easing,
  loop: DefaultSequenceTiming.loop,
  direction: DefaultSequenceTiming.direction,
});

const replaceSequence = (
  sequences: ReadonlyArray<Sequence>,
  targetId: SequenceId,
  transform: (sequence: Sequence) => Sequence,
): ReadonlyArray<Sequence> =>
  sequences.map((sequence) => (sequence.id === targetId ? transform(sequence) : sequence));

export const useProjectStore = create<ProjectStore>()(
  persist(
    (set, get) => ({
      ...EmptyProject,
      loadSheet: ({ spriteUrl, spriteWidth, spriteHeight, fileName }) =>
        set({ spriteUrl, spriteWidth, spriteHeight, fileName }),
      updateGrid: (partial) => set({ grid: { ...get().grid, ...partial } }),
      createSequence: (name) => {
        const sequence = buildSequence(name ?? `sequence-${get().sequences.length + 1}`);
        set({
          sequences: [...get().sequences, sequence],
          activeSequenceId: sequence.id,
        });
        return sequence.id;
      },
      duplicateSequence: (id) => {
        const source = get().sequences.find((sequence) => sequence.id === id);
        if (!source) {
          return null;
        }
        const copy: Sequence = { ...source, id: createSequenceId(), name: `${source.name}-copy` };
        set({ sequences: [...get().sequences, copy], activeSequenceId: copy.id });
        return copy.id;
      },
      removeSequence: (id) => {
        const remaining = get().sequences.filter((sequence) => sequence.id !== id);
        const fallbackActive =
          get().activeSequenceId === id ? (remaining[0]?.id ?? null) : get().activeSequenceId;
        set({ sequences: remaining, activeSequenceId: fallbackActive });
      },
      renameSequence: (id, name) =>
        set({
          sequences: replaceSequence(get().sequences, id, (sequence) => ({ ...sequence, name })),
        }),
      setActiveSequence: (activeSequenceId) => set({ activeSequenceId }),
      addFrame: (id, frame) =>
        set({
          sequences: replaceSequence(get().sequences, id, (sequence) => ({
            ...sequence,
            frames: [...sequence.frames, frame],
          })),
        }),
      removeFrameAtStep: (id, step) =>
        set({
          sequences: replaceSequence(get().sequences, id, (sequence) => ({
            ...sequence,
            frames: sequence.frames.filter((_unused, index) => index !== step),
          })),
        }),
      clearFrames: (id) =>
        set({
          sequences: replaceSequence(get().sequences, id, (sequence) => ({
            ...sequence,
            frames: [],
          })),
        }),
      clearAllSequences: () => set({ sequences: [], activeSequenceId: null }),
      reorderFrames: (id, frames) =>
        set({
          sequences: replaceSequence(get().sequences, id, (sequence) => ({ ...sequence, frames })),
        }),
      setFps: (id, framesPerSecond) =>
        set({
          sequences: replaceSequence(get().sequences, id, (sequence) => ({
            ...sequence,
            framesPerSecond,
          })),
        }),
      setEasing: (id, easing) =>
        set({
          sequences: replaceSequence(get().sequences, id, (sequence) => ({ ...sequence, easing })),
        }),
      setLoop: (id, loop) =>
        set({
          sequences: replaceSequence(get().sequences, id, (sequence) => ({ ...sequence, loop })),
        }),
      setDirection: (id, direction) =>
        set({
          sequences: replaceSequence(get().sequences, id, (sequence) => ({
            ...sequence,
            direction,
          })),
        }),
      resetProject: () => set({ ...EmptyProject }),
    }),
    {
      name: StorageKeys.Project,
      version: 1,
      onRehydrateStorage: () => (state) => {
        if (!state) {
          return;
        }
        const cleaned = dropBlobUrl(state);
        if (cleaned !== state) {
          Object.assign(state, cleaned);
        }
      },
    },
  ),
);
