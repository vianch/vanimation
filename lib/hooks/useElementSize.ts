"use client";

import { useEffect, useState, type RefObject } from "react";

export type ElementSize = {
  readonly width: number;
  readonly height: number;
};

const ZeroSize: ElementSize = { width: 0, height: 0 };

export const useElementSize = (ref: RefObject<HTMLElement | null>): ElementSize => {
  const [size, setSize] = useState<ElementSize>(ZeroSize);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) {
        return;
      }
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return size;
};
