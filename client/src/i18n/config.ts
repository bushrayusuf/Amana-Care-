import { en } from './locales/en.js';
import { hi } from './locales/hi.js';
import { ur } from './locales/ur.js';
import type { LanguageCode, LanguageOption, TranslationDictionary } from './types.js';

export const LANGUAGE_STORAGE_KEY = 'amana-care-language';

export const LANGUAGE_OPTIONS: readonly LanguageOption[] = [
  {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    shortLabel: 'EN',
    dir: 'ltr',
  },
  {
    code: 'hi',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    shortLabel: 'हिन्दी',
    dir: 'ltr',
  },
  {
    code: 'ur',
    nativeName: 'اردو',
    englishName: 'Urdu',
    shortLabel: 'اردو',
    dir: 'rtl',
  },
];

export const DICTIONARIES: Record<LanguageCode, TranslationDictionary> = {
  en,
  hi,
  ur,
};

export function isSupportedLanguage(raw: string | null | undefined): raw is LanguageCode {
  return raw === 'en' || raw === 'hi' || raw === 'ur';
}
