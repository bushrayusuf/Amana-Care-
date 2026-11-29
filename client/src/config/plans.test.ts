import { describe, expect, it } from 'vitest';
import { confirmations } from './confirmations.js';
import { buildPlanEnquiryMessage, getPlanBySlug, PLANS } from './plans.js';
import { isPlaceholderOrEmpty } from './siteConfig.js';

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

  it('keeps all 12 owner confirmation flags false by default', () => {
    for (const [key, value] of Object.entries(confirmations)) {
      expect(value, `Expected ${key} to start false`).toBe(false);
    }
  });

  it('treats empty values and PDF placeholders as unconfirmed', () => {
    expect(isPlaceholderOrEmpty('')).toBe(true);
    expect(isPlaceholderOrEmpty('+91 00000 00000')).toBe(true);
    expect(isPlaceholderOrEmpty('hello@amanacare.in')).toBe(true);
    expect(isPlaceholderOrEmpty('https://amanacare.in')).toBe(true);
    expect(isPlaceholderOrEmpty('+91 99999 88888')).toBe(false);
  });
});
