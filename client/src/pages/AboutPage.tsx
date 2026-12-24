import {
  CheckCircle2,
  MapPin,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { BrandImagePlaceholder } from '../components/BrandImagePlaceholder.js';
import { FinalCta } from '../components/FinalCta.js';
import { Reveal } from '../components/Reveal.js';
import { SeoHead } from '../components/SeoHead.js';
import { TornEdge } from '../components/TornEdge.js';
import { TRUST_MEASURES } from '../config/claims.js';
import { useLanguage } from '../i18n/useLanguage.js';

const PROMISE_TONES = ['bg-pink', 'bg-yellow', 'bg-peach', 'bg-lime'] as const;

export function AboutPage() {
  const { t } = useLanguage();
  const aboutTrustMeasures = TRUST_MEASURES.filter((item) => item.showOnAbout);

  return (
    <>
      <SeoHead
        title={t.about.seoTitle}
        description={t.about.seoDescription}
        path="/about"
      />

      {/* 1. Plum hero */}
      <section
        data-surface="dark"
        className="on-dark bg-plum pt-28 pb-12 text-cream sm:pt-32 sm:pb-16 lg:pt-36"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="section-pill-dark">{t.about.hero.pill}</span>
              <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.12] text-cream">
                {t.about.hero.heading}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-on-plum-muted sm:text-lg">
                {t.about.hero.subtitle}
              </p>
            </div>

            <div className="lg:col-span-6">
              <BrandImagePlaceholder
                slot="about-hero"
                alt={t.about.hero.imageAlt}
                withHeroScrim
              />
            </div>
          </div>
        </div>
      </section>

      <TornEdge fill="#FBF8F1" direction="top" className="bg-plum" />

      {/* 2. OUR STORY */}
      <section className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <BrandImagePlaceholder
                  slot="about-story"
                  alt={t.about.story.imageAlt}
                />
              </div>

              <div className="lg:col-span-7">
                <span className="section-pill-light">{t.about.story.pill}</span>
                <h2 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
                  {t.about.story.heading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-plum-muted sm:text-lg">
                  {t.about.story.p1}
                </p>
                <p className="mt-4 text-base leading-relaxed text-plum-muted sm:text-lg">
                  {t.about.story.p2}
                </p>

                <div className="mt-6 rounded-[20px] border border-plum/10 bg-peach p-5 shadow-xs">
                  <p className="font-[var(--font-display)] text-lg font-medium text-plum">
                    {t.about.story.callout}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. WHAT WE STAND FOR (1 col phones, 2x2 tablets) */}
      <section className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="section-pill-light">{t.about.standFor.pill}</span>
            <h2 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
              {t.about.standFor.heading}
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.about.standFor.promises.map((promise, idx) => (
                <article
                  key={promise.title}
                  className={`card-rounded border border-plum/10 p-6 shadow-xs ${PROMISE_TONES[idx % PROMISE_TONES.length]}`}
                >
                  <h3 className="font-[var(--font-display)] text-2xl font-semibold text-plum">
                    {promise.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-plum/90">
                    {promise.description}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Plum section: What Amana Care provides */}
      <TornEdge fill="#3D0F2F" direction="top" className="bg-cream" />
      <section data-surface="dark" className="on-dark bg-plum py-14 text-cream sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-cream">
                  {t.about.provides.heading}
                </h2>

                <ul className="mt-6 space-y-3">
                  {t.home.whatIs.providedList.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base text-cream">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-yellow"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-sm font-semibold text-pink">
                  {t.about.provides.varyNote}
                </p>
              </div>

              <div className="lg:col-span-5">
                <BrandImagePlaceholder
                  slot="about-provides"
                  alt={t.about.provides.imageAlt}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <TornEdge fill="#3D0F2F" direction="bottom" className="bg-cream" />

      {/* 5. BE CLEAR ON WHAT WE ARE */}
      <section className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <span className="section-pill-light">{t.about.boundary.pill}</span>
              <h2 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
                {t.about.boundary.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-plum-muted sm:text-lg">
                {t.about.boundary.description}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {aboutTrustMeasures.map((measure, idx) => {
                const localized = t.home.trustSection.items[measure.id];
                const icons = [ShieldCheck, UserCheck, MapPin, Users];
                const Icon = icons[idx % icons.length] ?? ShieldCheck;
                return (
                  <article
                    key={measure.id}
                    className="card-rounded border border-plum/10 bg-white p-6 shadow-xs"
                  >
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-lime text-plum"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-[var(--font-display)] text-xl font-semibold text-plum">
                      {localized?.title ?? measure.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-plum-muted">
                      {localized?.description ?? measure.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Final CTA */}
      <FinalCta />
    </>
  );
}
