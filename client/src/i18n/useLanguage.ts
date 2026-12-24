import { createContext, useContext } from 'react';
import type { LanguageCode, TranslationDictionary } from './types.js';

export interface LanguageContextValue {
  language: LanguageCode;
  dir: 'ltr' | 'rtl';
  isRtl: boolean;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationDictionary;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
