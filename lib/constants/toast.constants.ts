export const enum ToastKind {
  Error = "error",
  Success = "success",
  Warning = "warning",
}

export const ToastDurationMs = {
  Long: 3000,
  Short: 1500,
} as const;

export const enum ToastPosition {
  BottomRight = "bottom-right",
  TopRight = "top-right",
}

export const ToastPositionClass: Readonly<Record<ToastPosition, string>> = {
  [ToastPosition.BottomRight]: "fixed bottom-4 right-4 z-50",
  [ToastPosition.TopRight]: "fixed top-4 right-4 z-50",
};
