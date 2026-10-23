export const LOCALES = ['en', 'id'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_STORAGE_KEY = 'portfolio-locale';

export function isLocale(value: string | null | undefined): value is Locale {
  return value === 'en' || value === 'id';
}
