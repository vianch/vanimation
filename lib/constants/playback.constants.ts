import type { PlaybackState } from "@/types/playback";

export const enum Direction {
  Forward = "forward",
  Reverse = "reverse",
}

export const enum EasingKind {
  CubicBezier = "cubic-bezier",
  EaseIn = "ease-in",
  EaseInOut = "ease-in-out",
  EaseOut = "ease-out",
  Linear = "linear",
  Steps = "steps",
}

export const enum LoopMode {
  Loop = "loop",
  Once = "once",
  PingPong = "ping-pong",
}

export const AnimationIteration = {
  Infinite: "infinite",
  Single: "1",
} as const;

export const CssDirection = {
  Alternate: "alternate",
  AlternateReverse: "alternate-reverse",
  Normal: "normal",
  Reverse: "reverse",
} as const;

export const InitialPlaybackState: PlaybackState = {
  step: 0,
  cursor: 0,
  playing: false,
  finished: false,
};
