import { create } from "zustand";
import {
  advance,
  goToEnd as goToEndPure,
  goToStart as goToStartPure,
  seekToStep as seekToStepPure,
  stepBack as stepBackPure,
  stepForward as stepForwardPure,
  togglePlay as togglePlayPure,
} from "@/lib/animation/playback";
import { InitialPlaybackState } from "@/lib/constants/playback.constants";
import type { PlaybackStore } from "@/types/stores";

export const usePlaybackStore = create<PlaybackStore>()((set, get) => ({
  ...InitialPlaybackState,
  togglePlay: () => {
    const { step, cursor, playing, finished } = get();
    const next = togglePlayPure({ step, cursor, playing, finished });
    set(next);
  },
  tick: ({ direction, elapsedMs, frameCount, framesPerSecond, loop }) => {
    const { step, cursor, playing, finished } = get();
    const next = advance({
      state: { step, cursor, playing, finished },
      direction,
      elapsedMs,
      frameCount,
      framesPerSecond,
      loop,
    });
    set(next);
  },
  seekToStep: (step, frameCount) => {
    const { cursor, playing, finished } = get();
    const next = seekToStepPure({ step: get().step, cursor, playing, finished }, step, frameCount);
    set(next);
  },
  stepBack: (frameCount) => {
    const current = get();
    set(stepBackPure(current, frameCount));
  },
  stepForward: (frameCount) => {
    const current = get();
    set(stepForwardPure(current, frameCount));
  },
  goToStart: (frameCount) => {
    const current = get();
    set(goToStartPure(current, frameCount));
  },
  goToEnd: (frameCount) => {
    const current = get();
    set(goToEndPure(current, frameCount));
  },
  reset: () => set({ ...InitialPlaybackState }),
}));
