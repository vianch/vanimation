import enCommon from "@/public/locales/en/common.json";
import enHeader from "@/public/locales/en/header.json";
import enProperties from "@/public/locales/en/properties.json";
import enSequence from "@/public/locales/en/sequence.json";
import enSheet from "@/public/locales/en/sheet.json";
import enTransport from "@/public/locales/en/transport.json";
import enUi from "@/public/locales/en/ui.json";
import enWorkspace from "@/public/locales/en/workspace.json";
import { I18nNamespaces, type SupportedLanguage } from "@/lib/constants/i18n.constants";

type NamespaceBundle = Readonly<Record<string, unknown>>;
type LanguageBundle = Readonly<Record<string, NamespaceBundle>>;

export const i18nResources: Readonly<Record<SupportedLanguage, LanguageBundle>> = {
  en: {
    [I18nNamespaces.Common]: enCommon,
    [I18nNamespaces.Header]: enHeader,
    [I18nNamespaces.Properties]: enProperties,
    [I18nNamespaces.Sequence]: enSequence,
    [I18nNamespaces.Sheet]: enSheet,
    [I18nNamespaces.Transport]: enTransport,
    [I18nNamespaces.Ui]: enUi,
    [I18nNamespaces.Workspace]: enWorkspace,
  },
};
