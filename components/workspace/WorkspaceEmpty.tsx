"use client";

import type { ReactElement } from "react";
import { SheetUpload } from "@/components/sheet/SheetUpload";

export const WorkspaceEmpty = (): ReactElement => (
  <div className="flex-1 flex items-center justify-center p-8">
    <div className="max-w-md w-full">
      <SheetUpload />
    </div>
  </div>
);
