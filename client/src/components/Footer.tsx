import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router';
import {
  getPublicEmail,
  getPublicPhone,
  siteConfig,
} from '../config/siteConfig.js';
import { BrandLogo } from './BrandLogo.js';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const phone = getPublicPhone();
  const email = getPublicEmail();
  const isDev = import.meta.env.DEV;

  return (
    <footer
      data-surface="dark"
      className="on-dark bg-plum-dark text-cream"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" aria-label="Amana Care — Home" className="inline-block rounded-full">
              <BrandLogo tone="dark" />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-on-plum-muted">
              Non-medical elder support in Aligarh — a dependable local presence for families who
              live far away.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h2 className="font-[var(--font-sans)] text-xs font-bold uppercase tracking-widest text-yellow">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="inline-flex min-h-[36px] items-center text-on-plum-muted transition-colors hover:text-cream"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="inline-flex min-h-[36px] items-center text-on-plum-muted transition-colors hover:text-cream"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[36px] items-center text-on-plum-muted transition-colors hover:text-cream"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/#plans"
                  className="inline-flex min-h-[36px] items-center text-on-plum-muted transition-colors hover:text-cream"
                >
                  Plans
                </Link>
              </li>
              <li>
                <Link
                  to="/#faq"
                  className="inline-flex min-h-[36px] items-center text-on-plum-muted transition-colors hover:text-cream"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="font-[var(--font-sans)] text-xs font-bold uppercase tracking-widest text-yellow">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/#home-visits"
                  className="inline-flex min-h-[36px] items-center text-on-plum-muted transition-colors hover:text-cream"
                >
                  Home visits
                </Link>
              </li>
              <li>
                <Link
                  to="/#medicine-reminders"
                  className="inline-flex min-h-[36px] items-center text-on-plum-muted transition-colors hover:text-cream"
                >
                  Medicine reminders
                </Link>
              </li>
              <li>
                <Link
                  to="/#emergency-coordination"
                  className="inline-flex min-h-[36px] items-center text-on-plum-muted transition-colors hover:text-cream"
                >
                  Emergency coordination
                </Link>
              </li>
              <li>
                <Link
                  to="/#sample-collection"
                  className="inline-flex min-h-[36px] items-center text-on-plum-muted transition-colors hover:text-cream"
                >
                  Home sample collection
                </Link>
              </li>
            </ul>
          </div>

          {/* Talk to us */}
          <div>
            <h2 className="font-[var(--font-sans)] text-xs font-bold uppercase tracking-widest text-yellow">
              Talk to us
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-on-plum-muted">
              {phone ? (
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-pink" aria-hidden="true" />
                  <a
                    href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                    className="hover:text-cream"
                  >
                    {phone}
                  </a>
                </li>
              ) : isDev ? (
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-pink" aria-hidden="true" />
                  <span>Phone: Not yet provided</span>
                </li>
              ) : null}

              {email ? (
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-pink" aria-hidden="true" />
                  <a href={`mailto:${email}`} className="break-all hover:text-cream">
                    {email}
                  </a>
                </li>
              ) : isDev ? (
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-pink" aria-hidden="true" />
                  <span>Email: Not yet provided</span>
                </li>
              ) : null}

              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pink" aria-hidden="true" />
                <span>{siteConfig.serviceArea}</span>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[36px] items-center font-semibold text-yellow underline-offset-4 hover:underline"
                >
                  Contact page
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream/15 pt-8 text-xs text-on-plum-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteConfig.brandName}. {siteConfig.tagline}
          </p>
          <p>Non-medical elder support · Not a nursing or emergency medical service</p>
        </div>
      </div>
    </footer>
  );
}
