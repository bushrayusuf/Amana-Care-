import { describe, expect, it } from 'vitest';
import { PROVIDED_SERVICES_LIST } from './claims.js';
import { confirmations } from './confirmations.js';
import {
  buildPlanEnquiryMessage,
  COMPARISON_ROWS,
  getPlanBySlug,
  PLANS,
} from './plans.js';
import {
  getPublicEmail,
  getPublicPhone,
  getTelHref,
  getWhatsAppUrl,
  isPlaceholderOrEmpty,
  siteConfig,
} from './siteConfig.js';
import { en } from '../i18n/locales/en.js';
import { hi } from '../i18n/locales/hi.js';
import { ur } from '../i18n/locales/ur.js';

describe('plan-data, multilingual dictionaries, and config gates', () => {
  it('accepts only the 5 known plan slugs and rejects raw/arbitrary input', () => {
    expect(PLANS).toHaveLength(5);
    expect(getPlanBySlug('plus')?.name).toBe('Plus');
    expect(getPlanBySlug('care-lite')?.name).toBe('Care Lite');
    expect(getPlanBySlug('<script>alert(1)</script>')).toBeNull();
    expect(getPlanBySlug('enterprise')).toBeNull();
    expect(getPlanBySlug(null)).toBeNull();

    const plusPlan = getPlanBySlug('plus');
    expect(plusPlan).not.toBeNull();
    expect(buildPlanEnquiryMessage(plusPlan!)).toBe(
      'I would like to know more about the Plus plan.',
    );
  });

  it('removes Home Safety Observation and unapproved extra facilities from every plan & comparison row', () => {
    const serialized = JSON.stringify({
      PLANS,
      COMPARISON_ROWS,
      PROVIDED_SERVICES_LIST,
      en,
      hi,
      ur,
    }).toLowerCase();

    expect(serialized).not.toContain('home safety');
    expect(serialized).not.toContain('pill-box');
    expect(serialized).not.toContain('grocery');
    expect(serialized).not.toContain('four additional errands');
    expect(serialized).not.toContain('blood sugar check');
    expect(serialized).not.toContain('30–45');
    expect(serialized).not.toContain('60–90');

    // Every plan must include free home sample collection and preserve exact prices
    const prices = PLANS.map((p) => ({ slug: p.slug, price: p.price, period: p.billingPeriod }));
    expect(prices).toEqual([
      { slug: 'emergency', price: '₹999', period: 'year' },
      { slug: 'care-lite', price: '₹999', period: 'month' },
      { slug: 'basic', price: '₹2,499', period: 'month' },
      { slug: 'plus', price: '₹4,499', period: 'month' },
      { slug: 'advance', price: '₹6,999', period: 'month' },
    ]);

    for (const plan of PLANS) {
      expect(plan.comparisonCells.homeSampleCollection).toBe('✓');
      expect(
        plan.features.some((f) => f.toLowerCase().includes('free home sample collection')),
      ).toBe(true);
    }

    const careLite = getPlanBySlug('care-lite')!;
    expect(careLite.features.join(' | ')).toContain('1 home visit per week');
    expect(careLite.features.join(' | ')).toContain('15–20 minutes');
    expect(careLite.comparisonCells.visitSchedule).toBe('1 visit / week');
    expect(careLite.comparisonCells.visitDuration).toBe('15–20 min');

    const basic = getPlanBySlug('basic')!;
    expect(basic.features.join(' | ')).toContain('3 times a week');
    expect(basic.comparisonCells.visitSchedule).toBe('3 times a week');
    expect(basic.comparisonCells.whatsappReports).toBe('3 times a week');

    const plus = getPlanBySlug('plus')!;
    expect(plus.features.join(' | ')).toContain('Daily home visits');
    expect(plus.features.join(' | ')).toContain('20–30 minutes');

    const advance = getPlanBySlug('advance')!;
    expect(advance.features.join(' | ')).toContain('45–50 minutes');

    for (const plan of PLANS) {
      expect(plan.comparisonCells.emergencyCoordination).toBe('✓');
      expect(plan.comparisonCells.doctorCoordination).toBe('✓');
      if (plan.slug === 'emergency') {
        expect(plan.comparisonCells.bpCheck).toBe('—');
        expect(plan.comparisonCells.whatsappReports).toBe('—');
      } else {
        expect(plan.comparisonCells.bpCheck).toBe('✓');
        expect(plan.comparisonCells.whatsappReports).not.toBe('—');
      }
    }

    for (const dict of [hi, ur]) {
      const p = dict.home.plansSection.plans;
      for (const slug of ['emergency', 'care-lite', 'basic', 'plus', 'advance'] as const) {
        expect(p[slug].comparisonCells.emergencyCoordination).toBe('✓');
        expect(p[slug].comparisonCells.doctorCoordination).toBe('✓');
        if (slug === 'emergency') {
          expect(p[slug].comparisonCells.bpCheck).toBe('—');
          expect(p[slug].comparisonCells.whatsappReports).toBe('—');
        } else {
          expect(p[slug].comparisonCells.bpCheck).toBe('✓');
          expect(p[slug].comparisonCells.whatsappReports).not.toBe('—');
        }
      }
      expect(p['care-lite'].comparisonCells.visitSchedule).not.toBe('—');
      expect(p['care-lite'].comparisonCells.visitDuration).toContain('15–20');
    }
  });

  it('tracks all 12 owner confirmation flags as true', () => {
    const keys = Object.keys(confirmations);
    expect(keys).toHaveLength(12);
    for (const [key, value] of Object.entries(confirmations)) {
      expect(typeof value, `Expected ${key} to be boolean`).toBe('boolean');
      expect(value, `Expected ${key} to be confirmed`).toBe(true);
    }
  });

  it('reuses exact confirmed phone for WhatsApp click-to-chat and Call Us tel: links', () => {
    expect(isPlaceholderOrEmpty('')).toBe(true);
    expect(isPlaceholderOrEmpty('+91 00000 00000')).toBe(true);
    expect(isPlaceholderOrEmpty('hello@amanacare.in')).toBe(true);
    expect(isPlaceholderOrEmpty('https://amanacare.in')).toBe(true);
    expect(getPublicEmail()).toBe('amanacareofficial@gmail.com');
    expect(getPublicPhone()).toBe('+91 88688 85378');
    expect(getTelHref()).toBe('tel:+918868885378');

    const enWa = getWhatsAppUrl(en.floatingContact.whatsappPrefillMessage)!;
    const hiWa = getWhatsAppUrl(hi.floatingContact.whatsappPrefillMessage)!;
    const urWa = getWhatsAppUrl(ur.floatingContact.whatsappPrefillMessage)!;

    expect(enWa.startsWith('https://wa.me/918868885378?text=')).toBe(true);
    expect(hiWa.startsWith('https://wa.me/918868885378?text=')).toBe(true);
    expect(urWa.startsWith('https://wa.me/918868885378?text=')).toBe(true);
    expect(enWa).not.toBe(hiWa);
    expect(hiWa).not.toBe(urWa);
  });

  it('includes exactly the 3 official social profile URLs', () => {
    expect(Object.keys(siteConfig.socialLinks)).toEqual([
      'facebook',
      'instagram',
      'linkedin',
    ]);
    expect(siteConfig.socialLinks.facebook).toContain('facebook.com/people/Amana-Care/61596960520073');
    expect(siteConfig.socialLinks.instagram).toContain('instagram.com/aman.acare');
    expect(siteConfig.socialLinks.linkedin).toContain('linkedin.com/in/amana-care-3b3522455');
  });
});
