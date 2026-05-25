"use client";

import type { ReactElement } from "react";
import { BackgroundSection } from "@/components/properties/BackgroundSection";
import { ExportSection } from "@/components/properties/ExportSection";
import { GridSection } from "@/components/properties/GridSection";
import { ProjectSection } from "@/components/properties/ProjectSection";
import { TimingSection } from "@/components/properties/TimingSection";

export const PropertiesPanel = (): ReactElement => (
  <div className="flex flex-col">
    <ProjectSection />
    <GridSection />
    <TimingSection />
    <BackgroundSection />
    <ExportSection />
  </div>
);
