import { create } from "zustand";
import type { ExportState, ExportStore } from "@/types/stores";

const initialState: ExportState = {
  job: null,
  progress: null,
  lastError: null,
};

export const useExportStore = create<ExportStore>()((set) => ({
  ...initialState,
  startJob: (job) => set({ job, progress: null, lastError: null }),
  updateProgress: (progress) => set({ progress }),
  completeJob: () => set({ job: null, progress: null }),
  failJob: (lastError) => set({ job: null, progress: null, lastError }),
  cancelJob: () => set({ job: null, progress: null }),
}));
