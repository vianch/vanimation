"use client";

import { useEffect, useRef } from "react";
import { usePlaybackStore } from "@/stores/usePlaybackStore";
import type { Direction, LoopMode } from "@/types/playback";

export type PlaybackEngineInput = {
  readonly direction: Direction;
  readonly frameCount: number;
  readonly framesPerSecond: number;
  readonly loop: LoopMode;
};

export const usePlaybackEngine = ({
  direction,
  frameCount,
  framesPerSecond,
  loop,
}: PlaybackEngineInput): void => {
  const playing = usePlaybackStore((store) => store.playing);
  const tick = usePlaybackStore((store) => store.tick);
  const previousTimestampRef = useRef<number>(0);

  useEffect(() => {
    if (!playing || frameCount === 0) {
      return;
    }
    previousTimestampRef.current = performance.now();
    const rafIdRef = { current: 0 };

    const advanceFrame = (now: number): void => {
      const elapsedMs = now - previousTimestampRef.current;
      previousTimestampRef.current = now;
      tick({ direction, elapsedMs, frameCount, framesPerSecond, loop });
      rafIdRef.current = requestAnimationFrame(advanceFrame);
    };

    rafIdRef.current = requestAnimationFrame(advanceFrame);
    return () => cancelAnimationFrame(rafIdRef.current);
  }, [direction, frameCount, framesPerSecond, loop, playing, tick]);
};
