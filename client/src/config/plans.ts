export type PlanSlug = 'emergency' | 'care-lite' | 'basic' | 'plus' | 'advance';

export type PlanCardTone = 'pink' | 'peach' | 'lime' | 'yellow' | 'plum';

export type ComparisonRowKey =
  | 'visitFrequency'
  | 'visitLength'
  | 'helpline24x7'
  | 'emergencyCoordination'
  | 'basicWellbeingCheck'
  | 'bpCheck'
  | 'medicineReminders'
  | 'homeSafetyObservation'
  | 'whatsappFamilyReport'
  | 'medicinePickupGroceries'
  | 'doctorCoordination'
  | 'advancedChecksAndAdmission';

export type ComparisonCellValue = '✓' | '—' | string;

export interface PlanDefinition {
  slug: PlanSlug;
  name: string;
  shortName: string;
  tone: PlanCardTone;
  price: string;
  billingPeriod: 'year' | 'month';
  summary: string;
  featuresIntro?: string;
  features: readonly string[];
  /**
   * Stored separately from `features` so the comparison table preserves the
   * design PDF table cells verbatim without silent reconciliation.
   */
  comparisonCells: Record<ComparisonRowKey, ComparisonCellValue>;
}

export const PLANS: readonly PlanDefinition[] = [
  {
    slug: 'emergency',
    name: 'Emergency Activation',
    shortName: 'Emergency',
    tone: 'pink',
    price: '₹999',
    billingPeriod: 'year',
    summary: 'For families looking for emergency coordination without regular visits.',
    features: [
      '24x7 emergency helpline',
      'Ambulance and doctor coordination',
      'Family notification',
      'Local transport arrangement',
      'Caregiver assistance for up to two hours during one activation',
    ],
    comparisonCells: {
      visitFrequency: 'On activation',
      visitLength: '—',
      helpline24x7: '✓',
      emergencyCoordination: '✓',
      basicWellbeingCheck: '—',
      bpCheck: '—',
      medicineReminders: '—',
      homeSafetyObservation: '—',
      whatsappFamilyReport: '—',
      medicinePickupGroceries: '—',
      doctorCoordination: '✓',
      advancedChecksAndAdmission: '—',
    },
  },
  {
    slug: 'care-lite',
    name: 'Care Lite',
    shortName: 'Care Lite',
    tone: 'peach',
    price: '₹999',
    billingPeriod: 'month',
    summary: 'For largely independent parents who would benefit from regular weekly check-ins.',
    features: [
      'One visit every week',
      '20–30 minutes per visit',
      'Basic wellbeing check',
      'Conversation and emotional support',
      'Basic home safety observation',
      'Weekly family update',
    ],
    comparisonCells: {
      visitFrequency: 'Weekly',
      visitLength: '20–30 min',
      helpline24x7: '—',
      emergencyCoordination: '—',
      basicWellbeingCheck: '✓',
      bpCheck: '—',
      medicineReminders: '—',
      homeSafetyObservation: 'Basic',
      whatsappFamilyReport: 'Weekly',
      medicinePickupGroceries: '—',
      doctorCoordination: '—',
      advancedChecksAndAdmission: '—',
    },
  },
  {
    slug: 'basic',
    name: 'Basic',
    shortName: 'Basic',
    tone: 'lime',
    price: '₹2,499',
    billingPeriod: 'month',
    summary: 'For families who want consistent daily monitoring.',
    features: [
      'Daily home visits',
      '20–30 minutes per visit',
      'BP check',
      'Medicine reminders',
      'Five-point home safety observation',
      'Daily WhatsApp family report',
      'Emergency coordination',
    ],
    comparisonCells: {
      visitFrequency: 'Daily',
      visitLength: '20–30 min',
      helpline24x7: '—',
      emergencyCoordination: '✓',
      basicWellbeingCheck: '✓',
      bpCheck: '✓',
      medicineReminders: '✓',
      homeSafetyObservation: 'Five-point',
      whatsappFamilyReport: 'Daily',
      medicinePickupGroceries: '—',
      doctorCoordination: '—',
      advancedChecksAndAdmission: '—',
    },
  },
  {
    slug: 'plus',
    name: 'Plus',
    shortName: 'Plus',
    tone: 'yellow',
    price: '₹4,499',
    billingPeriod: 'month',
    summary: 'For parents who need additional practical assistance.',
    featuresIntro: 'Everything in Basic, plus:',
    features: [
      '30–45 minutes per daily visit',
      'Medicine pickup: two trips per month',
      'Grocery assistance: two trips per month',
      'Weekly pill-box audit',
      'Doctor appointment coordination',
      'Detailed daily report',
    ],
    comparisonCells: {
      visitFrequency: 'Daily',
      visitLength: '30–45 min',
      helpline24x7: '—',
      emergencyCoordination: '✓',
      basicWellbeingCheck: '✓',
      bpCheck: '✓',
      medicineReminders: '✓',
      homeSafetyObservation: 'Five-point',
      whatsappFamilyReport: 'Detailed daily',
      medicinePickupGroceries: '2 + 2 trips / month',
      doctorCoordination: '✓',
      advancedChecksAndAdmission: '—',
    },
  },
  {
    slug: 'advance',
    name: 'Advance',
    shortName: 'Advance',
    tone: 'plum',
    price: '₹6,999',
    billingPeriod: 'month',
    summary: 'For families looking for a more comprehensive support arrangement.',
    featuresIntro: 'Everything in Plus, plus:',
    features: [
      '60–90 minutes per daily visit',
      'One doctor escort per month',
      'Basic blood sugar check',
      'Hospital admission coordination',
      'Test report collection',
      'Priority emergency response',
      'Four additional errands per month',
    ],
    comparisonCells: {
      visitFrequency: 'Daily',
      visitLength: '60–90 min',
      helpline24x7: '—',
      emergencyCoordination: 'Priority',
      basicWellbeingCheck: '✓',
      bpCheck: '✓',
      medicineReminders: '✓',
      homeSafetyObservation: 'Five-point',
      whatsappFamilyReport: 'Detailed daily',
      medicinePickupGroceries: 'Plus 4 errands',
      doctorCoordination: 'Escort ×1 / month',
      advancedChecksAndAdmission: '✓',
    },
  },
] as const;

export const COMPARISON_ROWS: ReadonlyArray<{
  key: ComparisonRowKey;
  label: string;
}> = [
  { key: 'visitFrequency', label: 'Visit frequency' },
  { key: 'visitLength', label: 'Visit length' },
  { key: 'helpline24x7', label: '24x7 emergency helpline' },
  { key: 'emergencyCoordination', label: 'Emergency coordination' },
  { key: 'basicWellbeingCheck', label: 'Basic wellbeing check' },
  { key: 'bpCheck', label: 'BP check' },
  { key: 'medicineReminders', label: 'Medicine reminders' },
  { key: 'homeSafetyObservation', label: 'Home safety observation' },
  { key: 'whatsappFamilyReport', label: 'WhatsApp family report' },
  { key: 'medicinePickupGroceries', label: 'Medicine pickup / groceries' },
  { key: 'doctorCoordination', label: 'Doctor coordination' },
  {
    key: 'advancedChecksAndAdmission',
    label: 'Blood sugar check · test reports · hospital admission',
  },
];

export function getPlanBySlug(slug: string | null | undefined): PlanDefinition | null {
  if (!slug) return null;
  const normalized = slug.trim().toLowerCase();
  return PLANS.find((plan) => plan.slug === normalized) ?? null;
}

export function buildPlanEnquiryMessage(plan: PlanDefinition): string {
  return `I would like to know more about the ${plan.name} plan.`;
}
