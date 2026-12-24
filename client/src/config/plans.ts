export type PlanSlug = 'emergency' | 'care-lite' | 'basic' | 'plus' | 'advance';

export type PlanCardTone = 'pink' | 'peach' | 'lime' | 'yellow' | 'plum';

export type ComparisonRowKey =
  | 'visitSchedule'
  | 'visitDuration'
  | 'helpline24x7'
  | 'emergencyCoordination'
  | 'bpCheck'
  | 'whatsappReports'
  | 'doctorCoordination'
  | 'homeSampleCollection';

export type ComparisonCellValue = '✓' | '—' | string;

export interface PlanDefinition {
  slug: PlanSlug;
  name: string;
  shortName: string;
  tone: PlanCardTone;
  price: string;
  billingPeriod: 'year' | 'month';
  summary: string;
  features: readonly string[];
  comparisonCells: Record<ComparisonRowKey, ComparisonCellValue>;
}

export const FREE_SAMPLE_COLLECTION_WORDING =
  "If a doctor has prescribed a laboratory test, a sample will be collected free of cost from your home. If you have a preferred or recommended laboratory, the sample can be sent there for testing, subject to the laboratory's availability and service coverage.";

export const FREE_SAMPLE_COLLECTION_CONDITIONS =
  'Laboratory testing charges are paid separately to the laboratory. Amana Care does not operate its own laboratory and does not guarantee laboratory availability or report delivery times.';

export const PLANS: readonly PlanDefinition[] = [
  {
    slug: 'emergency',
    name: 'Emergency Activation',
    shortName: 'Emergency',
    tone: 'pink',
    price: '₹999',
    billingPeriod: 'year',
    summary: 'For families seeking on-activation emergency coordination without regular visits.',
    features: [
      '24×7 emergency helpline availability (helpline & coordination support)',
      'Emergency & doctor coordination assistance',
      'Family notification during urgent situations',
      'Local transport coordination (subject to availability)',
      'Caregiver assistance for up to two hours during one activation',
      'Free home sample collection for doctor-prescribed laboratory tests',
    ],
    comparisonCells: {
      visitSchedule: 'On activation',
      visitDuration: '—',
      helpline24x7: '✓',
      emergencyCoordination: '✓',
      bpCheck: '—',
      whatsappReports: '—',
      doctorCoordination: '✓',
      homeSampleCollection: '✓',
    },
  },
  {
    slug: 'care-lite',
    name: 'Care Lite',
    shortName: 'Care Lite',
    tone: 'peach',
    price: '₹999',
    billingPeriod: 'month',
    summary: 'Helpline coordination, basic BP checking, and doctor coordination.',
    features: [
      '24×7 emergency helpline availability (helpline & coordination support)',
      'Emergency coordination',
      'Basic BP checking (measurement service only, not diagnosis or treatment)',
      'Doctor coordination (appointment & coordination assistance)',
      'Free home sample collection for doctor-prescribed laboratory tests',
    ],
    comparisonCells: {
      visitSchedule: '—',
      visitDuration: '—',
      helpline24x7: '✓',
      emergencyCoordination: '✓',
      bpCheck: '✓',
      whatsappReports: '—',
      doctorCoordination: '✓',
      homeSampleCollection: '✓',
    },
  },
  {
    slug: 'basic',
    name: 'Basic',
    shortName: 'Basic',
    tone: 'lime',
    price: '₹2,499',
    billingPeriod: 'month',
    summary: 'Regular support with home visits and WhatsApp reports three times a week.',
    features: [
      '24×7 emergency helpline availability (helpline & coordination support)',
      'Home visits 3 times a week (not daily)',
      'WhatsApp reports 3 times a week',
      'Doctor coordination (appointment & coordination assistance)',
      'Free home sample collection for doctor-prescribed laboratory tests',
    ],
    comparisonCells: {
      visitSchedule: '3 times a week',
      visitDuration: '—',
      helpline24x7: '✓',
      emergencyCoordination: '—',
      bpCheck: '—',
      whatsappReports: '3 times a week',
      doctorCoordination: '✓',
      homeSampleCollection: '✓',
    },
  },
  {
    slug: 'plus',
    name: 'Plus',
    shortName: 'Plus',
    tone: 'yellow',
    price: '₹4,499',
    billingPeriod: 'month',
    summary: 'Daily 20–30 minute home visits with 24×7 emergency helpline support.',
    features: [
      'Daily home visits',
      '20–30 minutes per visit',
      '24×7 emergency helpline availability (helpline & coordination support)',
      'Free home sample collection for doctor-prescribed laboratory tests',
    ],
    comparisonCells: {
      visitSchedule: 'Daily',
      visitDuration: '20–30 min',
      helpline24x7: '✓',
      emergencyCoordination: '—',
      bpCheck: '—',
      whatsappReports: '—',
      doctorCoordination: '—',
      homeSampleCollection: '✓',
    },
  },
  {
    slug: 'advance',
    name: 'Advance',
    shortName: 'Advance',
    tone: 'plum',
    price: '₹6,999',
    billingPeriod: 'month',
    summary: 'Extended 45–50 minute home visits with 24×7 emergency helpline support.',
    features: [
      'Home visits lasting 45–50 minutes',
      '24×7 emergency helpline availability (helpline & coordination support)',
      'Free home sample collection for doctor-prescribed laboratory tests',
    ],
    comparisonCells: {
      visitSchedule: 'Scheduled (confirm frequency)',
      visitDuration: '45–50 min',
      helpline24x7: '✓',
      emergencyCoordination: '—',
      bpCheck: '—',
      whatsappReports: '—',
      doctorCoordination: '—',
      homeSampleCollection: '✓',
    },
  },
] as const;

export const COMPARISON_ROWS: ReadonlyArray<{
  key: ComparisonRowKey;
  label: string;
}> = [
  { key: 'visitSchedule', label: 'Home visits' },
  { key: 'visitDuration', label: 'Visit duration' },
  { key: 'helpline24x7', label: '24×7 emergency helpline (coordination)' },
  { key: 'emergencyCoordination', label: 'Emergency coordination' },
  { key: 'bpCheck', label: 'Basic BP checking (measurement only)' },
  { key: 'whatsappReports', label: 'WhatsApp reports' },
  { key: 'doctorCoordination', label: 'Doctor coordination' },
  { key: 'homeSampleCollection', label: 'Free home sample collection (doctor-prescribed)' },
];

export function getPlanBySlug(slug: string | null | undefined): PlanDefinition | null {
  if (!slug) return null;
  const normalized = slug.trim().toLowerCase();
  return PLANS.find((plan) => plan.slug === normalized) ?? null;
}

export function buildPlanEnquiryMessage(plan: PlanDefinition): string {
  return `I would like to know more about the ${plan.name} plan.`;
}
