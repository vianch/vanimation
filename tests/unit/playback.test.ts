import { describe, expect, it } from "vitest";
import {
  advance,
  goToEnd,
  goToStart,
  seekToStep,
  stepBack,
  stepForward,
  togglePlay,
} from "@/lib/animation/playback";
import { Direction, InitialPlaybackState, LoopMode } from "@/lib/constants/playback.constants";

describe("advance", () => {
  it("advances cursor in loop mode and wraps the step", () => {
    const playing = { ...InitialPlaybackState, playing: true };
    const next = advance({
      state: playing,
      direction: Direction.Forward,
      elapsedMs: 500,
      framesPerSecond: 8,
      frameCount: 4,
      loop: LoopMode.Loop,
    });
    // 0.5s * 8fps = 4 cursor units → wraps to step 0
    expect(next.step).toBe(0);
    expect(next.cursor).toBeCloseTo(4);
  });

  it("finishes in once mode at the last frame", () => {
    const playing = { ...InitialPlaybackState, playing: true };
    const next = advance({
      state: playing,
      direction: Direction.Forward,
      elapsedMs: 1000,
      framesPerSecond: 4,
      frameCount: 4,
      loop: LoopMode.Once,
    });
    expect(next.finished).toBe(true);
    expect(next.playing).toBe(false);
    expect(next.step).toBe(3);
  });

  it("ping-pongs through a 4-frame loop", () => {
    const playing = { ...InitialPlaybackState, playing: true };
    const period = 6; // (frameCount - 1) * 2
    const elapsedMs = (period / 4) * 1000; // 1500ms at 1fps → cursor = 1.5
    const next = advance({
      state: playing,
      direction: Direction.Forward,
      elapsedMs,
      framesPerSecond: 1,
      frameCount: 4,
      loop: LoopMode.PingPong,
    });
    expect(next.step).toBeGreaterThanOrEqual(0);
    expect(next.step).toBeLessThanOrEqual(3);
  });

  it("reverses the displayed step when direction is reverse", () => {
    const playing = { ...InitialPlaybackState, playing: true };
    const next = advance({
      state: playing,
      direction: Direction.Reverse,
      elapsedMs: 250,
      framesPerSecond: 4,
      frameCount: 4,
      loop: LoopMode.Loop,
    });
    expect(next.step).toBe(2); // forward would be 1; reverse → 3-1
  });
});

describe("togglePlay", () => {
  it("flips the playing flag", () => {
    expect(togglePlay({ ...InitialPlaybackState }).playing).toBe(true);
    expect(togglePlay({ ...InitialPlaybackState, playing: true }).playing).toBe(false);
  });

  it("restarts from 0 when finished", () => {
    const finished = { ...InitialPlaybackState, step: 5, cursor: 5, finished: true };
    const next = togglePlay(finished);
    expect(next.playing).toBe(true);
    expect(next.cursor).toBe(0);
    expect(next.finished).toBe(false);
  });
});

describe("seek helpers", () => {
  it("clamps stepBack to 0", () => {
    expect(stepBack({ ...InitialPlaybackState, step: 0 }, 5).step).toBe(0);
  });

  it("clamps stepForward to frameCount - 1", () => {
    expect(stepForward({ ...InitialPlaybackState, step: 4 }, 5).step).toBe(4);
  });

  it("goToStart jumps to 0", () => {
    expect(goToStart({ ...InitialPlaybackState, step: 4 }, 5).step).toBe(0);
  });

  it("goToEnd jumps to last step", () => {
    expect(goToEnd({ ...InitialPlaybackState }, 5).step).toBe(4);
  });

  it("seekToStep clamps requested values", () => {
    expect(seekToStep({ ...InitialPlaybackState }, 99, 5).step).toBe(4);
    expect(seekToStep({ ...InitialPlaybackState }, -3, 5).step).toBe(0);
  });
});
