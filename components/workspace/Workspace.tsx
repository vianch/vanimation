"use client";

import type { ReactElement } from "react";
import { Header } from "@/components/header/Header";
import { PropertiesPanel } from "@/components/properties/PropertiesPanel";
import { SequenceList } from "@/components/sequence/SequenceList";
import { WorkspaceEmpty } from "@/components/workspace/WorkspaceEmpty";
import { WorkspaceLoaded } from "@/components/workspace/WorkspaceLoaded";
import { useKeyboardShortcuts } from "@/lib/hooks/useKeyboardShortcuts";
import { useProjectStore } from "@/stores/useProjectStore";

export const Workspace = (): ReactElement => {
  const spriteUrl = useProjectStore((store) => store.spriteUrl);
  const hasSheet = spriteUrl.length > 0;

  useKeyboardShortcuts();

  return (
    <div className="h-screen flex flex-col" style={{ background: "var(--color-bg)" }}>
      <Header />
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)_400px] overflow-hidden">
        <aside
          className="border-r overflow-y-auto p-4"
          style={{ background: "var(--color-panel)", borderColor: "var(--color-rule)" }}
        >
          <SequenceList />
        </aside>

        <section
          className="overflow-hidden flex flex-col"
          style={{ background: "var(--color-panel-2)" }}
        >
          {hasSheet ? <WorkspaceLoaded /> : <WorkspaceEmpty />}
        </section>

        <aside
          className="border-l overflow-y-auto overflow-x-hidden p-4 min-w-0"
          style={{ background: "var(--color-panel)", borderColor: "var(--color-rule)" }}
        >
          <PropertiesPanel />
        </aside>
      </main>
    </div>
  );
};
