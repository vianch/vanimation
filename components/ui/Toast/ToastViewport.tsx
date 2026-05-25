"use client";

import type { ReactElement } from "react";
import { Toast } from "@/components/ui/Toast/Toast";
import { ToastPosition, ToastPositionClass } from "@/lib/constants/toast.constants";
import { useToastStore } from "@/stores/useToastStore";
import type { ToastViewportProps } from "@/types/components";

export const ToastViewport = ({
  position = ToastPosition.BottomRight,
}: ToastViewportProps): ReactElement | null => {
  const current = useToastStore((store) => store.current);
  const dismiss = useToastStore((store) => store.dismiss);

  if (!current) {
    return null;
  }

  return (
    <div className={ToastPositionClass[position]}>
      <Toast descriptor={current} onDismiss={dismiss} />
    </div>
  );
};
