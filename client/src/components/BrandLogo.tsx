import { HeartHandshake } from 'lucide-react';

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
  const isDark = tone === 'dark';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
          isDark
            ? 'bg-yellow text-plum'
            : 'bg-plum text-yellow'
        }`}
        aria-hidden="true"
      >
        <HeartHandshake className="h-5 w-5" strokeWidth={2.1} />
      </span>
      <span
        className={`font-[var(--font-display)] text-xl font-semibold tracking-tight ${
          isDark ? 'text-cream' : 'text-plum'
        }`}
      >
        Amana Care
      </span>
    </span>
  );
}
