import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CookieKeys } from "@/lib/constants/cookies.constants";
import { StorageKeys } from "@/lib/constants/storage.constants";
import {
  BackgroundMode,
  DefaultBackgroundColor,
  DefaultScale,
  MobileTab,
  PropertiesSection,
  SheetTab,
  ThemeMode,
} from "@/lib/constants/ui.constants";
import { writePersistentCookie } from "@/lib/utils/cookies.utils";
import type { UiState, UiStore } from "@/types/stores";

const initialState: UiState = {
  theme: ThemeMode.Light,
  scale: DefaultScale,
  backgroundMode: BackgroundMode.Checker,
  backgroundColor: DefaultBackgroundColor,
  activeMobileTab: MobileTab.Preview,
  expandedSections: [
    PropertiesSection.Grid,
    PropertiesSection.Timing,
    PropertiesSection.Background,
    PropertiesSection.Export,
  ],
  sheetTab: SheetTab.Preview,
};

export const useUiStore = create<UiStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      setTheme: (theme) => {
        set({ theme });
        writePersistentCookie(CookieKeys.Theme, theme);
        if (typeof document !== "undefined") {
          document.documentElement.setAttribute("data-theme", theme);
        }
      },
      toggleTheme: () =>
        get().setTheme(get().theme === ThemeMode.Dark ? ThemeMode.Light : ThemeMode.Dark),
      setScale: (scale) => set({ scale }),
      setBackgroundMode: (backgroundMode) => set({ backgroundMode }),
      setBackgroundColor: (backgroundColor) => set({ backgroundColor }),
      setMobileTab: (activeMobileTab) => set({ activeMobileTab }),
      toggleSection: (section) => {
        const expanded = get().expandedSections;
        const next = expanded.includes(section)
          ? expanded.filter((entry) => entry !== section)
          : [...expanded, section];
        set({ expandedSections: next });
      },
      setSheetTab: (sheetTab) => set({ sheetTab }),
    }),
    {
      name: StorageKeys.Ui,
      version: 1,
    },
  ),
);
