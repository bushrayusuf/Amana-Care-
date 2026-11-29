export const KNOWN_PLACEHOLDER_VALUES = [
  '+91 00000 00000',
  '+910000000000',
  'hello@amanacare.in',
  'amanacare.in',
] as const;

export function isPlaceholderOrEmpty(value: string): boolean {
  const trimmed = value.trim().toLowerCase();
  if (!trimmed) return true;
  return KNOWN_PLACEHOLDER_VALUES.some(
    (placeholder) =>
      trimmed === placeholder.toLowerCase() || trimmed.includes('amanacare.in'),
  );
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  phone: string;
  email: string;
  serviceArea: string;
  displayFlags: {
    showPricing: boolean;
    showMostChosenBadge: boolean;
  };
}

/**
 * Central business configuration.
 * Keep unconfirmed phone and email empty (`''`) until client confirms real values.
 * Never place `+91 00000 00000` or `hello@amanacare.in` into `tel:` or `mailto:` links.
 */
export const siteConfig: SiteConfig = {
  brandName: 'Amana Care',
  tagline: "Your family's care, on your trust.",
  phone: '',
  email: '',
  serviceArea: 'Aligarh, Uttar Pradesh, India',
  displayFlags: {
    showPricing: true,
    showMostChosenBadge: false,
  },
};

export function getPublicPhone(): string | null {
  if (isPlaceholderOrEmpty(siteConfig.phone)) return null;
  return siteConfig.phone.trim();
}

export function getPublicEmail(): string | null {
  if (isPlaceholderOrEmpty(siteConfig.email)) return null;
  return siteConfig.email.trim();
}
