import { describe, expect, it } from 'vitest';
import {
  contactFormSchema,
  formatSubmittedAtIST,
  normalizeEmail,
  normalizePhone,
} from './contactSchema.js';

describe('contactFormSchema validation', () => {
  const validBase = {
    fullName: 'Anita Sharma',
    email: 'anita.sharma+care@example.com',
    phone: '+971 50 123 4567',
    message: 'Looking for regular weekly visits for my parents in Aligarh.',
  };

  it('accepts valid English, Hindi, and Urdu names with marks and punctuation', () => {
    expect(contactFormSchema.safeParse(validBase).success).toBe(true);

    expect(
      contactFormSchema.safeParse({ ...validBase, fullName: 'अनीता शर्मा' }).success,
    ).toBe(true);

    expect(
      contactFormSchema.safeParse({ ...validBase, fullName: 'فاطمہ زہرا' }).success,
    ).toBe(true);

    expect(
      contactFormSchema.safeParse({ ...validBase, fullName: "Dr. O'Connor-Ali’s" }).success,
    ).toBe(true);
  });

  it('rejects whitespace-only values across all fields', () => {
    const result = contactFormSchema.safeParse({
      fullName: '   ',
      email: '   ',
      phone: '   ',
      message: '         ',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.issues.map((i) => i.path[0]);
      expect(fields).toContain('fullName');
      expect(fields).toContain('email');
      expect(fields).toContain('phone');
      expect(fields).toContain('message');
    }
  });

  it('rejects URLs and line breaks in fullName', () => {
    expect(
      contactFormSchema.safeParse({
        ...validBase,
        fullName: 'Visit https://spam.example',
      }).success,
    ).toBe(false);
    expect(
      contactFormSchema.safeParse({
        ...validBase,
        fullName: 'www.spam.com',
      }).success,
    ).toBe(false);
    expect(
      contactFormSchema.safeParse({
        ...validBase,
        fullName: 'Anita\nSharma',
      }).success,
    ).toBe(false);
  });

  it('validates Indian and international phone numbers and rejects invalid ones', () => {
    const validPhones = [
      '9876543210',
      '09876543210',
      '61234 56789',
      '+91 98765-43210',
      '+44 (20) 7946 0958',
      '+1-416-555-0199',
    ];
    for (const phone of validPhones) {
      expect(contactFormSchema.safeParse({ ...validBase, phone }).success).toBe(true);
    }

    const invalidPhones = [
      '1234567890', // Indian must start 6-9
      '05123456789',
      '+0123456789', // First digit after + must be 1-9
      '+1234567', // Too short (< 8 digits after +)
      '+1234567890123456', // Too long (> 15 digits)
      'call me 9876543210',
    ];
    for (const phone of invalidPhones) {
      expect(contactFormSchema.safeParse({ ...validBase, phone }).success).toBe(false);
    }
  });

  it('enforces message bounds and email max length', () => {
    expect(
      contactFormSchema.safeParse({ ...validBase, message: 'Too short' }).success,
    ).toBe(false);
    expect(
      contactFormSchema.safeParse({ ...validBase, message: 'a'.repeat(2001) }).success,
    ).toBe(false);
    expect(
      contactFormSchema.safeParse({
        ...validBase,
        email: `${'a'.repeat(245)}@example.com`,
      }).success,
    ).toBe(false);
  });

  it('preserves dots and plus tags when normalizing email and strips separators in phone', () => {
    expect(normalizeEmail('  A.B+tag@Example.COM  ')).toBe('a.b+tag@example.com');
    expect(normalizePhone(' +44 (20) 7946-0958 ')).toBe('+442079460958');
  });

  it('validates submittedAt window and formats IST deterministically', () => {
    const nowMs = Date.UTC(2026, 10, 29, 10, 0, 0);
    const recentIso = new Date(nowMs - 60_000).toISOString();
    const valid = formatSubmittedAtIST(recentIso, nowMs);
    expect(valid.validWindow).toBe(true);
    expect(valid.label).toContain("Submitted (visitor's device time, IST):");

    const tooFarAhead = new Date(nowMs + 6 * 60_000).toISOString();
    expect(formatSubmittedAtIST(tooFarAhead, nowMs)).toEqual({
      label: 'Submitted time: not available; see the email date',
      validWindow: false,
    });

    const tooOld = new Date(nowMs - 25 * 3600_000).toISOString();
    expect(formatSubmittedAtIST(tooOld, nowMs)).toEqual({
      label: 'Submitted time: not available; see the email date',
      validWindow: false,
    });
  });
});
