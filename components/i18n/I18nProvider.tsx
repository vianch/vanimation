"use client";

import type { ReactElement, ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
import { FallbackLanguage } from "@/lib/constants/i18n.constants";
import { getClientI18n } from "@/lib/i18n/client";

type I18nProviderProps = { readonly children: ReactNode };

export const I18nProvider = ({ children }: I18nProviderProps): ReactElement => {
  const instance = getClientI18n(FallbackLanguage);
  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
};
