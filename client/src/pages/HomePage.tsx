import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  FlaskConical,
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
import { BrandImagePlaceholder, type ImageSlotId } from '../components/BrandImagePlaceholder.js';
import { FinalCta } from '../components/FinalCta.js';
import { Reveal } from '../components/Reveal.js';
import { SeoHead } from '../components/SeoHead.js';
import { TornEdge } from '../components/TornEdge.js';
import {
  SERVICES,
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
import { useLanguage } from '../i18n/useLanguage.js';

const SERVICE_TONE_CLASSES: Record<ServiceCardTone, string> = {
  pink: 'bg-pink text-plum',
  yellow: 'bg-yellow text-plum',
  peach: 'bg-peach text-plum',
  lime: 'bg-lime text-plum',
};

const PLAN_TONE_CLASSES: Record<
  PlanCardTone,
  { card: string; badge: string; button: string; divider: string; noteBox: string }
> = {
  pink: {
    card: 'bg-pink text-plum border-plum/10',
    badge: 'bg-white/75 text-plum',
    button: 'bg-plum text-cream hover:bg-plum/90',
    divider: 'border-plum/15',
    noteBox: 'bg-white/75 border-plum/10 text-plum',
  },
  peach: {
    card: 'bg-peach text-plum border-plum/10',
    badge: 'bg-white/75 text-plum',
    button: 'bg-plum text-cream hover:bg-plum/90',
    divider: 'border-plum/15',
    noteBox: 'bg-white/80 border-plum/10 text-plum',
  },
  lime: {
    card: 'bg-lime text-plum border-plum/10',
    badge: 'bg-white/75 text-plum',
    button: 'bg-plum text-cream hover:bg-plum/90',
    divider: 'border-plum/15',
    noteBox: 'bg-white/80 border-plum/10 text-plum',
  },
  yellow: {
    card: 'bg-yellow text-plum border-plum/10',
    badge: 'bg-white/80 text-plum',
    button: 'bg-plum text-cream hover:bg-plum/90',
    divider: 'border-plum/15',
    noteBox: 'bg-white/85 border-plum/10 text-plum',
  },
  plum: {
    card: 'bg-plum text-cream border-cream/15 on-dark',
    badge: 'bg-cream/15 text-yellow',
    button: 'bg-yellow text-plum hover:bg-yellow/90',
    divider: 'border-cream/15',
    noteBox: 'bg-cream/10 border-cream/15 text-cream',
  },
};

function ComparisonCell({
  value,
  includedLabel,
  notListedLabel,
}: {
  value: ComparisonCellValue;
  includedLabel: string;
  notListedLabel: string;
}) {
  if (value === '✓') {
    return (
      <span className="inline-flex items-center justify-center">
        <span
          aria-hidden="true"
          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-lime text-plum"
        >
          <Check className="h-3.5 w-3.5" strokeWidth={2.8} />
        </span>
        <span className="sr-only">{includedLabel}</span>
      </span>
    );
  }
  if (value === '—') {
    return (
      <span className="inline-flex items-center justify-center text-plum-muted">
        <Minus aria-hidden="true" className="h-4 w-4" />
        <span className="sr-only">{notListedLabel}</span>
      </span>
    );
  }
  return <span className="text-sm font-medium text-plum">{value}</span>;
}

export function HomePage() {
  const { t } = useLanguage();
  const [expandedServices, setExpandedServices] = useState<Record<string, boolean>>({});
  // Set-based toggle: only the clicked plan slug is in the set → others stay closed
  const [expandedPlanSlugs, setExpandedPlanSlugs] = useState<Set<string>>(new Set());
  const [comparisonOpen, setComparisonOpen] = useState(true);
  const [openFaqId, setOpenFaqId] = useState<string | null>('nursing-service');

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
        title={t.home.seoTitle}
        description={t.home.seoDescription}
        path="/"
      />

      {/* A. HERO (never starts hidden) */}
      <section
        data-surface="dark"
        className="on-dark relative overflow-hidden bg-plum pt-28 pb-12 text-cream sm:pt-32 sm:pb-16 lg:pt-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-24 -top-24 h-80 w-80 rounded-full bg-pink/15 blur-3xl"
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="section-pill-dark">{t.home.hero.pill}</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange/15 text-orange"
                >
                  <Plus className="h-5 w-5" strokeWidth={2.75} />
                </span>
              </div>

              <h1 className="max-w-[18ch] font-[var(--font-display)] text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.12] tracking-tight text-cream">
                {t.home.hero.headingStart}
                <span className="font-display-italic text-pink">
                  {t.home.hero.headingAccent}
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-on-plum-muted sm:text-lg">
                {t.home.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#services"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-yellow px-6 py-3 text-base font-semibold text-plum shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-yellow/90"
                >
                  {t.home.hero.exploreBtn}
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] items-center gap-3 rounded-full border border-cream/35 bg-cream/10 px-6 py-3 text-base font-semibold text-cream transition-colors hover:bg-cream/20"
                >
                  <span>{t.home.hero.talkBtn}</span>
                  <span
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-yellow text-plum"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <BrandImagePlaceholder
                slot="home-hero"
                alt={t.home.hero.imageAlt}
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
                <span className="section-pill-light">{t.home.distance.pill}</span>
                <h2 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
                  {t.home.distance.heading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-plum-muted sm:text-lg">
                  {t.home.distance.subtitle}
                </p>

                <ul className="mt-6 space-y-3.5">
                  {t.home.distance.checklist.map((item) => (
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
                    {t.home.distance.callout}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <BrandImagePlaceholder
                  slot="distance"
                  alt={t.home.distance.imageAlt}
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
                  alt={t.home.whatIs.imageAlt}
                />
              </div>

              <div className="order-1 lg:order-2 lg:col-span-6">
                <span className="section-pill-light">{t.home.whatIs.pill}</span>
                <h2 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
                  {t.home.whatIs.heading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-plum-muted sm:text-lg">
                  {t.home.whatIs.subtitle}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {t.home.whatIs.providedList.map((item) => (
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
                  {t.home.whatIs.varyNote}
                </p>

                <div className="mt-6">
                  <Link
                    to="/about"
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-plum px-6 py-3 text-base font-semibold text-cream transition-colors hover:bg-plum/90"
                  >
                    <span>{t.home.whatIs.aboutButton}</span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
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
              <span className="section-pill-light">{t.home.servicesSection.pill}</span>
              <h2 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
                {t.home.servicesSection.heading}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => {
                const localized = t.home.servicesSection.items[service.anchorId];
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
                        {localized?.title ?? service.title}
                      </h3>
                      <p className="mt-2.5 text-base leading-relaxed text-plum/90">
                        {localized?.shortText ?? service.shortText}
                      </p>

                      {isExpanded && (
                        <div id={panelId} className="mt-4 space-y-4 border-t border-plum/15 pt-4">
                          <p className="text-sm leading-relaxed text-plum">
                            {localized?.longText ?? service.longText}
                          </p>
                          <BrandImagePlaceholder
                            slot={service.imageSlot as ImageSlotId}
                            alt={localized?.imageAlt ?? service.imageLabel}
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
                        <span>
                          {isExpanded
                            ? t.home.servicesSection.showLess
                            : t.home.servicesSection.readMore}
                        </span>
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
                  {t.home.servicesSection.varyNote}
                </p>
                <p>{t.meta.nonMedicalEmergencyDisclaimer}</p>
              </div>
              <button
                type="button"
                onClick={openAndScrollToComparison}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-plum/90"
              >
                <span>{t.home.servicesSection.seeComparisonBtn}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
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
                <span className="section-pill-light">{t.home.plansSection.pill}</span>
                <h2 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
                  {t.home.plansSection.heading}
                </h2>
              </div>

              <button
                type="button"
                onClick={openAndScrollToComparison}
                className="inline-flex min-h-[44px] self-start rounded-full border border-plum/25 bg-white px-5 py-2.5 text-sm font-semibold text-plum transition-colors hover:bg-peach md:self-auto"
              >
                {t.home.plansSection.compareAllBtn}
              </button>
            </div>

            {/* Universal Free Home Sample Collection Notice across all plans */}
            <div className="mt-7 rounded-[22px] border border-plum/12 bg-white p-5 shadow-xs sm:p-6">
              <div className="flex items-start gap-3">
                <span
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lime text-plum"
                  aria-hidden="true"
                >
                  <FlaskConical className="h-5 w-5" />
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-[var(--font-display)] text-lg font-semibold text-plum">
                    {t.home.plansSection.freeSampleBadgeTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-plum/90">
                    {t.home.plansSection.freeSampleWording}
                  </p>
                  <p className="text-xs leading-relaxed text-plum-muted">
                    {t.home.plansSection.freeSampleConditions}
                  </p>
                </div>
              </div>
            </div>

            {/* 1 col mobile, 2 tablet, 3 lg, 5 cols at xl (1280px+) with items-start */}
            <div className="mt-8 grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {PLANS.map((plan) => {
                const styles = PLAN_TONE_CLASSES[plan.tone];
                const planT = t.home.plansSection.plans[plan.slug];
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
                          {planT.name}
                        </h3>
                      </div>

                      {siteConfig.displayFlags.showPricing && (
                        <p className="mt-3 flex items-baseline gap-1">
                          <span
                            dir="ltr"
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
                            / {planT.billingPeriodLabel[plan.billingPeriod]}
                          </span>
                        </p>
                      )}

                      <p
                        className={`mt-3 text-sm leading-relaxed ${
                          isPlum ? 'text-on-plum-muted' : 'text-plum/90'
                        }`}
                      >
                        {planT.summary}
                      </p>

                      {isExpanded && (
                        <div
                          id={detailsId}
                          className={`mt-4 space-y-3 border-t pt-4 ${styles.divider}`}
                        >
                          <ul className="space-y-2 text-sm">
                            {planT.features.map((feat) => (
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

                          <div className={`rounded-xl border p-3 text-xs leading-relaxed ${styles.noteBox}`}>
                            <p className="font-medium">
                              {t.home.plansSection.freeSampleWording}
                            </p>
                          </div>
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
                        <span>
                          {isExpanded
                            ? t.home.plansSection.hideDetails
                            : t.home.plansSection.viewDetails}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>

                      <Link
                        to={`/contact?plan=${plan.slug}`}
                        className={`inline-flex min-h-[44px] w-full items-center justify-center rounded-full px-4 py-2.5 text-center text-sm font-semibold transition-colors ${styles.button}`}
                      >
                        {t.home.plansSection.enquireBtn}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="mt-5 text-sm text-plum-muted">
              {t.home.plansSection.termsNote}
            </p>

            {/* Comparison block */}
            <div id="compare-plans" className="mt-14">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="section-pill-light">{t.home.comparison.pill}</span>
                  <h3 className="mt-3 font-[var(--font-display)] text-[clamp(1.5rem,2.8vw,2.1rem)] font-semibold text-plum">
                    {t.home.comparison.heading}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setComparisonOpen((prev) => !prev)}
                  aria-expanded={comparisonOpen}
                  aria-controls="plan-comparison-content"
                  className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-plum/20 bg-white px-4 py-2 text-sm font-semibold text-plum hover:bg-peach sm:self-auto"
                >
                  <span>
                    {comparisonOpen
                      ? t.home.comparison.collapseBtn
                      : t.home.comparison.expandBtn}
                  </span>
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
                    {PLANS.map((plan) => {
                      const planT = t.home.plansSection.plans[plan.slug];
                      return (
                        <div
                          key={plan.slug}
                          className="card-rounded border border-plum/12 bg-white p-5 shadow-xs"
                        >
                          <div className="flex items-baseline justify-between border-b border-plum/10 pb-3">
                            <h4 className="font-[var(--font-display)] text-xl font-semibold text-plum">
                              {planT.name}
                            </h4>
                            {siteConfig.displayFlags.showPricing && (
                              <span dir="ltr" className="text-sm font-bold text-plum">
                                {plan.price} / {planT.billingPeriodLabel[plan.billingPeriod]}
                              </span>
                            )}
                          </div>
                          <dl className="mt-3 divide-y divide-plum/8 text-sm">
                            {COMPARISON_ROWS.map((row) => (
                              <div
                                key={row.key}
                                className="flex items-center justify-between gap-4 py-2.5"
                              >
                                <dt className="text-plum-muted">{t.home.comparison.rows[row.key]}</dt>
                                <dd className="shrink-0 font-medium text-plum">
                                  <ComparisonCell
                                    value={planT.comparisonCells[row.key]}
                                    includedLabel={t.home.comparison.includedSr}
                                    notListedLabel={t.home.comparison.notListedSr}
                                  />
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      );
                    })}
                  </div>

                  {/* Desktop semantic table (>= 768px) */}
                  <div className="hidden overflow-x-auto rounded-[22px] border border-plum/12 bg-white shadow-soft md:block">
                    <table className="w-full border-collapse text-start text-sm">
                      <caption className="sr-only">
                        {t.home.comparison.caption}
                      </caption>
                      <thead>
                        <tr className="border-b border-plum/12 bg-peach/55">
                          <th
                            scope="col"
                            className="p-4 text-start font-[var(--font-sans)] text-xs font-bold uppercase tracking-wider text-plum"
                          >
                            {t.home.comparison.featureCol}
                          </th>
                          {PLANS.map((plan) => (
                            <th
                              key={plan.slug}
                              scope="col"
                              className="p-4 text-center font-[var(--font-display)] text-base font-semibold text-plum"
                            >
                              {t.home.plansSection.plans[plan.slug].shortName}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-plum/10">
                        {COMPARISON_ROWS.map((row) => (
                          <tr key={row.key} className="hover:bg-cream/60">
                            <th
                              scope="row"
                              className="p-4 text-start font-medium text-plum"
                            >
                              {t.home.comparison.rows[row.key]}
                            </th>
                            {PLANS.map((plan) => (
                              <td key={plan.slug} className="p-4 text-center">
                                <ComparisonCell
                                  value={t.home.plansSection.plans[plan.slug].comparisonCells[row.key]}
                                  includedLabel={t.home.comparison.includedSr}
                                  notListedLabel={t.home.comparison.notListedSr}
                                />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <p className="mt-4 text-xs text-plum-muted">
                    {t.home.comparison.summaryNote}
                  </p>
                </div>
              )}

              <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[22px] border border-plum/10 bg-peach p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="font-[var(--font-display)] text-xl font-semibold text-plum">
                    {t.home.comparison.notSureHeading}
                  </p>
                  <p className="mt-1 text-sm text-plum-muted">
                    {t.home.comparison.notSureSub}
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 rounded-full bg-plum px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-plum/90"
                >
                  <span>{t.nav.talkToTeam}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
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
                  {t.home.statsBand.headingStart}
                  <span className="font-display-italic text-pink">
                    {t.home.statsBand.headingAccent}
                  </span>
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-on-plum-muted sm:text-lg">
                  {t.home.statsBand.subtitle}
                </p>

                <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {t.home.statsBand.items.map((stat) => (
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
                  alt={t.home.statsBand.imageAlt}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <TornEdge fill="#3D0F2F" direction="bottom" className="bg-cream" />

      {/* G. TRUST (#trust) */}
      <section id="trust" className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="section-pill-light">{t.home.trustSection.pill}</span>
              <h2 className="mt-4 font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
                {t.home.trustSection.heading}
              </h2>
              <p className="mt-3 text-base text-plum-muted sm:text-lg">
                {t.home.trustSection.subtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TRUST_MEASURES.map((measure, idx) => {
                const localized = t.home.trustSection.items[measure.id];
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

      {/* I. FAQ (#faq) */}
      <section id="faq" className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-[var(--font-display)] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-tight text-plum">
              {t.home.faqSection.heading}
            </h2>

            {/* Worry cards with simple Lucide icons */}
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {WORRY_CARDS.map((card, index) => {
                const localized = t.home.faqSection.worryCards[card.id];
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
                      {localized?.tag ?? card.tag}
                    </p>
                    <h3 className="mt-1 font-[var(--font-display)] text-xl font-semibold text-plum">
                      {localized?.question ?? card.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-plum">
                      {localized?.text ?? card.text}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="mt-14 max-w-3xl">
              <h3 className="font-[var(--font-display)] text-[clamp(1.5rem,2.8vw,2.1rem)] font-semibold text-plum">
                {t.home.faqSection.questionsHeading}
              </h3>
              <p className="mt-2 text-base text-plum-muted">
                {t.home.faqSection.questionsSub}
              </p>

              <div className="mt-6 space-y-3">
                {Object.entries(t.home.faqSection.items).map(([faqId, item]) => {
                  const isOpen = openFaqId === faqId;
                  const buttonId = `faq-btn-${faqId}`;
                  const panelId = `faq-panel-${faqId}`;
                  return (
                    <div
                      key={faqId}
                      className="overflow-hidden rounded-2xl border border-plum/12 bg-white shadow-2xs"
                    >
                      <h4 className="m-0 font-[var(--font-sans)]">
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenFaqId(isOpen ? null : faqId)}
                          className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-start text-base font-semibold text-plum transition-colors hover:bg-cream/60"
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
