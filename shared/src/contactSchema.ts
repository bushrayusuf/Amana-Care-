import { z } from 'zod';

const NAME_ALLOWED_RE = /^[\p{L}\p{M} .'\u2019-]+$/u;
const HAS_LETTER_RE = /\p{L}/u;
const URL_LIKE_RE = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(?:com|in|org|net|co|uk|ae|ca|io|info|biz|me)\b)/i;
const PHONE_STRIP_RE = /[ ()-]/g;
const PHONE_RAW_ALLOWED_RE = /^[+\d\s\-()]+$/;
const INTL_PHONE_RE = /^\+[1-9]\d{7,14}$/;
const IN_MOBILE_RE = /^[6-9]\d{9}$/;
const IN_MOBILE_ZERO_RE = /^0[6-9]\d{9}$/;

export function normalizePhone(raw: string): string {
  return raw.trim().replace(PHONE_STRIP_RE, '');
}

export function normalizeEmail(raw: string): string {
  // Trim and lowercase only — preserve dots and '+' tags per security spec.
  return raw.trim().toLowerCase();
}

export function isValidPhoneNumber(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 32 || !PHONE_RAW_ALLOWED_RE.test(trimmed)) {
    return false;
  }
  const normalized = normalizePhone(trimmed);
  return (
    INTL_PHONE_RE.test(normalized) ||
    IN_MOBILE_RE.test(normalized) ||
    IN_MOBILE_ZERO_RE.test(normalized)
  );
}

export const fullNameSchema = z
  .string({ required_error: 'Please enter your full name.' })
  .trim()
  .refine((val) => !/[\r\n]/.test(val), {
    message: 'Name cannot contain line breaks.',
  })
  .refine((val) => val.length >= 2, {
    message: 'Please enter at least 2 characters for your full name.',
  })
  .refine((val) => val.length <= 80, {
    message: 'Full name must be 80 characters or fewer.',
  })
  .refine((val) => NAME_ALLOWED_RE.test(val) && HAS_LETTER_RE.test(val), {
    message: "Use letters, spaces, periods, apostrophes (') or hyphens (-) only.",
  })
  .refine((val) => !URL_LIKE_RE.test(val), {
    message: 'Please enter a personal name rather than a website address.',
  });

export const emailSchema = z
  .string({ required_error: 'Please enter your email address.' })
  .trim()
  .refine((val) => !/[\r\n]/.test(val), {
    message: 'Email address cannot contain line breaks.',
  })
  .refine((val) => val.length > 0, {
    message: 'Please enter your email address.',
  })
  .refine((val) => val.length <= 254, {
    message: 'Email address must be 254 characters or fewer.',
  })
  .pipe(
    z.string().email({
      message: 'Please enter a valid email address.',
    }),
  );

export const phoneSchema = z
  .string({ required_error: 'Please enter your phone number.' })
  .trim()
  .refine((val) => val.length > 0, {
    message: 'Please enter your phone number.',
  })
  .refine((val) => isValidPhoneNumber(val), {
    message:
      'Enter a valid Indian 10-digit mobile number or international number with country code (e.g. +971 50 123 4567).',
  });

export const messageSchema = z
  .string({ required_error: 'Please tell us briefly how we can help.' })
  .trim()
  .refine((val) => val.length >= 10, {
    message: 'Please enter at least 10 characters in your message.',
  })
  .refine((val) => val.length <= 2000, {
    message: 'Message must be 2,000 characters or fewer.',
  });

export const contactFormSchema = z.object({
  fullName: fullNameSchema,
  email: emailSchema,
  phone: phoneSchema,
  message: messageSchema,
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export const contactSubmissionSchema = contactFormSchema.extend({
  submissionId: z.string().uuid({ message: 'Invalid submission identifier.' }),
  submittedAt: z
    .string()
    .datetime({ offset: true, message: 'Invalid submission timestamp.' }),
  contactFaxExt: z.string().max(200).optional(),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;

export type ContactFieldName = keyof ContactFormInput;

const FIVE_MINUTES_MS = 5 * 60 * 1000;
const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

export function formatSubmittedAtIST(
  submittedAtIso: string,
  nowMs: number = Date.now(),
): { label: string; validWindow: boolean } {
  const parsedMs = Date.parse(submittedAtIso);
  if (
    Number.isNaN(parsedMs) ||
    parsedMs - nowMs > FIVE_MINUTES_MS ||
    nowMs - parsedMs > TWENTY_FOUR_HOURS_MS
  ) {
    return {
      label: 'Submitted time: not available; see the email date',
      validWindow: false,
    };
  }

  const formatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  return {
    label: `Submitted (visitor's device time, IST): ${formatter.format(new Date(parsedMs))}`,
    validWindow: true,
  };
}
