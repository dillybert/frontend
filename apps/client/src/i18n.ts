// src/i18n.ts
import { i18n } from "@lingui/core"

export const DEFAULT_LOCALE: Locale = "ru"

export type Locale = "ru" | "kk"

export async function loadLocale(locale: Locale) {
  const { messages } = await import(`./locales/${locale}/messages.mjs`)
  i18n.load(locale, messages)
  i18n.activate(locale)
  localStorage.setItem("locale", locale)
}

export function getLocale(): Locale {
  return i18n.locale as Locale
}
