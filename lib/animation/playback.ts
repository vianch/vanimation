import { Direction, LoopMode } from "@/lib/constants/playback.constants";
import type { AdvanceInput, PlaybackState } from "@/types/playback";

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

const wrap = (value: number, length: number): number => ((value % length) + length) % length;

const orient = (step: number, frameCount: number, direction: Direction): number =>
  direction === Direction.Reverse ? frameCount - 1 - step : step;

const computeStep = (
  cursor: number,
  frameCount: number,
  loop: LoopMode,
  direction: Direction,
): { readonly step: number; readonly finished: boolean } => {
  if (frameCount <= 1) {
    return { step: 0, finished: loop === LoopMode.Once && cursor >= 1 };
  }

  switch (loop) {
    case LoopMode.Loop: {
      const wrapped = wrap(cursor, frameCount);
      return { step: orient(Math.floor(wrapped), frameCount, direction), finished: false };
    }
    case LoopMode.Once: {
      const finished = cursor >= frameCount - 1;
      const raw = clamp(Math.floor(cursor), 0, frameCount - 1);
      return { step: orient(raw, frameCount, direction), finished };
    }
    case LoopMode.PingPong: {
      const period = (frameCount - 1) * 2;
      const wrapped = wrap(cursor, period);
      const raw = wrapped < frameCount ? wrapped : period - wrapped;
      return {
        step: orient(clamp(Math.floor(raw), 0, frameCount - 1), frameCount, direction),
        finished: false,
      };
    }
  }
};

export const advance = (input: AdvanceInput): PlaybackState => {
  const { state, elapsedMs, framesPerSecond, frameCount, loop, direction } = input;

  if (!state.playing || state.finished || frameCount === 0) {
    return state;
  }

  const cursor = state.cursor + (elapsedMs / 1000) * framesPerSecond;
  const { step, finished } = computeStep(cursor, frameCount, loop, direction);

  return {
    step,
    cursor: loop === LoopMode.Once ? clamp(cursor, 0, frameCount - 1) : cursor,
    playing: !finished,
    finished,
  };
};

export const seekToStep = (
  state: PlaybackState,
  step: number,
  frameCount: number,
): PlaybackState => {
  const clamped = clamp(Math.floor(step), 0, Math.max(0, frameCount - 1));
  return { ...state, cursor: clamped, step: clamped, finished: false };
};

export const togglePlay = (state: PlaybackState): PlaybackState =>
  state.finished
    ? { ...state, playing: true, finished: false, cursor: 0, step: 0 }
    : { ...state, playing: !state.playing };

export const stepBack = (state: PlaybackState, frameCount: number): PlaybackState =>
  seekToStep({ ...state, playing: false }, state.step - 1, frameCount);

export const stepForward = (state: PlaybackState, frameCount: number): PlaybackState =>
  seekToStep({ ...state, playing: false }, state.step + 1, frameCount);

export const goToStart = (state: PlaybackState, frameCount: number): PlaybackState =>
  seekToStep({ ...state, playing: false }, 0, frameCount);

export const goToEnd = (state: PlaybackState, frameCount: number): PlaybackState =>
  seekToStep({ ...state, playing: false }, frameCount - 1, frameCount);
