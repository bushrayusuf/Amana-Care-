import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  contactFormSchema,
  emailSchema,
  fullNameSchema,
  messageSchema,
  phoneSchema,
  type ContactFieldName,
  type ContactFormInput,
} from '@amana-care/shared';
import {
  AlertCircle,
  ArrowDown,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { useSearchParams } from 'react-router';
import { BrandImagePlaceholder } from '../components/BrandImagePlaceholder.js';
import { SeoHead } from '../components/SeoHead.js';
import { SocialLinksList } from '../components/SocialLinks.js';
import { TornEdge } from '../components/TornEdge.js';
import { getPlanBySlug } from '../config/plans.js';
import {
  getPublicEmail,
  getPublicPhone,
  getTelHref,
} from '../config/siteConfig.js';
import { useLanguage } from '../i18n/useLanguage.js';
import { submitContactEnquiry } from '../lib/api.js';

function createSubmissionMeta(): { submissionId: string; submittedAt: string } {
  const id =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : '00000000-0000-4000-8000-' +
        Math.random().toString(16).slice(2, 14).padEnd(12, '0');
  return {
    submissionId: id,
    submittedAt: new Date().toISOString(),
  };
}

type SubmitStatus =
  | { state: 'idle' }
  | { state: 'submitting'; slow: boolean }
  | { state: 'success'; tone: 'full' | 'partial' | 'simulated' }
  | {
      state: 'error';
      kind:
        | 'validation'
        | 'network_timeout'
        | 'email_daily_limit'
        | 'ip_rate_limit'
        | 'send_unconfirmed'
        | 'default';
    };

const FIELD_VALIDATORS = {
  fullName: fullNameSchema,
  email: emailSchema,
  phone: phoneSchema,
  message: messageSchema,
} as const;

export function ContactPage() {
  const { t, language } = useLanguage();
  const [searchParams] = useSearchParams();
  const planSlugParam = searchParams.get('plan');
  const matchedPlan = getPlanBySlug(planSlugParam);

  const matchedPlanTranslation = matchedPlan
    ? t.home.plansSection.plans[matchedPlan.slug]
    : null;

  const [values, setValues] = useState<ContactFormInput>(() => ({
    fullName: '',
    email: '',
    phone: '',
    message: matchedPlanTranslation ? matchedPlanTranslation.enquiryPrefillMessage : '',
  }));
  const [honeypot, setHoneypot] = useState('');
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<ContactFieldName, string>>
  >({});
  const [status, setStatus] = useState<SubmitStatus>({ state: 'idle' });
  const [messageEditedByUser, setMessageEditedByUser] = useState(false);

  const submissionMetaRef = useRef(createSubmissionMeta());
  const submittingLockRef = useRef(false);

  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const publicPhone = getPublicPhone();
  const telHref = getTelHref();
  const publicEmail = getPublicEmail();
  const isDev = import.meta.env.DEV;

  const translateValidationMessage = (rawMessage: string | undefined): string => {
    if (!rawMessage) return t.contact.form.invalidFallback;
    return t.contact.validationMap[rawMessage] ?? rawMessage;
  };

  // Apply validated ?plan= prefill (and update if language changes before user edits)
  useEffect(() => {
    if (matchedPlanTranslation && !messageEditedByUser) {
      const prefilled = matchedPlanTranslation.enquiryPrefillMessage;
      setValues((prev) =>
        prev.message === prefilled ? prev : { ...prev, message: prefilled },
      );
      submissionMetaRef.current = createSubmissionMeta();
    }
  }, [matchedPlanTranslation, messageEditedByUser, language]);

  const updateField = (field: ContactFieldName, nextValue: string) => {
    if (field === 'message') {
      setMessageEditedByUser(true);
    }
    setValues((prev) => {
      if (prev[field] === nextValue) return prev;
      submissionMetaRef.current = createSubmissionMeta();
      return { ...prev, [field]: nextValue };
    });
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const validateSingleField = (field: ContactFieldName, rawVal: string) => {
    const parsed = FIELD_VALIDATORS[field].safeParse(rawVal);
    setFieldErrors((prev) => {
      const copy = { ...prev };
      if (!parsed.success) {
        copy[field] = parsed.error.issues[0]?.message ?? t.contact.form.invalidFallback;
      } else {
        delete copy[field];
      }
      return copy;
    });
  };

  const focusFirstError = (errors: Partial<Record<ContactFieldName, string>>) => {
    const order: Array<{
      name: ContactFieldName;
      ref: React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>;
    }> = [
      { name: 'fullName', ref: fullNameRef },
      { name: 'email', ref: emailRef },
      { name: 'phone', ref: phoneRef },
      { name: 'message', ref: messageRef },
    ];
    for (const item of order) {
      if (errors[item.name]) {
        item.ref.current?.focus();
        break;
      }
    }
  };

  const withFallbackEmailText = (base: string) =>
    publicEmail
      ? `${base} ${t.contact.form.fallbackEmailSuffix.replace('{email}', publicEmail)}`
      : base;

  const getStatusText = (): string => {
    if (status.state === 'success') {
      if (status.tone === 'simulated') return t.contact.form.statusSimulated;
      if (status.tone === 'full') return t.contact.form.statusSuccessFull;
      return t.contact.form.statusSuccessPartial;
    }
    if (status.state === 'error') {
      switch (status.kind) {
        case 'validation':
          return t.contact.form.statusValidationError;
        case 'email_daily_limit':
          return withFallbackEmailText(t.contact.form.statusEmailDailyLimit);
        case 'ip_rate_limit':
          return t.contact.form.statusIpRateLimit;
        case 'send_unconfirmed':
          return withFallbackEmailText(t.contact.form.statusSendUnconfirmed);
        case 'network_timeout':
          return withFallbackEmailText(t.contact.form.statusNetworkTimeout);
        default:
          return withFallbackEmailText(t.contact.form.statusDefaultError);
      }
    }
    return '';
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingLockRef.current) return;

    const validation = contactFormSchema.safeParse(values);
    if (!validation.success) {
      const nextErrors: Partial<Record<ContactFieldName, string>> = {};
      for (const issue of validation.error.issues) {
        const key = issue.path[0] as ContactFieldName | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setStatus({ state: 'error', kind: 'validation' });
      focusFirstError(nextErrors);
      return;
    }

    submittingLockRef.current = true;
    setFieldErrors({});
    setStatus({ state: 'submitting', slow: false });

    try {
      const { submissionId, submittedAt } = submissionMetaRef.current;
      const result = await submitContactEnquiry(
        {
          ...validation.data,
          submissionId,
          submittedAt,
          ...(honeypot ? { contactFaxExt: honeypot } : {}),
        },
        {
          onSlowRequest: () => {
            setStatus((prev) =>
              prev.state === 'submitting' ? { state: 'submitting', slow: true } : prev,
            );
          },
        },
      );

      if (result.kind === 'success') {
        const { data } = result;
        setValues({ fullName: '', email: '', phone: '', message: '' });
        setHoneypot('');
        setMessageEditedByUser(false);
        submissionMetaRef.current = createSubmissionMeta();

        if (data.simulated) {
          setStatus({ state: 'success', tone: 'simulated' });
        } else if (data.ackSent) {
          setStatus({ state: 'success', tone: 'full' });
        } else {
          setStatus({ state: 'success', tone: 'partial' });
        }
        return;
      }

      if (result.kind === 'network_or_timeout') {
        setStatus({ state: 'error', kind: 'network_timeout' });
        return;
      }

      const { error } = result;
      if (error.fieldErrors && Object.keys(error.fieldErrors).length > 0) {
        setFieldErrors(error.fieldErrors);
        focusFirstError(error.fieldErrors);
      }

      switch (error.code) {
        case 'EMAIL_DAILY_LIMIT':
          setStatus({ state: 'error', kind: 'email_daily_limit' });
          break;
        case 'IP_RATE_LIMIT':
          setStatus({ state: 'error', kind: 'ip_rate_limit' });
          break;
        case 'SEND_UNCONFIRMED':
          setStatus({ state: 'error', kind: 'send_unconfirmed' });
          break;
        case 'VALIDATION_ERROR':
          setStatus({ state: 'error', kind: 'validation' });
          break;
        default:
          setStatus({ state: 'error', kind: 'default' });
          break;
      }
    } finally {
      submittingLockRef.current = false;
    }
  };

  const isSubmitting = status.state === 'submitting';
  const statusText = getStatusText();

  return (
    <>
      <SeoHead
        title={t.contact.seoTitle}
        description={t.contact.seoDescription}
        path="/contact"
      />

      {/* Plum Hero */}
      <section
        data-surface="dark"
        className="on-dark bg-plum pt-28 pb-12 text-cream sm:pt-32 sm:pb-16 lg:pt-36"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="section-pill-dark">{t.contact.hero.pill}</span>
              <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight text-cream">
                {t.contact.hero.heading}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-on-plum-muted sm:text-lg">
                {t.contact.hero.subtitle}
              </p>

              <div className="mt-6 lg:hidden">
                <a
                  href="#enquiry-form"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-yellow px-5 py-2.5 text-sm font-semibold text-plum"
                >
                  <span>{t.contact.hero.jumpToForm}</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <BrandImagePlaceholder
                slot="contact-hero"
                alt={t.contact.hero.imageAlt}
                withHeroScrim
              />
            </div>
          </div>
        </div>
      </section>

      <TornEdge fill="#FBF8F1" direction="top" className="bg-plum" />

      {/* Main Contact Grid */}
      <section className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Info Column */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <h2 className="font-[var(--font-display)] text-[clamp(1.75rem,3.2vw,2.4rem)] font-semibold leading-tight text-plum">
                  {t.contact.info.heading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-plum-muted">
                  {t.contact.info.description}
                </p>
                <p className="mt-3 rounded-2xl border border-plum/12 bg-white p-4 text-sm font-medium text-plum">
                  {t.meta.nonMedicalEmergencyDisclaimer}
                </p>
              </div>

              <div className="space-y-4">
                {publicPhone && telHref ? (
                  <div className="card-rounded flex items-start gap-4 border border-plum/10 bg-white p-5 shadow-2xs">
                    <span
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lime text-plum"
                      aria-hidden="true"
                    >
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-plum-muted">
                        {t.contact.info.phoneLabel}
                      </p>
                      <a
                        href={telHref}
                        dir="ltr"
                        className="mt-1 inline-block text-base font-semibold text-plum hover:underline"
                      >
                        {publicPhone}
                      </a>
                    </div>
                  </div>
                ) : isDev ? (
                  <div className="card-rounded flex items-start gap-4 border border-dashed border-plum/25 bg-white/80 p-5">
                    <span
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lime text-plum"
                      aria-hidden="true"
                    >
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-plum-muted">
                        {t.contact.info.phoneLabel}
                      </p>
                      <p className="mt-1 text-sm font-medium text-plum-muted">
                        {t.contact.info.notProvidedDev}
                      </p>
                    </div>
                  </div>
                ) : null}

                {publicEmail ? (
                  <div className="card-rounded flex items-start gap-4 border border-plum/10 bg-white p-5 shadow-2xs">
                    <span
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pink text-plum"
                      aria-hidden="true"
                    >
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-plum-muted">
                        {t.contact.info.emailLabel}
                      </p>
                      <a
                        href={`mailto:${publicEmail}`}
                        dir="ltr"
                        className="mt-1 inline-block break-all text-base font-semibold text-plum hover:underline"
                      >
                        {publicEmail}
                      </a>
                    </div>
                  </div>
                ) : isDev ? (
                  <div className="card-rounded flex items-start gap-4 border border-dashed border-plum/25 bg-white/80 p-5">
                    <span
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pink text-plum"
                      aria-hidden="true"
                    >
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-plum-muted">
                        {t.contact.info.emailLabel}
                      </p>
                      <p className="mt-1 text-sm font-medium text-plum-muted">
                        {t.contact.info.notProvidedDev}
                      </p>
                    </div>
                  </div>
                ) : null}

                <div className="card-rounded flex items-start gap-4 border border-plum/10 bg-white p-5 shadow-2xs">
                  <span
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-peach text-plum"
                    aria-hidden="true"
                  >
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-plum-muted">
                      {t.contact.info.serviceAreaLabel}
                    </p>
                    <p className="mt-1 text-base font-semibold text-plum">
                      {t.meta.serviceArea}
                    </p>
                  </div>
                </div>

                <div className="card-rounded border border-plum/10 bg-white p-5 shadow-2xs">
                  <p className="text-xs font-bold uppercase tracking-wider text-plum-muted">
                    {t.contact.info.socialMediaLabel}
                  </p>
                  <div className="mt-3">
                    <SocialLinksList tone="light" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Peach Form Column */}
            <div className="lg:col-span-7">
              <div
                id="enquiry-form"
                className="rounded-[24px] border border-plum/10 bg-peach p-6 shadow-soft sm:p-8"
              >
                <h2 className="font-[var(--font-display)] text-2xl font-semibold text-plum">
                  {t.contact.form.heading}
                </h2>
                {matchedPlanTranslation && (
                  <p className="mt-2 inline-flex rounded-full bg-white/85 px-3.5 py-1 text-xs font-semibold text-plum">
                    {t.contact.form.enquiringAboutPrefix} {matchedPlanTranslation.name}
                  </p>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  {/* Honeypot field — off-screen, non-tabbable */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none fixed -start-[9999px] top-auto h-px w-px overflow-hidden opacity-0"
                  >
                    <label htmlFor="contactFaxExt">Extension</label>
                    <input
                      id="contactFaxExt"
                      name="contactFaxExt"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-bold uppercase tracking-wider text-plum"
                    >
                      {t.contact.form.fullNameLabel} <span className="text-error">*</span>
                    </label>
                    <input
                      ref={fullNameRef}
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      onBlur={(e) => validateSingleField('fullName', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      aria-describedby={fieldErrors.fullName ? 'fullName-error' : undefined}
                      className="mt-2 block min-h-[48px] w-full rounded-xl border border-plum/20 bg-white px-4 py-3 text-base text-plum placeholder:text-plum-muted/70"
                      placeholder={t.contact.form.fullNamePlaceholder}
                    />
                    {fieldErrors.fullName && (
                      <p id="fullName-error" className="mt-1.5 text-sm font-medium text-error">
                        {translateValidationMessage(fieldErrors.fullName)}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold uppercase tracking-wider text-plum"
                    >
                      {t.contact.form.emailLabel} <span className="text-error">*</span>
                    </label>
                    <input
                      ref={emailRef}
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      dir="ltr"
                      required
                      value={values.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      onBlur={(e) => validateSingleField('email', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                      className="mt-2 block min-h-[48px] w-full rounded-xl border border-plum/20 bg-white px-4 py-3 text-base text-plum placeholder:text-plum-muted/70"
                      placeholder={t.contact.form.emailPlaceholder}
                    />
                    {fieldErrors.email && (
                      <p id="email-error" className="mt-1.5 text-sm font-medium text-error">
                        {translateValidationMessage(fieldErrors.email)}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold uppercase tracking-wider text-plum"
                    >
                      {t.contact.form.phoneLabel} <span className="text-error">*</span>
                    </label>
                    <input
                      ref={phoneRef}
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      dir="ltr"
                      required
                      value={values.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      onBlur={(e) => validateSingleField('phone', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={
                        fieldErrors.phone ? 'phone-helper phone-error' : 'phone-helper'
                      }
                      className="mt-2 block min-h-[48px] w-full rounded-xl border border-plum/20 bg-white px-4 py-3 text-base text-plum placeholder:text-plum-muted/70"
                      placeholder={t.contact.form.phonePlaceholder}
                    />
                    <p id="phone-helper" className="mt-1.5 text-xs font-medium text-plum-muted">
                      {t.contact.form.phoneHelper}
                    </p>
                    {fieldErrors.phone && (
                      <p id="phone-error" className="mt-1.5 text-sm font-medium text-error">
                        {translateValidationMessage(fieldErrors.phone)}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold uppercase tracking-wider text-plum"
                    >
                      {t.contact.form.messageLabel} <span className="text-error">*</span>
                    </label>
                    <textarea
                      ref={messageRef}
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={values.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      onBlur={(e) => validateSingleField('message', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={fieldErrors.message ? 'message-error' : undefined}
                      className="mt-2 block w-full rounded-xl border border-plum/20 bg-white px-4 py-3 text-base text-plum placeholder:text-plum-muted/70"
                      placeholder={t.contact.form.messagePlaceholder}
                    />
                    {fieldErrors.message && (
                      <p id="message-error" className="mt-1.5 text-sm font-medium text-error">
                        {translateValidationMessage(fieldErrors.message)}
                      </p>
                    )}
                  </div>

                  {/* Live status region */}
                  <div aria-live="polite" aria-atomic="true">
                    {status.state === 'submitting' && (
                      <div
                        role="status"
                        className="flex items-start gap-3 rounded-xl border border-plum/15 bg-white p-4 text-sm font-medium text-plum"
                      >
                        <Loader2
                          className="mt-0.5 h-5 w-5 shrink-0 animate-spin text-plum"
                          aria-hidden="true"
                        />
                        <div>
                          <p>{t.contact.form.loadingText}</p>
                          {status.slow && (
                            <p className="mt-1 text-plum-muted">
                              {t.contact.form.slowText}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {status.state === 'success' && (
                      <div
                        role="status"
                        className={`flex items-start gap-3 rounded-xl border p-4 text-sm font-medium ${
                          status.tone === 'simulated'
                            ? 'border-plum/25 bg-yellow/60 text-plum'
                            : 'border-plum/15 bg-lime text-plum'
                        }`}
                      >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                        <p>{statusText}</p>
                      </div>
                    )}

                    {status.state === 'error' && (
                      <div
                        role="alert"
                        className="flex items-start gap-3 rounded-xl border border-error/30 bg-white p-4 text-sm font-medium text-error"
                      >
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                        <p>{statusText}</p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3 pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-plum px-6 py-3 text-base font-semibold text-cream transition-colors hover:bg-plum/90 disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                          <span>{t.contact.form.submittingBtn}</span>
                        </>
                      ) : (
                        <span>{t.contact.form.submitBtn}</span>
                      )}
                    </button>

                    <p className="text-xs leading-relaxed text-plum-muted">
                      {t.contact.form.privacyNote}
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
