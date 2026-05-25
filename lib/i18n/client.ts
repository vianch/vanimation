"use client";

import i18next, { type i18n } from "i18next";
import { initReactI18next } from "react-i18next";
import {
  DefaultNamespace,
  FallbackLanguage,
  type SupportedLanguage,
} from "@/lib/constants/i18n.constants";
import { i18nResources } from "@/lib/i18n/resources";

export const getClientI18n = (language: SupportedLanguage): i18n => {
  if (!i18next.isInitialized) {
    void i18next.use(initReactI18next).init({
      lng: language,
      fallbackLng: FallbackLanguage,
      defaultNS: DefaultNamespace,
      resources: i18nResources,
      interpolation: { escapeValue: false },
      react: { useSuspense: false },
    });
  }
  return i18next;
};
