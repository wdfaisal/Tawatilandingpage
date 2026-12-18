import type { Locale } from "./types";
import { ar } from "./dictionaries/ar";
import { en } from "./dictionaries/en";

export const locales: Locale[] = ["ar", "en"];
export const defaultLocale: Locale = "ar";

export const dictionaries = { ar, en } as const;

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}

/** Route prefix for a locale (Arabic is served from `/`, English from `/en`). */
export function localePath(locale: Locale, path = "/") {
  if (locale === "ar") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

export function isLocale(value: string): value is Locale {
  return value === "ar" || value === "en";
}
