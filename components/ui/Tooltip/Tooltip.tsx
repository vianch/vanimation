"use client";

import type { CSSProperties, ReactElement } from "react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { EventNames } from "@/lib/constants/events.constants";
import {
  Direction,
  TooltipArrowClass,
  TooltipArrowStyle,
  TooltipTransform,
} from "@/lib/constants/tooltip.constants";
import { computeAnchorPoint, type AnchorPoint } from "@/lib/utils/tooltip.utils";

import type { TooltipProps } from "@/types/components";

export const Tooltip = ({
  children,
  direction = Direction.Top,
  label,
}: TooltipProps): ReactElement => {
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const [anchor, setAnchor] = useState<AnchorPoint | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const measure = (): void => {
    const element = triggerRef.current;
    if (!element) {
      return;
    }
    setAnchor(computeAnchorPoint(element.getBoundingClientRect(), direction));
  };

  const handleEnter = (): void => measure();
  const handleLeave = (): void => setAnchor(null);

  useEffect(() => {
    if (!anchor) {
      return;
    }
    const handleScroll = (): void => measure();
    window.addEventListener(EventNames.Scroll, handleScroll, true);
    window.addEventListener(EventNames.Resize, handleScroll);
    return () => {
      window.removeEventListener(EventNames.Scroll, handleScroll, true);
      window.removeEventListener(EventNames.Resize, handleScroll);
    };
  }, [anchor, direction]);

  const tooltipStyle: CSSProperties = anchor
    ? {
        background: "var(--color-header-bg)",
        color: "var(--color-header-ink)",
        left: anchor.x,
        position: "fixed",
        top: anchor.y,
        transform: TooltipTransform[direction],
        zIndex: 9999,
      }
    : { display: "none" };

  return (
    <span
      ref={triggerRef}
      className="relative inline-flex"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
    >
      {children}
      {mounted && anchor
        ? createPortal(
            <span
              role="tooltip"
              className="pointer-events-none font-display text-[10px] uppercase tracking-widest whitespace-nowrap rounded px-2 py-1"
              style={tooltipStyle}
            >
              {label}
              <span
                aria-hidden="true"
                className={`w-0 h-0 ${TooltipArrowClass[direction]}`}
                style={TooltipArrowStyle[direction]}
              />
            </span>,
            document.body,
          )
        : null}
    </span>
  );
};
