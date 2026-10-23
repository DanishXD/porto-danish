import { en, type Dictionary } from './en';
import { id } from './id';
import type { Locale } from './types';

const dictionaries: Record<Locale, Dictionary> = { en, id };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export { dictionaries };
