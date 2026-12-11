import en from "@/data/i18n/en.json";
import hi from "@/data/i18n/hi.json";

export const locales = ["en", "hi"] as const;
export type Locale = (typeof locales)[number];

export type Dictionary = typeof en;

export function isValidLocale(lang: string): lang is Locale {
  return lang === "en" || lang === "hi";
}

export function getDictionary(lang: Locale): Dictionary {
  return lang === "hi" ? hi : en;
}

export function pickText(
  text: { en: string; hi?: string } | undefined,
  lang: Locale
): string {
  if (!text) return "";
  if (lang === "hi") {
    return text.hi && text.hi.trim().length > 0 ? text.hi : text.en;
  }
  return text.en;
}
