import { useCallback, useEffect, useState, type ReactNode } from 'react';
import {
  DICTIONARIES,
  LANGUAGE_STORAGE_KEY,
  isSupportedLanguage,
} from './config.js';
import { LanguageContext } from './useLanguage.js';
import type { LanguageCode } from './types.js';

function readInitialLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'en';
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (isSupportedLanguage(stored)) return stored;
  } catch {
    // Ignore storage restriction errors (private browsing / sandbox)
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(readInitialLanguage);

  const dir: 'ltr' | 'rtl' = language === 'ur' ? 'rtl' : 'ltr';
  const isRtl = dir === 'rtl';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors
    }
  }, [language, dir]);

  const setLanguage = useCallback((nextLang: LanguageCode) => {
    setLanguageState(nextLang);
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        language,
        dir,
        isRtl,
        setLanguage,
        t: DICTIONARIES[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
