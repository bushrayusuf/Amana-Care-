import { Phone } from 'lucide-react';
import {
  getPublicPhone,
  getTelHref,
  getWhatsAppUrl,
} from '../config/siteConfig.js';
import { useLanguage } from '../i18n/useLanguage.js';

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.156-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.063-2.516.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.328.031.531-.094.203-.141.328-.297.5-.156.172-.328.391-.469.516-.156.141-.313.297-.141.609.172.313.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.766-.891.969-1.203.203-.313.406-.25.688-.156.281.094 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

/**
 * Fixed floating WhatsApp Click-to-Chat + Call Us buttons in the bottom-right corner.
 * Reuses the verified client business number from `siteConfig` and dynamically updates
 * pre-filled WhatsApp messages and accessibility labels for the active language.
 */
export function FloatingContactButtons() {
  const { t } = useLanguage();
  const publicPhone = getPublicPhone();
  const telHref = getTelHref();
  const whatsappHref = getWhatsAppUrl(t.floatingContact.whatsappPrefillMessage);

  if (!publicPhone || !telHref || !whatsappHref) {
    return null;
  }

  const callAriaLabel = t.floatingContact.callUsAriaLabel.replace('{phone}', publicPhone);

  return (
    <div
      dir="ltr"
      aria-label="Quick contact options"
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
    >
      <a
        href={telHref}
        aria-label={callAriaLabel}
        title={`${t.floatingContact.callUsTooltip} (${publicPhone})`}
        data-testid="floating-call-btn"
        className="group inline-flex h-12 min-w-[48px] items-center justify-center gap-2 rounded-full border border-yellow/40 bg-plum px-3.5 text-sm font-semibold text-yellow shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-plum-dark focus-visible:outline-orange sm:px-4"
      >
        <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{t.floatingContact.callUsLabel}</span>
      </a>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floatingContact.whatsappAriaLabel}
        title={t.floatingContact.whatsappTooltip}
        data-testid="floating-whatsapp-btn"
        className="group inline-flex h-12 min-w-[48px] items-center justify-center gap-2 rounded-full border border-white/25 bg-[#15803D] px-3.5 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#166534] focus-visible:outline-orange sm:px-4"
      >
        <WhatsAppIcon />
        <span className="hidden sm:inline">{t.floatingContact.whatsappLabel}</span>
      </a>
    </div>
  );
}
