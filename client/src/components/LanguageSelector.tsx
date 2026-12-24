import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../i18n/config.js';
import { useLanguage } from '../i18n/useLanguage.js';
import type { LanguageCode } from '../i18n/types.js';

interface LanguageSelectorProps {
  compact?: boolean;
}

export function LanguageSelector({ compact = false }: LanguageSelectorProps) {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const currentOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) ?? LANGUAGE_OPTIONS[0]!;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (code: LanguageCode) => {
    setLanguage(code);
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`${t.languageSelector.selectAriaLabel}: ${currentOption.nativeName}`}
        data-testid={compact ? 'lang-selector-mobile' : 'lang-selector-desktop'}
        className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-cream/25 bg-cream/10 text-sm font-semibold text-cream transition-colors hover:bg-cream/20 ${
          compact ? 'px-2.5 py-1.5' : 'px-3.5 py-2'
        }`}
      >
        <Globe className="h-4 w-4 shrink-0 text-yellow" aria-hidden="true" />
        <span className="whitespace-nowrap">
          {compact ? currentOption.shortLabel : currentOption.nativeName}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-label={t.languageSelector.selectAriaLabel}
          className="absolute end-0 top-full z-[60] mt-2 w-44 overflow-hidden rounded-2xl border border-plum/15 bg-cream p-1.5 text-plum shadow-xl"
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const isSelected = option.code === language;
            return (
              <li key={option.code} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => handleSelect(option.code)}
                  dir={option.dir}
                  lang={option.code}
                  className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-start text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'bg-plum text-yellow'
                      : 'text-plum hover:bg-peach'
                  }`}
                >
                  <span>{option.nativeName}</span>
                  {isSelected && (
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
