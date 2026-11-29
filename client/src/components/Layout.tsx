import { useEffect, useState, type ReactNode } from 'react';
import { ArrowUp } from 'lucide-react';
import { Footer } from './Footer.js';
import { Navbar } from './Navbar.js';
import { ScrollManager } from './ScrollManager.js';

interface LayoutProps {
  children: ReactNode;
  hasDarkHero?: boolean;
}

export function Layout({ children, hasDarkHero = true }: LayoutProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 640);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-cream text-plum">
      <ScrollManager />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-yellow focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-plum focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar hasDarkHero={hasDarkHero} />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      <Footer />

      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-4 right-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 bg-plum text-yellow shadow-lg transition-transform hover:-translate-y-0.5 sm:bottom-6 sm:right-6"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
