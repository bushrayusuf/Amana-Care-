import { describe, expect, it } from 'vitest';
import { confirmations } from './confirmations.js';
import { buildPlanEnquiryMessage, getPlanBySlug, PLANS } from './plans.js';
import {
  getPublicEmail,
  getPublicPhone,
  isPlaceholderOrEmpty,
  siteConfig,
} from './siteConfig.js';

describe('plan-data and config gates', () => {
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

  it('tracks all 12 owner confirmation flags as booleans (approved for live release)', () => {
    const keys = Object.keys(confirmations);
    expect(keys).toHaveLength(12);
    for (const [key, value] of Object.entries(confirmations)) {
      expect(typeof value, `Expected ${key} to be boolean`).toBe('boolean');
      expect(value, `Expected ${key} to be confirmed`).toBe(true);
    }
  });

  it('treats empty values and dummy placeholders as unconfirmed, while accepting confirmed phone & email', () => {
    expect(isPlaceholderOrEmpty('')).toBe(true);
    expect(isPlaceholderOrEmpty('+91 00000 00000')).toBe(true);
    expect(isPlaceholderOrEmpty('hello@amanacare.in')).toBe(true);
    expect(isPlaceholderOrEmpty('https://amanacare.in')).toBe(true);
    expect(getPublicEmail()).toBe('amanacareofficial@gmail.com');
    expect(getPublicPhone()).toBe('+91 88688 85378');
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
