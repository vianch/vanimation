import type { Metadata } from "next";
import type { ReactElement, ReactNode } from "react";
import { Finlandica, Pixelify_Sans } from "next/font/google";
import { cookies } from "next/headers";
import { ExportProgressModal } from "@/components/export/ExportProgressModal";
import { I18nProvider } from "@/components/i18n/I18nProvider";
import { ToastViewport } from "@/components/ui/Toast/ToastViewport";
import { CookieKeys } from "@/lib/constants/cookies.constants";
import { ThemeMode } from "@/lib/constants/ui.constants";

import "./globals.css";

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-pixelify",
});

const finlandica = Finlandica({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-finlandica",
});

export const metadata: Metadata = {
  title: "vanimation",
  description: "Slice sprite sheets, build animations, export to GIF, MP4, WebM, CSS, or HTML.",
};

type RootLayoutProps = { readonly children: ReactNode };

const resolveTheme = async (): Promise<ThemeMode> => {
  const jar = await cookies();
  const raw = jar.get(CookieKeys.Theme)?.value;
  if (raw === ThemeMode.Dark) {
    return ThemeMode.Dark;
  }
  return ThemeMode.Light;
};

const RootLayout = async ({ children }: RootLayoutProps): Promise<ReactElement> => {
  const theme = await resolveTheme();
  return (
    <html
      lang="en"
      data-theme={theme}
      className={`${pixelify.variable} ${finlandica.variable}`}
      suppressHydrationWarning
    >
      <body>
        <I18nProvider>{children}</I18nProvider>
        <ExportProgressModal />
        <ToastViewport />
      </body>
    </html>
  );
};

export default RootLayout;
