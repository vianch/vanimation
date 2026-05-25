"use client";

import type { ReactElement } from "react";
import { useCallback, useMemo } from "react";
import { PreviewCanvas } from "@/components/preview/PreviewCanvas";
import { SheetCanvas } from "@/components/sheet/SheetCanvas";
import { Scrubber } from "@/components/transport/Scrubber";
import { TimelineStrip } from "@/components/transport/TimelineStrip";
import { Transport } from "@/components/transport/Transport";
import { useProjectStore } from "@/stores/useProjectStore";
import type { FrameCoordinate } from "@/types/domain";

export const WorkspaceLoaded = (): ReactElement => {
  const project = useProjectStore((store) => store);
  const createSequence = useProjectStore((store) => store.createSequence);
  const addFrame = useProjectStore((store) => store.addFrame);

  const activeSequence = project.sequences.find(
    (sequence) => sequence.id === project.activeSequenceId,
  );

  const stepByIndex = useMemo(() => {
    const map = new Map<number, number>();
    activeSequence?.frames.forEach((frame, step) => {
      map.set(frame.index, step);
    });
    return map;
  }, [activeSequence]);

  const handleSelectFrame = useCallback(
    (coordinate: FrameCoordinate) => {
      const targetSequenceId = project.activeSequenceId ?? createSequence();
      addFrame(targetSequenceId, coordinate);
    },
    [project.activeSequenceId, createSequence, addFrame],
  );

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div
        className="flex-1 grid grid-cols-1 md:grid-cols-2 min-h-0 border-b"
        style={{ borderColor: "var(--color-rule)" }}
      >
        <div
          className="flex flex-col min-h-0 min-w-0 border-r"
          style={{ borderColor: "var(--color-rule)" }}
        >
          <PreviewCanvas />
        </div>
        <div className="flex flex-col min-h-0 min-w-0">
          <SheetCanvas
            grid={project.grid}
            onSelectFrame={handleSelectFrame}
            spriteHeight={project.spriteHeight}
            spriteUrl={project.spriteUrl}
            spriteWidth={project.spriteWidth}
            stepByIndex={stepByIndex}
          />
        </div>
      </div>

      {activeSequence ? (
        <>
          <Scrubber frameCount={activeSequence.frames.length} />
          <Transport sequence={activeSequence} />
          <TimelineStrip sequence={activeSequence} />
        </>
      ) : null}
    </div>
  );
};
