import { create } from "zustand";
import { ToastDurationMs, ToastKind } from "@/lib/constants/toast.constants";
import type { ToastDescriptor, ToastStore } from "@/types/stores";

const newToastId = (): string =>
  globalThis.crypto?.randomUUID?.() ?? `toast-${Date.now()}-${Math.random().toString(36).slice(2)}`;

const scheduleDismiss = (
  durationMs: number,
  isCurrent: () => boolean,
  dismiss: () => void,
): void => {
  if (typeof window === "undefined") {
    return;
  }
  window.setTimeout(() => {
    if (isCurrent()) {
      dismiss();
    }
  }, durationMs);
};

export const useToastStore = create<ToastStore>()((set, get) => ({
  current: null,
  show: ({ durationMs, kind = ToastKind.Success, message }) => {
    const descriptor: ToastDescriptor = { id: newToastId(), kind, message };
    set({ current: descriptor });
    scheduleDismiss(
      durationMs ?? ToastDurationMs.Short,
      () => get().current?.id === descriptor.id,
      () => set({ current: null }),
    );
  },
  dismiss: () => set({ current: null }),
}));
