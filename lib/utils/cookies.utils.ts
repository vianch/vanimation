import { CookieMaxAgeYearSeconds } from "@/lib/constants/cookies.constants";

export const writePersistentCookie = (name: string, value: string): void => {
  if (typeof document === "undefined") {
    return;
  }
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${CookieMaxAgeYearSeconds}; SameSite=Lax`;
};
