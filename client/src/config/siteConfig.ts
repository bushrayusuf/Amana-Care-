export const KNOWN_PLACEHOLDER_VALUES = [
  '+91 00000 00000',
  '+910000000000',
  'hello@amanacare.in',
  'amanacare.in',
  'https://amanacare.in',
] as const;

export function isPlaceholderOrEmpty(value: string): boolean {
  const trimmed = value.trim().toLowerCase();
  if (!trimmed) return true;
  return KNOWN_PLACEHOLDER_VALUES.some(
    (placeholder) => trimmed === placeholder.toLowerCase(),
  );
}

export interface SocialLinks {
  facebook: string;
  instagram: string;
  linkedin: string;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  phone: string;
  email: string;
  serviceArea: string;
  socialLinks: SocialLinks;
  displayFlags: {
    showPricing: boolean;
    showMostChosenBadge: boolean;
  };
}

/**
 * Central business configuration containing client-approved public contact details,
 * official social profile URLs, and display flags.
 * Placeholder helpers (`KNOWN_PLACEHOLDER_VALUES`) remain active as a safeguard.
 */
export const siteConfig: SiteConfig = {
  brandName: 'Amana Care',
  tagline: "Your family's care, on your trust.",
  phone: '+91 88688 85378',
  email: 'amanacareofficial@gmail.com',
  serviceArea: 'Aligarh, Uttar Pradesh, India',
  socialLinks: {
    facebook:
      'https://www.facebook.com/people/Amana-Care/61596960520073/?rdid=9nnZTi4M4dAFKyAj&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1CVDRtVq14%2F',
    instagram:
      'https://www.instagram.com/aman.acare?utm_source=qr&cnvx=MXZsNHBkMTM3NmI3OQ%3D%3D',
    linkedin: 'https://www.linkedin.com/in/amana-care-3b3522455/',
  },
  displayFlags: {
    showPricing: true,
    showMostChosenBadge: false,
  },
};

export function getPublicPhone(): string | null {
  if (isPlaceholderOrEmpty(siteConfig.phone)) return null;
  return siteConfig.phone.trim();
}

export function getPhoneDigits(): string | null {
  const phone = getPublicPhone();
  if (!phone) return null;
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 10 ? digits : null;
}

export function getTelHref(): string | null {
  const phone = getPublicPhone();
  if (!phone) return null;
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

export function getWhatsAppUrl(message: string): string | null {
  const digits = getPhoneDigits();
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getPublicEmail(): string | null {
  if (isPlaceholderOrEmpty(siteConfig.email)) return null;
  return siteConfig.email.trim();
}
