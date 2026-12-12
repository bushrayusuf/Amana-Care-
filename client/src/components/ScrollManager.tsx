import { useEffect } from 'react';
import { useLocation } from 'react-router';

/**
 * Handles smooth hash scrolling (both within Home and across route transitions)
 * and resets scroll position to top on normal route navigation.
 */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

    if (hash) {
      const targetId = hash.slice(1);
      // Wait a tick so lazy-loaded routes mount their target elements.
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior, block: 'start' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash, key]);

  return null;
}
