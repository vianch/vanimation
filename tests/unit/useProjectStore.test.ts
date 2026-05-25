import { beforeEach, describe, expect, it } from "vitest";
import { EmptyProject } from "@/lib/constants/project.constants";
import { dropBlobUrl } from "@/lib/persistence/rehydrate";
import { frameIndex } from "@/lib/utils/id.utils";
import { useProjectStore } from "@/stores/useProjectStore";
import type { Project } from "@/types/domain";

describe("useProjectStore", () => {
  beforeEach(() => {
    useProjectStore.setState({ ...EmptyProject }, false);
  });

  it("creates a sequence and sets it active", () => {
    const id = useProjectStore.getState().createSequence("walk");
    const state = useProjectStore.getState();
    expect(state.sequences).toHaveLength(1);
    expect(state.activeSequenceId).toBe(id);
    expect(state.sequences[0]?.name).toBe("walk");
  });

  it("adds frames to the active sequence", () => {
    const id = useProjectStore.getState().createSequence("walk");
    useProjectStore.getState().addFrame(id, { row: 0, column: 1, index: frameIndex(1) });
    expect(useProjectStore.getState().sequences[0]?.frames).toHaveLength(1);
  });

  it("removes a frame at a given step", () => {
    const id = useProjectStore.getState().createSequence("walk");
    useProjectStore.getState().addFrame(id, { row: 0, column: 0, index: frameIndex(0) });
    useProjectStore.getState().addFrame(id, { row: 0, column: 1, index: frameIndex(1) });
    useProjectStore.getState().removeFrameAtStep(id, 0);
    const sequence = useProjectStore.getState().sequences[0];
    expect(sequence?.frames).toHaveLength(1);
    expect(sequence?.frames[0]?.index).toBe(1);
  });

  it("duplicates a sequence and renames the copy", () => {
    const sourceId = useProjectStore.getState().createSequence("walk");
    const copyId = useProjectStore.getState().duplicateSequence(sourceId);
    expect(copyId).not.toBeNull();
    expect(useProjectStore.getState().sequences).toHaveLength(2);
    expect(useProjectStore.getState().sequences[1]?.name).toBe("walk-copy");
  });

  it("removes a sequence and falls back to the first remaining as active", () => {
    const first = useProjectStore.getState().createSequence("walk");
    const second = useProjectStore.getState().createSequence("idle");
    useProjectStore.getState().removeSequence(second);
    expect(useProjectStore.getState().activeSequenceId).toBe(first);
  });
});

describe("dropBlobUrl", () => {
  it("returns an empty project when the sprite URL is a blob:", () => {
    const project: Project = { ...EmptyProject, spriteUrl: "blob:http://example/abc" };
    const cleaned = dropBlobUrl(project);
    expect(cleaned.spriteUrl).toBe("");
  });

  it("passes through non-blob URLs untouched", () => {
    const project: Project = { ...EmptyProject, spriteUrl: "data:image/png;base64,xyz" };
    expect(dropBlobUrl(project)).toBe(project);
  });
});
