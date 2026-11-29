import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  HeartHandshake,
  HelpCircle,
  MapPin,
  Minus,
  PhoneCall,
  Plus,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import { Link } from 'react-router';
import { BrandImagePlaceholder } from '../components/BrandImagePlaceholder.js';
import { FinalCta } from '../components/FinalCta.js';
import { Reveal } from '../components/Reveal.js';
import { SeoHead } from '../components/SeoHead.js';
import { TornEdge } from '../components/TornEdge.js';
import {
  DISTANCE_CHECKLIST,
  FAQ_ITEMS,
  NON_MEDICAL_EMERGENCY_DISCLAIMER,
  PROVIDED_SERVICES_LIST,
  SAMPLE_COLLECTION_FREE_ITEMS,
  SAMPLE_COLLECTION_STEPS,
  SERVICES,
  STATS_ITEMS,
  TRUST_MEASURES,
  WORRY_CARDS,
  type ServiceCardTone,
} from '../config/claims.js';
import {
  COMPARISON_ROWS,
  PLANS,
  type ComparisonCellValue,
  type PlanCardTone,
} from '../config/plans.js';
import { siteConfig } from '../config/siteConfig.js';

const SERVICE_TONE_CLASSES: Record<ServiceCardTone, string> = {
  pink: 'bg-pink text-plum',
  yellow: 'bg-yellow text-plum',
  peach: 'bg-peach text-plum',
  lime: 'bg-lime text-plum',
};

const PLAN_TONE_CLASSES: Record<
  PlanCardTone,
  { card: string; badge: string; button: string; divider: string }
> = {
  pink: {
    card: 'bg-pink text-plum border-plum/10',
    badge: 'bg-white/75 text-plum',
    button: 'bg-plum text-cream hover:bg-plum/90',
    divider: 'border-plum/15',
  },
  peach: {
    card: 'bg-peach text-plum border-plum/10',
    badge: 'bg-white/75 text-plum',
    button: 'bg-plum text-cream hover:bg-plum/90',
    divider: 'border-plum/15',
  },
  lime: {
    card: 'bg-lime text-plum border-plum/10',
    badge: 'bg-white/75 text-plum',
    button: 'bg-plum text-cream hover:bg-plum/90',
    divider: 'border-plum/15',
  },
  yellow: {
    card: 'bg-yellow text-plum border-plum/10',
    badge: 'bg-white/80 text-plum',
    button: 'bg-plum text-cream hover:bg-plum/90',
    divider: 'border-plum/15',
  },
  plum: {
    card: 'bg-plum text-cream border-cream/15 on-dark',
    badge: 'bg-cream/15 text-yellow',
    button: 'bg-yellow text-plum hover:bg-yellow/90',
    divider: 'border-cream/15',
  },
};

function ComparisonCell({ value }: { value: ComparisonCellValue }) {
  if (value === '✓') {
    return (
      <span className="inline-flex items-center justify-center">
        <span
          aria-hidden="true"
          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-lime text-plum"
        >
          <Check className="h-3.5 w-3.5" strokeWidth={2.8} />
        </span>
        <span className="sr-only">Included</span>
      </span>
    );
  }
  if (value === '—') {
    return (
      <span className="inline-flex items-center justify-center text-plum-muted">
        <Minus aria-hidden="true" className="h-4 w-4" />
        <span className="sr-only">Not listed</span>
      </span>
    );
  }
  return <span className="text-sm font-medium text-plum">{value}</span>;
}

