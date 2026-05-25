import { createInstance, type i18n } from "i18next";
import { initReactI18next } from "react-i18next/initReactI18next";
import {
  DefaultNamespace,
  FallbackLanguage,
  type I18nNamespace,
  type SupportedLanguage,
} from "@/lib/constants/i18n.constants";
import { i18nResources } from "@/lib/i18n/resources";

type Namespaces = I18nNamespace | ReadonlyArray<I18nNamespace>;

const initServerInstance = async (
  language: SupportedLanguage,
  namespaces: Namespaces,
): Promise<i18n> => {
  const instance = createInstance();
  await instance.use(initReactI18next).init({
    lng: language,
    fallbackLng: FallbackLanguage,
    defaultNS: DefaultNamespace,
    ns: namespaces,
    resources: i18nResources,
    interpolation: { escapeValue: false },
  });
  return instance;
};

export const getServerTranslations = async (
  language: SupportedLanguage,
  namespaces: Namespaces,
) => {
  const instance = await initServerInstance(language, namespaces);
  const firstNamespace = Array.isArray(namespaces) ? namespaces[0] : namespaces;
  return {
    i18n: instance,
    t: instance.getFixedT(language, firstNamespace ?? DefaultNamespace),
  };
};
