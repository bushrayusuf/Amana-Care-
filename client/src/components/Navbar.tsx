import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { useLanguage } from '../i18n/useLanguage.js';
import { BrandLogo } from './BrandLogo.js';
import { LanguageSelector } from './LanguageSelector.js';

interface NavbarProps {
  hasDarkHero?: boolean;
}

export function Navbar({ hasDarkHero = true }: NavbarProps) {
  const { t, dir, isRtl } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1100) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const focusTimer = window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          setIsOpen(false);
        }
      };
      window.addEventListener('keydown', handleKeyDown);

      return () => {
        window.clearTimeout(focusTimer);
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = prevOverflow;
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
    return undefined;
  }, [isOpen]);

  const useSolidHeader = !hasDarkHero || isScrolled || isOpen;

  const isHomeActive = location.pathname === '/' && !location.hash;
  const isAboutActive = location.pathname === '/about';
  const isServicesActive = location.pathname === '/' && location.hash === '#services';
  const isPlansActive = location.pathname === '/' && location.hash === '#plans';
  const isFaqActive = location.pathname === '/' && location.hash === '#faq';
  const isContactActive = location.pathname === '/contact';

  const navLinkClass = (active: boolean) =>
    `inline-flex min-h-[44px] items-center rounded-full px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
      active
        ? 'bg-cream/15 text-yellow'
        : 'text-cream/90 hover:bg-cream/10 hover:text-cream'
    }`;

  const drawerLinkClass = (active: boolean) =>
    `flex min-h-[52px] items-center gap-3 rounded-2xl px-4 py-3 text-base font-semibold transition-colors ${
      active ? 'bg-yellow/15 text-yellow' : 'text-cream hover:bg-white/10'
    }`;

  const drawerEdgeClass = isRtl ? 'left-0' : 'right-0';
  const drawerHiddenX = isRtl ? '-100%' : '100%';

  return (
    <>
      <header
        data-surface="dark"
        className={`on-dark fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          useSolidHeader
            ? 'border-b border-cream/10 bg-plum shadow-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Desktop 3-column centered-logo layout (1100px+) */}
          <nav
            aria-label={t.nav.primaryNavAria}
            className="hidden w-full items-center justify-between min-[1100px]:grid min-[1100px]:grid-cols-[1fr_auto_1fr]"
          >
            <div className="flex items-center gap-2 justify-self-start">
              <Link
                to="/"
                aria-current={isHomeActive ? 'page' : undefined}
                className={navLinkClass(isHomeActive)}
              >
                {t.nav.home}
              </Link>
              <Link
                to="/about"
                aria-current={isAboutActive ? 'page' : undefined}
                className={navLinkClass(isAboutActive)}
              >
                {t.nav.about}
              </Link>
            </div>

            <Link
              to="/"
              className="justify-self-center rounded-full px-2 py-1"
              aria-label={t.nav.homeAriaLabel}
            >
              <BrandLogo tone="dark" />
            </Link>

            <div className="flex items-center gap-2 justify-self-end">
              <Link
                to="/#services"
                aria-current={isServicesActive ? 'true' : undefined}
                className={navLinkClass(isServicesActive)}
              >
                {t.nav.services}
              </Link>
              <Link
                to="/contact"
                aria-current={isContactActive ? 'page' : undefined}
                className={navLinkClass(isContactActive)}
              >
                {t.nav.contact}
              </Link>
              <LanguageSelector />
              <Link
                to="/contact"
                className="ms-1 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-yellow px-4 py-2 text-sm font-semibold whitespace-nowrap text-plum shadow-xs transition-transform hover:-translate-y-0.5 hover:bg-yellow/90"
              >
                <span>{t.nav.talkToTeam}</span>
                <span
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-plum text-yellow"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </span>
              </Link>
            </div>
          </nav>

          {/* Mobile & Tablet bar (< 1100px) */}
          <div className="flex w-full items-center justify-between gap-2 min-[1100px]:hidden">
            <Link to="/" className="shrink-0 rounded-full py-1" aria-label={t.nav.homeAriaLabel}>
              <BrandLogo tone="dark" />
            </Link>

            <div className="flex shrink-0 items-center gap-2">
              <LanguageSelector compact />
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-expanded={isOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={t.nav.openMenuAria}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 bg-cream/10 text-cream transition-colors hover:bg-cream/20"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Side Drawer — rendered via portal so it's outside <header> and always on top */}
      {createPortal(
        <AnimatePresence>
          {isOpen && (
            <>
              <motion.div
                key="backdrop"
                aria-hidden="true"
                className="fixed inset-0 z-50 bg-plum/60 min-[1100px]:hidden"
                style={{ backdropFilter: 'blur(2px)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                onClick={() => setIsOpen(false)}
              />

              <motion.div
                key="drawer"
                id="mobile-nav-drawer"
                dir={dir}
                data-surface="dark"
                role="dialog"
                aria-modal="true"
                aria-label={t.nav.mobileNavAria}
                className={`on-dark fixed ${drawerEdgeClass} top-0 z-50 flex h-[100dvh] w-[280px] max-w-[85vw] flex-col shadow-2xl min-[1100px]:hidden`}
                style={{ backgroundColor: '#27061f' }}
                initial={prefersReducedMotion ? false : { x: drawerHiddenX }}
                animate={{ x: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { x: drawerHiddenX }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.24,
                  ease: [0.32, 0.72, 0, 1],
                }}
              >
                <div
                  className="flex h-[72px] shrink-0 items-center justify-between px-4"
                  style={{ borderBottom: '1px solid rgba(251,248,241,0.12)' }}
                >
                  <Link
                    to="/"
                    onClick={() => setIsOpen(false)}
                    className="rounded-full py-1"
                    aria-label={t.nav.homeAriaLabel}
                  >
                    <BrandLogo tone="dark" />
                  </Link>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label={t.nav.closeMenuAria}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/20 bg-cream/10 text-cream transition-colors hover:bg-white/15"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav
                  aria-label={t.nav.mobileNavAria}
                  className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4"
                >
                  <Link
                    to="/"
                    onClick={() => setIsOpen(false)}
                    aria-current={isHomeActive ? 'page' : undefined}
                    className={drawerLinkClass(isHomeActive)}
                  >
                    {t.nav.home}
                  </Link>
                  <Link
                    to="/about"
                    onClick={() => setIsOpen(false)}
                    aria-current={isAboutActive ? 'page' : undefined}
                    className={drawerLinkClass(isAboutActive)}
                  >
                    {t.nav.about}
                  </Link>
                  <Link
                    to="/#services"
                    onClick={() => setIsOpen(false)}
                    aria-current={isServicesActive ? 'true' : undefined}
                    className={drawerLinkClass(isServicesActive)}
                  >
                    {t.nav.services}
                  </Link>
                  <Link
                    to="/#plans"
                    onClick={() => setIsOpen(false)}
                    aria-current={isPlansActive ? 'true' : undefined}
                    className={drawerLinkClass(isPlansActive)}
                  >
                    {t.nav.plans}
                  </Link>
                  <Link
                    to="/#faq"
                    onClick={() => setIsOpen(false)}
                    aria-current={isFaqActive ? 'true' : undefined}
                    className={drawerLinkClass(isFaqActive)}
                  >
                    {t.nav.faq}
                  </Link>
                  <Link
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    aria-current={isContactActive ? 'page' : undefined}
                    className={drawerLinkClass(isContactActive)}
                  >
                    {t.nav.contact}
                  </Link>

                  <div
                    className="mt-auto pt-4"
                    style={{ borderTop: '1px solid rgba(251,248,241,0.12)' }}
                  >
                    <Link
                      to="/contact"
                      onClick={() => setIsOpen(false)}
                      className="flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-yellow px-5 py-3 text-base font-semibold text-plum"
                    >
                      <span>{t.nav.talkToTeam}</span>
                      <span
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-plum text-yellow"
                        aria-hidden="true"
                      >
                        <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                      </span>
                    </Link>
                  </div>
                </nav>
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
