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
import {
  ABOUT_PROMISES,
  PROVIDED_SERVICES_LIST,
  TRUST_MEASURES,
} from '../config/claims.js';

const PROMISE_TONES: Record<'pink' | 'yellow' | 'peach' | 'lime', string> = {
  pink: 'bg-pink',
  yellow: 'bg-yellow',
  peach: 'bg-peach',
  lime: 'bg-lime',
};

export function AboutPage() {
  const aboutTrustMeasures = TRUST_MEASURES.filter((item) => item.showOnAbout);

  return (
    <>
      <SeoHead
        title="About Amana Care | Non-Medical Elder Support in Aligarh"
        description="Learn why Amana Care exists: a local, non-medical elder support service bridging the distance for families whose parents live in Aligarh."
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
              <span className="section-pill-dark">ABOUT US</span>
              <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.1] text-cream">
                We don&apos;t replace your presence. We help bridge the distance.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-on-plum-muted sm:text-lg">
                Amana Care is a local, non-medical elder support service for families whose elderly
                parents live in Aligarh.
              </p>
            </div>

            <div className="lg:col-span-6">
              <BrandImagePlaceholder
                slot="about-hero"
                alt="A uniformed attendant handing a small organizer to an older man seated on a living room sofa with family."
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
                  alt="An older couple on a living room sofa smiling and waving during a video call with their adult son."
                />
              </div>

              <div className="lg:col-span-7">
                <span className="section-pill-light">OUR STORY</span>
                <h2 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
                  When your parents live in India and you live miles away…
                </h2>
                <p className="mt-4 text-base leading-relaxed text-plum-muted sm:text-lg">
                  …even a small unexpected situation can become a major worry. Who checks on them?
                  Who helps when they need to visit a doctor? Who notices when something is not
                  right? And who can be physically present when you cannot?
                </p>
                <p className="mt-4 text-base leading-relaxed text-plum-muted sm:text-lg">
                  Amana Care is designed to bridge that distance. We act as a bridge between parents
                  and their children, providing a dependable local presence — through regular
                  visits, wellbeing checks, practical assistance and emergency coordination.
                </p>

                <div className="mt-6 rounded-[20px] border border-plum/10 bg-peach p-5 shadow-xs">
                  <p className="font-[var(--font-display)] text-lg font-medium text-plum">
                    Your parents have spent years being there for you. Now, let us help bridge that
                    gap.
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
            <span className="section-pill-light">WHAT WE STAND FOR</span>
            <h2 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
              Four promises behind every visit.
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ABOUT_PROMISES.map((promise) => (
                <article
                  key={promise.title}
                  className={`card-rounded border border-plum/10 p-6 shadow-xs ${PROMISE_TONES[promise.tone]}`}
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
                  What Amana Care provides.
                </h2>

                <ul className="mt-6 space-y-3">
                  {PROVIDED_SERVICES_LIST.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base text-cream">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-yellow"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-sm font-semibold text-pink">Services vary by plan.</p>
              </div>

              <div className="lg:col-span-5">
                <BrandImagePlaceholder
                  slot="about-provides"
                  alt="An attendant checking a senior gentleman's blood pressure with a digital monitor while his wife looks on calmly."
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
              <span className="section-pill-light">BE CLEAR ON WHAT WE ARE</span>
              <h2 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
                Non-medical, by design.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-plum-muted sm:text-lg">
                Amana Care does not provide nursing treatment, injections or medical procedures, and
                does not offer live-in or overnight caregiving. We offer a 24x7 emergency
                coordination provision, and regular visits according to your selected plan. Where
                medical care is needed, we coordinate with qualified professionals.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {aboutTrustMeasures.map((measure, idx) => {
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
                      {measure.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-plum-muted">
                      {measure.description}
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
