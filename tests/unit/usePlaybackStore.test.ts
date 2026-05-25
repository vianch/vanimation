import { beforeEach, describe, expect, it } from "vitest";
import { Direction, InitialPlaybackState, LoopMode } from "@/lib/constants/playback.constants";
import { usePlaybackStore } from "@/stores/usePlaybackStore";

describe("usePlaybackStore", () => {
  beforeEach(() => {
    usePlaybackStore.setState({ ...InitialPlaybackState }, false);
  });

  it("starts paused at step 0", () => {
    const state = usePlaybackStore.getState();
    expect(state.playing).toBe(false);
    expect(state.step).toBe(0);
  });

  it("togglePlay flips the playing flag", () => {
    usePlaybackStore.getState().togglePlay();
    expect(usePlaybackStore.getState().playing).toBe(true);
    usePlaybackStore.getState().togglePlay();
    expect(usePlaybackStore.getState().playing).toBe(false);
  });

  it("seekToStep clamps to range", () => {
    usePlaybackStore.getState().seekToStep(99, 5);
    expect(usePlaybackStore.getState().step).toBe(4);
  });

  it("tick advances the cursor when playing", () => {
    usePlaybackStore.setState({ ...InitialPlaybackState, playing: true });
    usePlaybackStore.getState().tick({
      direction: Direction.Forward,
      elapsedMs: 1000,
      frameCount: 4,
      framesPerSecond: 4,
      loop: LoopMode.Loop,
    });
    expect(usePlaybackStore.getState().cursor).toBeCloseTo(4);
  });

  it("reset returns to initial state", () => {
    usePlaybackStore.getState().togglePlay();
    usePlaybackStore.getState().reset();
    expect(usePlaybackStore.getState()).toMatchObject(InitialPlaybackState);
  });
});
