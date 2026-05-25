export const FallbackLanguage = "en" as const;

export const SupportedLanguages = ["en"] as const;

export const DefaultNamespace = "common" as const;

export const I18nNamespaces = {
  Common: "common",
  Header: "header",
  Properties: "properties",
  Sequence: "sequence",
  Sheet: "sheet",
  Transport: "transport",
  Ui: "ui",
  Workspace: "workspace",
} as const;

export type I18nNamespace = (typeof I18nNamespaces)[keyof typeof I18nNamespaces];

export type SupportedLanguage = (typeof SupportedLanguages)[number];
