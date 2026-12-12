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
import { NON_MEDICAL_EMERGENCY_DISCLAIMER } from '../config/claims.js';
import { buildPlanEnquiryMessage, getPlanBySlug } from '../config/plans.js';
import {
  getPublicEmail,
  getPublicPhone,
  siteConfig,
} from '../config/siteConfig.js';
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
  | { state: 'success'; text: string; tone: 'full' | 'partial' | 'simulated' }
  | { state: 'error'; text: string };

const FIELD_VALIDATORS = {
  fullName: fullNameSchema,
  email: emailSchema,
  phone: phoneSchema,
  message: messageSchema,
} as const;

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const planSlugParam = searchParams.get('plan');
  const matchedPlan = getPlanBySlug(planSlugParam);

  const [values, setValues] = useState<ContactFormInput>(() => ({
    fullName: '',
    email: '',
    phone: '',
    message: matchedPlan ? buildPlanEnquiryMessage(matchedPlan) : '',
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
  const publicEmail = getPublicEmail();
  const isDev = import.meta.env.DEV;

  // Apply validated ?plan= prefill only if user hasn't typed a custom message yet.
  useEffect(() => {
    if (matchedPlan && !messageEditedByUser) {
      const prefilled = buildPlanEnquiryMessage(matchedPlan);
      setValues((prev) =>
        prev.message === prefilled ? prev : { ...prev, message: prefilled },
      );
      submissionMetaRef.current = createSubmissionMeta();
    }
  }, [matchedPlan, messageEditedByUser]);

  const updateField = (field: ContactFieldName, nextValue: string) => {
    if (field === 'message') {
      setMessageEditedByUser(true);
    }
    setValues((prev) => {
      if (prev[field] === nextValue) return prev;
      // Renew submissionId & submittedAt whenever fields change so a new submission is distinct.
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
        copy[field] = parsed.error.issues[0]?.message ?? 'Invalid value.';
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
    publicEmail ? `${base} You can also email us directly at ${publicEmail}.` : base;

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
      setStatus({
        state: 'error',
        text: 'Please check the highlighted fields below.',
      });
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
          setStatus({
            state: 'success',
            tone: 'simulated',
            text: 'Test mode: no email was sent.',
          });
        } else if (data.ackSent) {
          setStatus({
            state: 'success',
            tone: 'full',
            text: 'Thank you. We have received your enquiry. A confirmation email is on its way; please also check your spam folder.',
          });
        } else {
          setStatus({
            state: 'success',
            tone: 'partial',
            text: "Thank you. We have received your enquiry, but we could not confirm that your confirmation email was sent. You don't need to submit again.",
          });
        }
        return;
      }

      if (result.kind === 'network_or_timeout') {
        // Keep the same submissionId and submittedAt while fields are unchanged!
        setStatus({
          state: 'error',
          text: withFallbackEmailText(
            'We could not confirm whether your enquiry was sent. You can try again without changing the form.',
          ),
        });
        return;
      }

      const { error } = result;
      if (error.fieldErrors && Object.keys(error.fieldErrors).length > 0) {
        setFieldErrors(error.fieldErrors);
        focusFirstError(error.fieldErrors);
      }

      switch (error.code) {
        case 'EMAIL_DAILY_LIMIT':
          setStatus({
            state: 'error',
            text: withFallbackEmailText(
              'This email address has reached the website limit of 3 enquiries in 24 hours. Please try again later.',
            ),
          });
          break;
        case 'IP_RATE_LIMIT':
          setStatus({
            state: 'error',
            text: 'Too many attempts. Please wait a few minutes and try again.',
          });
          break;
        case 'SEND_UNCONFIRMED':
          setStatus({
            state: 'error',
            text: withFallbackEmailText(
              'We could not confirm whether your enquiry was sent. You can try again without changing the form.',
            ),
          });
          break;
        case 'VALIDATION_ERROR':
          setStatus({
            state: 'error',
            text: 'Please check the highlighted fields below.',
          });
          break;
        default:
          setStatus({
            state: 'error',
            text: withFallbackEmailText(
              'Sorry, we could not send your enquiry. Please try again.',
            ),
          });
          break;
      }
    } finally {
      submittingLockRef.current = false;
    }
  };

  const isSubmitting = status.state === 'submitting';

  return (
    <>
      <SeoHead
        title="Contact Amana Care | Talk to Our Team"
        description="Send an enquiry to Amana Care about non-medical elder support for your parents in Aligarh. Our team will review your enquiry and reply by email."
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
              <span className="section-pill-dark">CONTACT</span>
              <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight text-cream">
                Talk to our team.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-on-plum-muted sm:text-lg">
                Tell us about your parents. Our team will review your enquiry, reply to you and help
                you choose the right level of support.
              </p>

              <div className="mt-6 lg:hidden">
                <a
                  href="#enquiry-form"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-yellow px-5 py-2.5 text-sm font-semibold text-plum"
                >
                  <span>Go to enquiry form</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <BrandImagePlaceholder
                slot="contact-hero"
                alt="Two uniformed coordinators at a bright office desk, one speaking on a telephone while taking notes and the other using a headset and tablet."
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
                  A little closer, even when you are far away.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-plum-muted">
                  Whether you are in Dubai, London, Toronto or Delhi — send us an enquiry at any
                  time. For emergencies in Aligarh, our 24x7 helpline is available to plan members.
                </p>
                <p className="mt-3 rounded-2xl border border-plum/12 bg-white p-4 text-sm font-medium text-plum">
                  {NON_MEDICAL_EMERGENCY_DISCLAIMER}
                </p>
              </div>

              <div className="space-y-4">
                {publicPhone ? (
                  <div className="card-rounded flex items-start gap-4 border border-plum/10 bg-white p-5 shadow-2xs">
                    <span
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lime text-plum"
                      aria-hidden="true"
                    >
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-plum-muted">
                        Phone
                      </p>
                      <a
                        href={`tel:${publicPhone.replace(/[^\d+]/g, '')}`}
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
                        Phone
                      </p>
                      <p className="mt-1 text-sm font-medium text-plum-muted">
                        Not yet provided (hidden in production until confirmed)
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
                        Email
                      </p>
                      <a
                        href={`mailto:${publicEmail}`}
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
                        Email
                      </p>
                      <p className="mt-1 text-sm font-medium text-plum-muted">
                        Not yet provided (hidden in production until confirmed)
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
                      Service area
                    </p>
                    <p className="mt-1 text-base font-semibold text-plum">
                      {siteConfig.serviceArea}
                    </p>
                  </div>
                </div>

                <div className="card-rounded border border-plum/10 bg-white p-5 shadow-2xs">
                  <p className="text-xs font-bold uppercase tracking-wider text-plum-muted">
                    Social media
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
                  Send an enquiry
                </h2>
                {matchedPlan && (
                  <p className="mt-2 inline-flex rounded-full bg-white/85 px-3.5 py-1 text-xs font-semibold text-plum">
                    Enquiring about: {matchedPlan.name}
                  </p>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  {/* Honeypot field — off-screen, non-tabbable */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none fixed -left-[9999px] top-auto h-px w-px overflow-hidden opacity-0"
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
                      Full Name <span className="text-error">*</span>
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
                      placeholder="Your full name"
                    />
                    {fieldErrors.fullName && (
                      <p id="fullName-error" className="mt-1.5 text-sm font-medium text-error">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold uppercase tracking-wider text-plum"
                    >
                      Email <span className="text-error">*</span>
                    </label>
                    <input
                      ref={emailRef}
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      onBlur={(e) => validateSingleField('email', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                      className="mt-2 block min-h-[48px] w-full rounded-xl border border-plum/20 bg-white px-4 py-3 text-base text-plum placeholder:text-plum-muted/70"
                      placeholder="you@example.com"
                    />
                    {fieldErrors.email && (
                      <p id="email-error" className="mt-1.5 text-sm font-medium text-error">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold uppercase tracking-wider text-plum"
                    >
                      Phone <span className="text-error">*</span>
                    </label>
                    <input
                      ref={phoneRef}
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={values.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      onBlur={(e) => validateSingleField('phone', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={
                        fieldErrors.phone ? 'phone-helper phone-error' : 'phone-helper'
                      }
                      className="mt-2 block min-h-[48px] w-full rounded-xl border border-plum/20 bg-white px-4 py-3 text-base text-plum placeholder:text-plum-muted/70"
                      placeholder="+971 50 123 4567 or 98765 43210"
                    />
                    <p id="phone-helper" className="mt-1.5 text-xs font-medium text-plum-muted">
                      Include your country code if you are outside India, e.g. +971…
                    </p>
                    {fieldErrors.phone && (
                      <p id="phone-error" className="mt-1.5 text-sm font-medium text-error">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold uppercase tracking-wider text-plum"
                    >
                      Enquiry / Message <span className="text-error">*</span>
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
                      placeholder="Their age, daily routine, what worries you most…"
                    />
                    {fieldErrors.message && (
                      <p id="message-error" className="mt-1.5 text-sm font-medium text-error">
                        {fieldErrors.message}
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
                          <p>Sending your enquiry…</p>
                          {status.slow && (
                            <p className="mt-1 text-plum-muted">
                              This is taking longer than usual. Please keep this page open.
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
                        <p>{status.text}</p>
                      </div>
                    )}

                    {status.state === 'error' && (
                      <div
                        role="alert"
                        className="flex items-start gap-3 rounded-xl border border-error/30 bg-white p-4 text-sm font-medium text-error"
                      >
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                        <p>{status.text}</p>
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
                          <span>Sending enquiry…</span>
                        </>
                      ) : (
                        <span>Send enquiry</span>
                      )}
                    </button>

                    <p className="text-xs leading-relaxed text-plum-muted">
                      We use these details to respond to your enquiry. Please do not include
                      sensitive medical records.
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