export function HomePage() {
  const [expandedServices, setExpandedServices] = useState<Record<string, boolean>>({});
  // Set-based toggle: only the clicked plan slug is in the set → others stay closed
  const [expandedPlanSlugs, setExpandedPlanSlugs] = useState<Set<string>>(new Set());
  const [comparisonOpen, setComparisonOpen] = useState(true);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleService = (anchorId: string) => {
    setExpandedServices((prev) => ({ ...prev, [anchorId]: !prev[anchorId] }));
  };

  const togglePlan = (slug: string) => {
    setExpandedPlanSlugs((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) {
        next.delete(slug);
      } else {
        next.add(slug);
      }
      return next;
    });
  };

  const openAndScrollToComparison = () => {
    setComparisonOpen(true);
    window.setTimeout(() => {
      document.getElementById('compare-plans')?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  return (
    <>
      <SeoHead
        title="Amana Care | Non-Medical Elder Support in Aligarh"
        description="Local, non-medical elder support in Aligarh for families living far away. Regular home visits, wellbeing checks, medicine reminders, sample collection coordination and 24x7 emergency coordination."
        path="/"
      />

      {/* A. HERO (never starts hidden) */}
      <section
        data-surface="dark"
        className="on-dark relative overflow-hidden bg-plum pt-28 pb-12 text-cream sm:pt-32 sm:pb-16 lg:pt-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-pink/15 blur-3xl"
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="section-pill-dark">Aligarh · Non-medical elder support</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange/15 text-orange"
                  title="Decorative accent"
                >
                  <Plus className="h-5 w-5" strokeWidth={2.75} />
                </span>
              </div>

              <h1 className="max-w-[18ch] font-[var(--font-display)] text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-[1.08] tracking-tight text-cream">
                Because being far away should never mean being{' '}
                <span className="font-display-italic text-pink">helpless.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-on-plum-muted sm:text-lg">
                Your family. Your parents. Our local presence. Non-medical elder support in
                Aligarh — regular visits, wellbeing checks, practical help and emergency
                coordination.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#services"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-yellow px-6 py-3 text-base font-semibold text-plum shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-yellow/90"
                >
                  Explore Our Services
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] items-center gap-3 rounded-full border border-cream/35 bg-cream/10 px-6 py-3 text-base font-semibold text-cream transition-colors hover:bg-cream/20"
                >
                  <span>Talk to Our Team</span>
                  <span
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-yellow text-plum"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <BrandImagePlaceholder
                slot="home-hero"
                alt="Placeholder for warm elder support visit in Aligarh"
                withHeroScrim
              />
            </div>
          </div>
        </div>
      </section>

      <TornEdge fill="#FBF8F1" direction="top" className="bg-plum" />

      {/* B. THE DISTANCE IS REAL */}
      <section className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <span className="section-pill-light">THE DISTANCE IS REAL</span>
                <h2 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
                  Your concern is even bigger.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-plum-muted sm:text-lg">
                  A phone call can tell you that everything is fine. But sometimes, you need
                  someone who can actually be there.
                </p>

                <ul className="mt-6 space-y-3.5">
                  {DISTANCE_CHECKLIST.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-rose-stroke"
                        aria-hidden="true"
                      />
                      <span className="text-base text-plum">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 rounded-[20px] border border-plum/10 bg-peach p-5 shadow-xs">
                  <p className="font-[var(--font-display)] text-lg font-medium leading-snug text-plum">
                    You cannot always be physically present. But you can make sure someone local is
                    there to support them.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <BrandImagePlaceholder
                  slot="distance"
                  alt="Placeholder representing families staying connected across Dubai, London, Toronto, Delhi and Aligarh"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* C. WHAT IS AMANA CARE? */}
      <section className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="order-2 lg:order-1 lg:col-span-6">
                <BrandImagePlaceholder
                  slot="family"
                  alt="Placeholder showing calm everyday support for elderly parents at home"
                />
              </div>

              <div className="order-1 lg:order-2 lg:col-span-6">
                <span className="section-pill-light">WHAT IS AMANA CARE?</span>
                <h2 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
                  Amana Care is a bridge between parents and the children who love them.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-plum-muted sm:text-lg">
                  A local, non-medical elder support service for families whose elderly parents live
                  in Aligarh. We don&apos;t replace your presence — we help bridge the distance.
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PROVIDED_SERVICES_LIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl bg-white/80 p-3 text-sm font-medium text-plum shadow-2xs ring-1 ring-plum/8"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-rose-stroke"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-sm font-semibold text-plum-muted">
                  Services vary by plan.
                </p>

                <div className="mt-6">
                  <Link
                    to="/about"
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-plum px-6 py-3 text-base font-semibold text-cream transition-colors hover:bg-plum/90"
                  >
                    <span>About Amana Care</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* D. WHAT WE DO (#services) */}
      <section id="services" className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="section-pill-light">WHAT WE DO</span>
              <h2 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
                More than a visit. A reassuring connection.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => {
                const isExpanded = Boolean(expandedServices[service.anchorId]);
                const panelId = `service-panel-${service.anchorId}`;
                return (
                  <article
                    key={service.anchorId}
                    id={service.anchorId}
                    className={`card-rounded flex flex-col justify-between border border-plum/10 p-6 shadow-soft ${SERVICE_TONE_CLASSES[service.tone]}`}
                  >
                    <div>
                      <span className="inline-flex rounded-full bg-white/75 px-3 py-1 text-xs font-bold tracking-wider text-plum">
                        {service.number}
                      </span>
                      <h3 className="mt-4 font-[var(--font-display)] text-2xl font-semibold text-plum">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-base leading-relaxed text-plum/90">
                        {service.shortText}
                      </p>

                      {isExpanded && (
                        <div id={panelId} className="mt-4 space-y-4 border-t border-plum/15 pt-4">
                          <p className="text-sm leading-relaxed text-plum">{service.longText}</p>
                          <BrandImagePlaceholder
                            slot={service.imageSlot as Parameters<typeof BrandImagePlaceholder>[0]['slot']}
                            alt={service.imageLabel}
                          />
                        </div>
                      )}
                    </div>

                    <div className="mt-5 pt-2">
                      <button
                        type="button"
                        onClick={() => toggleService(service.anchorId)}
                        aria-expanded={isExpanded}
                        aria-controls={panelId}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-plum/25 bg-white/80 px-4 py-2 text-sm font-semibold text-plum transition-colors hover:bg-white"
                      >
                        <span>{isExpanded ? 'Show less' : 'Read more'}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[20px] border border-plum/12 bg-white/80 p-5 sm:flex-row sm:items-center">
              <div className="space-y-1 text-sm text-plum-muted">
                <p className="font-semibold text-plum">
                  Services and inclusions depend on your selected plan.
                </p>
                <p>{NON_MEDICAL_EMERGENCY_DISCLAIMER}</p>
              </div>
              <button
                type="button"
                onClick={openAndScrollToComparison}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-plum/90"
              >
                <span>See which plan includes what</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* E. OUR SERVICE PLANS (#plans) */}
      <section id="plans" className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="section-pill-light">OUR SERVICE PLANS</span>
                <h2 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
                  Choose the support that suits your family.
                </h2>
              </div>

              <button
                type="button"
                onClick={openAndScrollToComparison}
                className="inline-flex min-h-[44px] self-start rounded-full border border-plum/25 bg-white px-5 py-2.5 text-sm font-semibold text-plum transition-colors hover:bg-peach md:self-auto"
              >
                Compare all plans
              </button>
            </div>

            {/* 1 col mobile, 2 tablet, 3 lg, 5 cols only at xl (1280px+) */}
            {/* items-start: each card only takes its own natural height — expanding one never stretches others */}
            <div className="mt-10 grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {PLANS.map((plan) => {
                const styles = PLAN_TONE_CLASSES[plan.tone];
                const isExpanded = expandedPlanSlugs.has(plan.slug);
                const detailsId = `plan-details-${plan.slug}`;
                const isPlum = plan.tone === 'plum';

                return (
                  <article
                    key={plan.slug}
                    className={`card-rounded flex flex-col justify-between border p-5 shadow-soft ${styles.card}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3
                          className={`font-[var(--font-display)] text-xl font-semibold ${
                            isPlum ? 'text-cream' : 'text-plum'
                          }`}
                        >
                          {plan.name}
                        </h3>
                      </div>

                      {siteConfig.displayFlags.showPricing && (
                        <p className="mt-3 flex items-baseline gap-1">
                          <span
                            className={`font-[var(--font-display)] text-3xl font-bold ${
                              isPlum ? 'text-yellow' : 'text-plum'
                            }`}
                          >
                            {plan.price}
                          </span>
                          <span
                            className={`text-sm font-semibold ${
                              isPlum ? 'text-on-plum-muted' : 'text-plum-muted'
                            }`}
                          >
                            / {plan.billingPeriod}
                          </span>
                        </p>
                      )}

                      <p
                        className={`mt-3 text-sm leading-relaxed ${
                          isPlum ? 'text-on-plum-muted' : 'text-plum/90'
                        }`}
                      >
                        {plan.summary}
                      </p>

                      {isExpanded && (
                        <div
                          id={detailsId}
                          className={`mt-4 border-t pt-4 ${styles.divider}`}
                        >
                          {plan.featuresIntro && (
                            <p
                              className={`mb-2 text-xs font-bold uppercase tracking-wide ${
                                isPlum ? 'text-yellow' : 'text-plum'
                              }`}
                            >
                              {plan.featuresIntro}
                            </p>
                          )}
                          <ul className="space-y-2 text-sm">
                            {plan.features.map((feat) => (
                              <li key={feat} className="flex items-start gap-2">
                                <Check
                                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                                    isPlum ? 'text-yellow' : 'text-rose-stroke'
                                  }`}
                                  aria-hidden="true"
                                />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => togglePlan(plan.slug)}
                        aria-expanded={isExpanded}
                        aria-controls={detailsId}
                        className={`inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                          isPlum
                            ? 'border-cream/25 bg-cream/10 text-cream hover:bg-cream/20'
                            : 'border-plum/20 bg-white/80 text-plum hover:bg-white'
                        }`}
                      >
                        <span>{isExpanded ? 'Hide details' : 'View details'}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>

                      <Link
                        to={`/contact?plan=${plan.slug}`}
                        className={`inline-flex min-h-[44px] w-full items-center justify-center rounded-full px-4 py-2.5 text-center text-sm font-semibold transition-colors ${styles.button}`}
                      >
                        Enquire about this plan
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="mt-5 text-sm text-plum-muted">
              Service terms, limits and additional charges apply. Please contact our team for
              complete plan details.
            </p>

            {/* Comparison block */}
            <div id="compare-plans" className="mt-14">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="section-pill-light">AT A GLANCE</span>
                  <h3 className="mt-3 font-[var(--font-display)] text-[clamp(1.5rem,2.8vw,2.1rem)] font-semibold text-plum">
                    Compare plans side by side.
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setComparisonOpen((prev) => !prev)}
                  aria-expanded={comparisonOpen}
                  aria-controls="plan-comparison-content"
                  className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-plum/20 bg-white px-4 py-2 text-sm font-semibold text-plum hover:bg-peach sm:self-auto"
                >
                  <span>{comparisonOpen ? 'Collapse comparison' : 'Compare all plans'}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${comparisonOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {comparisonOpen && (
                <div id="plan-comparison-content" className="mt-6">
                  {/* Mobile stacked per-plan comparison (< 768px) */}
                  <div className="space-y-4 md:hidden">
                    {PLANS.map((plan) => (
                      <div
                        key={plan.slug}
                        className="card-rounded border border-plum/12 bg-white p-5 shadow-xs"
                      >
                        <div className="flex items-baseline justify-between border-b border-plum/10 pb-3">
                          <h4 className="font-[var(--font-display)] text-xl font-semibold text-plum">
                            {plan.name}
                          </h4>
                          {siteConfig.displayFlags.showPricing && (
                            <span className="text-sm font-bold text-plum">
                              {plan.price} / {plan.billingPeriod}
                            </span>
                          )}
                        </div>
                        <dl className="mt-3 divide-y divide-plum/8 text-sm">
                          {COMPARISON_ROWS.map((row) => (
                            <div
                              key={row.key}
                              className="flex items-center justify-between gap-4 py-2.5"
                            >
                              <dt className="text-plum-muted">{row.label}</dt>
                              <dd className="shrink-0 font-medium text-plum">
                                <ComparisonCell value={plan.comparisonCells[row.key]} />
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    ))}
                  </div>

                  {/* Desktop semantic table (>= 768px) */}
                  <div className="hidden overflow-x-auto rounded-[22px] border border-plum/12 bg-white shadow-soft md:block">
                    <table className="w-full border-collapse text-left text-sm">
                      <caption className="sr-only">
                        Side-by-side comparison of Amana Care service plans
                      </caption>
                      <thead>
                        <tr className="border-b border-plum/12 bg-peach/55">
                          <th
                            scope="col"
                            className="p-4 font-[var(--font-sans)] text-xs font-bold uppercase tracking-wider text-plum"
                          >
                            Feature
                          </th>
                          {PLANS.map((plan) => (
                            <th
                              key={plan.slug}
                              scope="col"
                              className="p-4 text-center font-[var(--font-display)] text-base font-semibold text-plum"
                            >
                              {plan.shortName}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-plum/10">
                        {COMPARISON_ROWS.map((row) => (
                          <tr key={row.key} className="hover:bg-cream/60">
                            <th
                              scope="row"
                              className="p-4 font-medium text-plum"
                            >
                              {row.label}
                            </th>
                            {PLANS.map((plan) => (
                              <td key={plan.slug} className="p-4 text-center">
                                <ComparisonCell value={plan.comparisonCells[row.key]} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <p className="mt-4 text-xs text-plum-muted">
                    Summary only. Plan inclusions and limits are as listed on each plan card above.
                  </p>
                </div>
              )}

              <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[22px] border border-plum/10 bg-peach p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="font-[var(--font-display)] text-xl font-semibold text-plum">
                    Not sure which plan fits your parents?
                  </p>
                  <p className="mt-1 text-sm text-plum-muted">
                    Tell us about them and we will suggest the right level of support — no
                    pressure, no obligation.
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 rounded-full bg-plum px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-plum/90"
                >
                  <span>Talk to Our Team</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* F. PLUM STATS BAND */}
      <TornEdge fill="#3D0F2F" direction="top" className="bg-cream" />
      <section data-surface="dark" className="on-dark bg-plum py-14 text-cream sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="font-[var(--font-display)] text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-tight text-cream">
                  Helping your parents stay safe, seen and{' '}
                  <span className="font-display-italic text-pink">cared for.</span>
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-on-plum-muted sm:text-lg">
                  At the heart of our commitment is a belief that peace of mind begins with someone
                  being there.
                </p>

                <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {STATS_ITEMS.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-[20px] border border-cream/15 bg-cream/8 p-5"
                    >
                      <dt className="text-sm font-medium text-on-plum-muted">{stat.label}</dt>
                      <dd className="mt-1 font-[var(--font-display)] text-3xl font-bold text-yellow">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-5">
                <BrandImagePlaceholder
                  slot="trust-band"
                  alt="Placeholder highlighting verified local support in Aligarh"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <TornEdge fill="#3D0F2F" direction="bottom" className="bg-cream" />

      {/* G. SAMPLE COLLECTION (#sample-collection) */}
      <section id="sample-collection" className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="section-pill-light">CARE THAT STARTS AT HOME</span>
                <h2 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
                  Home sample collection, without the travel.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-plum-muted sm:text-lg">
                  Getting a medical test done shouldn&apos;t always require an elderly parent to
                  travel. We coordinate home sample collection and delivery to the laboratory your
                  family chooses.
                </p>

                <div className="mt-7">
                  <Link
                    to="/contact"
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-plum px-6 py-3 text-base font-semibold text-cream transition-colors hover:bg-plum/90"
                  >
                    <span>Request a collection</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <BrandImagePlaceholder
                  slot="sample-collection"
                  alt="Placeholder for coordinated home diagnostic sample pickup and delivery"
                />
              </div>
            </div>

            {/* Steps block */}
            <div className="mt-12 rounded-[24px] border border-plum/10 bg-white p-6 shadow-soft sm:p-8">
              <span className="section-pill-light">HOW IT WORKS</span>
              <h3 className="mt-3 font-[var(--font-display)] text-2xl font-semibold text-plum">
                Five simple steps, from request to report.
              </h3>
              <p className="mt-2 text-base text-plum-muted">
                Amana Care coordinates home sample collection and delivery to the diagnostic
                laboratory chosen by your family.
              </p>

              <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {SAMPLE_COLLECTION_STEPS.map((step, index) => (
                  <li
                    key={step}
                    className="flex flex-col gap-2 rounded-2xl bg-cream p-4 ring-1 ring-plum/10"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-plum text-xs font-bold text-yellow">
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium text-plum">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Two stacked-on-mobile cards (Free vs Please note) */}
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="card-rounded border border-plum/10 bg-lime p-6 shadow-xs sm:p-8">
                <span className="section-pill-light">WHAT IS FREE?</span>
                <h3 className="mt-4 font-[var(--font-display)] text-2xl font-semibold text-plum">
                  Coordination, delivery and reports — at no charge.
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {SAMPLE_COLLECTION_FREE_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-base text-plum">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-plum"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-rounded border border-plum/10 bg-pink p-6 shadow-xs sm:p-8">
                <span className="section-pill-light">PLEASE NOTE</span>
                <h3 className="mt-4 font-[var(--font-display)] text-2xl font-semibold text-plum">
                  Lab charges are paid separately.
                </h3>
                <p className="mt-4 text-base leading-relaxed text-plum">
                  Laboratory test charges are paid separately by the client directly to the
                  laboratory. You choose the lab — we simply make sure the sample gets there and
                  the report comes back.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* H. TRUST (#trust) */}
      <section id="trust" className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="section-pill-light">TRUST IS EARNED</span>
              <h2 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
                Inviting someone into your parents&apos; home deserves confidence.
              </h2>
              <p className="mt-3 text-base text-plum-muted sm:text-lg">
                We understand that. These are our trust measures.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TRUST_MEASURES.map((measure, idx) => {
                const icons = [
                  ShieldCheck,
                  UserCheck,
                  MapPin,
                  Users,
                  HeartHandshake,
                  Building2,
                ];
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

      {/* I. FAQ (#faq) */}
      <section id="faq" className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
              Questions every far-away child asks.
            </h2>

            {/* Worry cards with simple Lucide icons (no 'T' avatars) */}
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {WORRY_CARDS.map((card, index) => {
                const worryIcons = [Clock, Sparkles, PhoneCall];
                const Icon = worryIcons[index] ?? HelpCircle;
                const cardBg = ['bg-peach', 'bg-pink', 'bg-lime'][index] ?? 'bg-peach';
                return (
                  <article
                    key={card.id}
                    className={`card-rounded border border-plum/10 p-6 shadow-xs ${cardBg}`}
                  >
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-plum shadow-2xs"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-plum-muted">
                      {card.tag}
                    </p>
                    <h3 className="mt-1 font-[var(--font-display)] text-xl font-semibold text-plum">
                      {card.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-plum">{card.text}</p>
                  </article>
                );
              })}
            </div>

            <div className="mt-14 max-w-3xl">
              <h3 className="font-[var(--font-display)] text-[clamp(1.5rem,2.8vw,2.1rem)] font-semibold text-plum">
                Questions families ask us.
              </h3>
              <p className="mt-2 text-base text-plum-muted">
                Straight answers about what we do — and what we don&apos;t.
              </p>

              <div className="mt-6 space-y-3">
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  const buttonId = `faq-btn-${item.id}`;
                  const panelId = `faq-panel-${item.id}`;
                  return (
                    <div
                      key={item.id}
                      className="overflow-hidden rounded-2xl border border-plum/12 bg-white shadow-2xs"
                    >
                      <h4 className="m-0 font-[var(--font-sans)]">
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                          className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-plum transition-colors hover:bg-cream/60"
                        >
                          <span>{item.question}</span>
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 text-plum transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </h4>
                      {isOpen && (
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          className="border-t border-plum/10 px-5 py-4 text-base leading-relaxed text-plum-muted"
                        >
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* J. FINAL CTA */}
      <FinalCta />
    </>
  );
}
