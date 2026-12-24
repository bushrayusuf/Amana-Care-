import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { SeoHead } from '../components/SeoHead.js';
import { useLanguage } from '../i18n/useLanguage.js';

export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <>
      <SeoHead
        title={t.notFound.seoTitle}
        description={t.notFound.seoDescription}
        path="/404"
        noindex
      />

      <section className="bg-cream pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <span className="section-pill-light">{t.notFound.pill}</span>
          <h1 className="mt-5 font-[var(--font-display)] text-[clamp(2rem,4vw,3rem)] font-semibold text-plum">
            {t.notFound.heading}
          </h1>
          <p className="mt-4 text-base text-plum-muted sm:text-lg">
            {t.notFound.description}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-plum px-6 py-3 text-base font-semibold text-cream hover:bg-plum/90"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              <span>{t.notFound.backHomeBtn}</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center rounded-full border border-plum/25 bg-white px-6 py-3 text-base font-semibold text-plum hover:bg-peach"
            >
              {t.notFound.talkBtn}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
