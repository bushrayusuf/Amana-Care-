import { HeartHandshake } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage.js';

interface BrandLogoProps {
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Single replaceable brand logo component.
 * Uses a non-clinical HeartHandshake icon rather than the medical pulse icon
 * in the design PDF (recorded as a non-medical positioning deviation).
 */
export function BrandLogo({ tone = 'dark', className = '' }: BrandLogoProps) {
  const { t } = useLanguage();
  const isDark = tone === 'dark';

  return (
    <span className={`inline-flex items-center gap-2 select-none sm:gap-2.5 ${className}`}>
      <span
        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full sm:h-9 sm:w-9 ${
          isDark ? 'bg-yellow text-plum' : 'bg-plum text-yellow'
        }`}
        aria-hidden="true"
      >
        <HeartHandshake className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.1} />
      </span>
      <span
        className={`font-[var(--font-display)] text-lg font-semibold tracking-tight whitespace-nowrap sm:text-xl ${
          isDark ? 'text-cream' : 'text-plum'
        }`}
      >
        {t.meta.brandName}
      </span>
    </span>
  );
}
