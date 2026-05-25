import { beforeEach, describe, expect, it } from "vitest";
import { PropertiesSection, ThemeMode } from "@/lib/constants/ui.constants";
import { useUiStore } from "@/stores/useUiStore";

describe("useUiStore", () => {
  beforeEach(() => {
    useUiStore.setState({ ...useUiStore.getState() }, false);
  });

  it("toggleTheme flips between light and dark", () => {
    const initial = useUiStore.getState().theme;
    useUiStore.getState().toggleTheme();
    const next = useUiStore.getState().theme;
    expect(next).not.toBe(initial);
    expect([ThemeMode.Light, ThemeMode.Dark]).toContain(next);
  });

  it("toggleSection adds an absent section and removes a present one", () => {
    const initial = useUiStore.getState().expandedSections;
    const target = PropertiesSection.Grid;
    const wasExpanded = initial.includes(target);
    useUiStore.getState().toggleSection(target);
    expect(useUiStore.getState().expandedSections.includes(target)).toBe(!wasExpanded);
  });
});
