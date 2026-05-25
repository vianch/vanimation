export const StorageKeys = {
  Project: "vanimation.project.v1",
  Theme: "vanimation.theme",
  Ui: "vanimation.ui.v1",
} as const;

export type StorageKey = (typeof StorageKeys)[keyof typeof StorageKeys];
