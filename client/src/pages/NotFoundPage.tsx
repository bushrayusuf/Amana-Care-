import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { SeoHead } from '../components/SeoHead.js';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Amana Care"
        description="The page you requested could not be found."
        path="/404"
        noindex
      />

      <section className="bg-cream pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <span className="section-pill-light">PAGE NOT FOUND</span>
          <h1 className="mt-5 font-[var(--font-display)] text-[clamp(2rem,4vw,3rem)] font-semibold text-plum">
            We could not find that page.
          </h1>
          <p className="mt-4 text-base text-plum-muted sm:text-lg">
            The link may be outdated or mistyped. You can return to our home page or send an enquiry
            to our team.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-plum px-6 py-3 text-base font-semibold text-cream hover:bg-plum/90"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center rounded-full border border-plum/25 bg-white px-6 py-3 text-base font-semibold text-plum hover:bg-peach"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
