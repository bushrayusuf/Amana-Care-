import { siteConfig } from '../config/siteConfig.js';
import { useLanguage } from '../i18n/useLanguage.js';

export type SocialNetwork = 'facebook' | 'instagram' | 'linkedin';

export function SocialIcon({ network }: { network: SocialNetwork }) {
  if (network === 'facebook') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  if (network === 'instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

interface SocialLinksListProps {
  tone?: 'dark' | 'light';
}

export function SocialLinksList({ tone = 'dark' }: SocialLinksListProps) {
  const { t } = useLanguage();

  const items: ReadonlyArray<{
    network: SocialNetwork;
    name: string;
    ariaLabel: string;
    href: string;
  }> = [
    {
      network: 'facebook',
      name: t.footer.socialNames.facebook,
      ariaLabel: t.footer.socialAria.facebook,
      href: siteConfig.socialLinks.facebook,
    },
    {
      network: 'instagram',
      name: t.footer.socialNames.instagram,
      ariaLabel: t.footer.socialAria.instagram,
      href: siteConfig.socialLinks.instagram,
    },
    {
      network: 'linkedin',
      name: t.footer.socialNames.linkedin,
      ariaLabel: t.footer.socialAria.linkedin,
      href: siteConfig.socialLinks.linkedin,
    },
  ];

  const pillClass =
    tone === 'dark'
      ? 'border-cream/25 bg-cream/10 text-cream hover:border-yellow hover:bg-yellow hover:text-plum'
      : 'border-plum/20 bg-cream text-plum hover:border-plum hover:bg-plum hover:text-cream';

  return (
    <ul className="flex flex-wrap items-center gap-2.5">
      {items.map((item) => (
        <li key={item.network}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.ariaLabel}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors ${pillClass}`}
          >
            <SocialIcon network={item.network} />
            <span>{item.name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
