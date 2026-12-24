import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router';
import {
  getPublicEmail,
  getPublicPhone,
  getTelHref,
} from '../config/siteConfig.js';
import { useLanguage } from '../i18n/useLanguage.js';
import { BrandLogo } from './BrandLogo.js';
import { SocialLinksList } from './SocialLinks.js';

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();
  const phone = getPublicPhone();
  const telHref = getTelHref();
  const email = getPublicEmail();
  const isDev = import.meta.env.DEV;

  const copyrightText = t.footer.copyrightTemplate
    .replace('{year}', String(currentYear))
    .replace('{brand}', t.meta.brandName)
    .replace('{tagline}', t.meta.tagline);

  return (
    <footer
      data-surface="dark"
      className="on-dark bg-plum-dark text-cream"
    >
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-28 sm:px-6 sm:pb-24 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" aria-label={t.nav.homeAriaLabel} className="inline-block rounded-full">
              <BrandLogo tone="dark" />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-on-plum-muted">
              {t.footer.brandDescription}
            </p>
            <div>
              <p className="mb-3 font-[var(--font-sans)] text-xs font-bold uppercase tracking-widest text-yellow">
                {t.footer.connectWithUs}
              </p>
              <SocialLinksList tone="dark" />
            </div>
          </div>

          {/* Explore */}
          <div>
            <h2 className="font-[var(--font-sans)] text-xs font-bold uppercase tracking-widest text-yellow">
              {t.footer.explore}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="inline-flex min-h-[36px] items-center text-on-plum-muted transition-colors hover:text-cream"
                >
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="inline-flex min-h-[36px] items-center text-on-plum-muted transition-colors hover:text-cream"
                >
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[36px] items-center text-on-plum-muted transition-colors hover:text-cream"
                >
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link
                  to="/#plans"
                  className="inline-flex min-h-[36px] items-center text-on-plum-muted transition-colors hover:text-cream"
                >
                  {t.nav.plans}
                </Link>
              </li>
              <li>
                <Link
                  to="/#faq"
                  className="inline-flex min-h-[36px] items-center text-on-plum-muted transition-colors hover:text-cream"
                >
                  {t.nav.faq}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="font-[var(--font-sans)] text-xs font-bold uppercase tracking-widest text-yellow">
              {t.footer.servicesHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/#home-visits"
                  className="inline-flex min-h-[36px] items-center text-on-plum-muted transition-colors hover:text-cream"
                >
                  {t.footer.serviceLinks.homeVisits}
                </Link>
              </li>
              <li>
                <Link
                  to="/#sample-collection"
                  className="inline-flex min-h-[36px] items-center text-on-plum-muted transition-colors hover:text-cream"
                >
                  {t.footer.serviceLinks.sampleCollection}
                </Link>
              </li>
              <li>
                <Link
                  to="/#doctor-hospital-coordination"
                  className="inline-flex min-h-[36px] items-center text-on-plum-muted transition-colors hover:text-cream"
                >
                  {t.footer.serviceLinks.doctorCoordination}
                </Link>
              </li>
              <li>
                <Link
                  to="/#emergency-coordination"
                  className="inline-flex min-h-[36px] items-center text-on-plum-muted transition-colors hover:text-cream"
                >
                  {t.footer.serviceLinks.emergencyCoordination}
                </Link>
              </li>
            </ul>
          </div>

          {/* Talk to us */}
          <div>
            <h2 className="font-[var(--font-sans)] text-xs font-bold uppercase tracking-widest text-yellow">
              {t.footer.talkToUs}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-on-plum-muted">
              {phone && telHref ? (
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-pink" aria-hidden="true" />
                  <a
                    href={telHref}
                    dir="ltr"
                    className="hover:text-cream"
                  >
                    {phone}
                  </a>
                </li>
              ) : isDev ? (
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-pink" aria-hidden="true" />
                  <span>{t.footer.phoneNotProvided}</span>
                </li>
              ) : null}

              {email ? (
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-pink" aria-hidden="true" />
                  <a
                    href={`mailto:${email}`}
                    dir="ltr"
                    className="break-all hover:text-cream"
                  >
                    {email}
                  </a>
                </li>
              ) : isDev ? (
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-pink" aria-hidden="true" />
                  <span>{t.footer.emailNotProvided}</span>
                </li>
              ) : null}

              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pink" aria-hidden="true" />
                <span>{t.meta.serviceArea}</span>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[36px] items-center font-semibold text-yellow underline-offset-4 hover:underline"
                >
                  {t.footer.contactPageLink}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream/15 pt-8 text-xs text-on-plum-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{copyrightText}</p>
          <p>{t.footer.bottomDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
