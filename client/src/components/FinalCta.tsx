import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { siteConfig } from '../config/siteConfig.js';
import { Reveal } from './Reveal.js';

export function FinalCta() {
  return (
    <section className="bg-cream py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div
            data-surface="dark"
            className="on-dark relative overflow-hidden rounded-[28px] bg-plum px-6 py-12 text-center text-cream shadow-soft sm:px-12 sm:py-16"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-pink/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-orange/20 blur-3xl"
            />

            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-[var(--font-display)] text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-tight text-cream">
                A little closer, even when you are far away.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-on-plum-muted sm:text-lg">
                Your parents have spent years being there for you. Now, when distance makes it
                difficult for you to be there every day, let us help bridge that gap.
              </p>

              <div className="mt-8 flex justify-center">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] items-center gap-3 rounded-full bg-yellow px-6 py-3 text-base font-semibold text-plum shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-yellow/90"
                >
                  <span>Talk to Our Team</span>
                  <span
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-plum text-yellow"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>

              <p className="mt-6 font-[var(--font-display)] text-base italic text-pink">
                {siteConfig.tagline}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
