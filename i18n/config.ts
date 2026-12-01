import type messages from "../messages/en.json";

export const locales = ["ru", "en", "tg"] as const;
export type SiteLocale = (typeof locales)[number];

export const defaultLocale = "en";
export const localeCookie = "portfolio-locale";

export const languageLabels = {
  ru: { short: "RU", name: "Русский" },
  en: { short: "EN", name: "English" },
  tg: { short: "TJ", name: "Тоҷикӣ" },
} satisfies Record<SiteLocale, { short: string; name: string }>;

export const cvFiles = {
  ru: "riead-cv-ru.txt",
  en: "riead-cv.txt",
  tg: "riead-cv-tj.txt",
} satisfies Record<SiteLocale, string>;

declare module "next-intl" {
  interface AppConfig {
    Locale: SiteLocale;
    Messages: typeof messages;
  }
}
