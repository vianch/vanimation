import { ToastKind } from "@/lib/constants/toast.constants";
import type { IconName } from "@/types/icons";

export const toastIconName = (kind: ToastKind): IconName => {
  if (kind === ToastKind.Error) {
    return "x";
  }
  return "check";
};

export const toastAccentColor = (kind: ToastKind): string => {
  if (kind === ToastKind.Error) {
    return "var(--color-danger)";
  }
  if (kind === ToastKind.Warning) {
    return "var(--color-warning)";
  }
  return "var(--color-success)";
};
