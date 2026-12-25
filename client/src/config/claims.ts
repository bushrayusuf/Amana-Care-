export type ServiceCardTone = 'pink' | 'yellow' | 'peach' | 'lime';

export interface ServiceItem {
  number: string;
  anchorId: string;
  title: string;
  tone: ServiceCardTone;
  shortText: string;
  longText: string;
  imageSlot: string;
  imageLabel: string;
}

export interface TrustMeasure {
  id: string;
  title: string;
  description: string;
  showOnAbout: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  approved: boolean;
}

export const NON_MEDICAL_EMERGENCY_DISCLAIMER =
  'Amana Care is a non-medical elder support and coordination service and is not an emergency medical service. In a medical emergency, contact local emergency services immediately.';

export const DISTANCE_CHECKLIST: readonly string[] = [
  'When your parents benefit from regular check-ins and practical support at home.',
  'When basic BP measurements or family WhatsApp reports help keep you informed.',
  'When a doctor visit or hospital formality needs local coordination.',
  'When a doctor prescribes a lab test and a sample needs to be collected from home.',
  'When you simply wish someone local could coordinate and keep you updated.',
];

export const PROVIDED_SERVICES_LIST: readonly string[] = [
  'Regular home visits (according to your selected plan).',
  'Basic BP checking where included in the plan (measurement only, not diagnosis or treatment).',
  'Free home sample collection for doctor-prescribed laboratory tests.',
  'WhatsApp reports according to your selected plan.',
  'Doctor coordination assistance (not direct medical consultation).',
  '24×7 emergency helpline and coordination support.',
];

export const SERVICES: readonly ServiceItem[] = [
  {
    number: '01',
    anchorId: 'home-visits',
    title: 'Regular Home Visits',
    tone: 'pink',
    shortText:
      'A familiar local presence to check on your parents at home according to the schedule and duration of your selected plan.',
    longText:
      'Depending on your chosen plan, our team visits your parents 3 times a week or daily (for 20–30 minutes in Plus or 45–50 minutes in Advance), spends calm time with them, and notices everyday changes in routine or comfort.',
    imageSlot: 'service-home-visits',
    imageLabel: 'Warm home visit and conversation',
  },
  {
    number: '02',
    anchorId: 'wellbeing-monitoring',
    title: 'Basic BP Checking',
    tone: 'yellow',
    shortText:
      'Basic blood pressure measurement (where included in the plan) — observation and recording, never medical diagnosis or treatment.',
    longText:
      "Included across our monthly plans (Care Lite, Basic, Plus, and Advance), we perform basic BP measurement and note readings so your family can share them with your parents' doctor. This is strictly a basic measurement service, not medical diagnosis or treatment.",
    imageSlot: 'service-wellbeing-monitoring',
    imageLabel: 'Basic BP measurement during a home visit',
  },
  {
    number: '03',
    anchorId: 'sample-collection',
    title: 'Prescribed Lab Sample Collection',
    tone: 'peach',
    shortText:
      'Free home sample collection across all plans when a doctor has prescribed a laboratory test.',
    longText:
      "If a doctor has prescribed a laboratory test, a sample will be collected free of cost from your home. If you have a preferred or recommended laboratory, the sample can be sent there for testing, subject to the laboratory's availability and service coverage. Actual laboratory testing charges are separate.",
    imageSlot: 'service-medicine-reminders',
    imageLabel: 'Coordinating home lab sample collection',
  },
  {
    number: '04',
    anchorId: 'family-updates',
    title: 'Family WhatsApp Reports',
    tone: 'lime',
    shortText:
      'Stay informed from another city or country with structured WhatsApp reports across all monthly plans.',
    longText:
      'No more guessing from brief phone calls. Across our monthly plans (Care Lite, Basic — 3 times a week, Plus, and Advance), you receive regular WhatsApp reports so you know how your parents are doing.',
    imageSlot: 'service-family-updates',
    imageLabel: 'Sharing calm updates across time zones',
  },
  {
    number: '05',
    anchorId: 'doctor-hospital-coordination',
    title: 'Doctor Coordination',
    tone: 'pink',
    shortText:
      'Assistance with appointment arrangements and doctor-visit coordination across all plans.',
    longText:
      'Doctor coordination means practical assistance with scheduling and local coordination, not direct medical consultation. Included across Emergency Activation, Care Lite, Basic, Plus, and Advance plans.',
    imageSlot: 'service-doctor-coordination',
    imageLabel: 'Coordinating appointments and local support',
  },
  {
    number: '06',
    anchorId: 'emergency-coordination',
    title: '24×7 Emergency Helpline & Coordination',
    tone: 'yellow',
    shortText:
      '24×7 emergency helpline availability across all plans for telephone helpline and coordination support.',
    longText:
      'When an urgent situation arises, our 24×7 emergency helpline offers telephone coordination support and helps notify family members. Helpline availability is coordination support only, not guaranteed emergency medical response or ambulance availability.',
    imageSlot: 'service-emergency-coordination',
    imageLabel: '24x7 local helpline and family coordination',
  },
];

export const STATS_ITEMS: ReadonlyArray<{ value: string; label: string }> = [
  { value: '24×7', label: 'Helpline & coordination support' },
  { value: '5', label: 'Flexible care plans' },
  { value: 'Free', label: 'Prescribed lab sample pickup (all plans)' },
];

export const TRUST_MEASURES: readonly TrustMeasure[] = [
  {
    id: 'police-verification',
    title: 'Police verification',
    description: 'Every member of our staff is police-verified.',
    showOnAbout: true,
  },
  {
    id: 'company-id',
    title: 'Company ID cards',
    description: 'Our team carries company identification at every visit.',
    showOnAbout: true,
  },
  {
    id: 'gps-tracked',
    title: 'GPS-tracked visits',
    description: 'Visits are tracked so you know they happened.',
    showOnAbout: true,
  },
  {
    id: 'meet-before-start',
    title: 'Meet before you start',
    description: 'Meet the staff member before service begins.',
    showOnAbout: true,
  },
  {
    id: 'staff-replacement',
    title: 'Staff replacement',
    description: 'Parents uncomfortable? We replace the staff member.',
    showOnAbout: false,
  },
  {
    id: 'insurance-arrangements',
    title: 'Insurance arrangements',
    description: 'Insurance arrangements are in place for our service.',
    showOnAbout: false,
  },
];

export const WORRY_CARDS: ReadonlyArray<{
  id: string;
  question: string;
  tag: string;
  text: string;
}> = [
  {
    id: 'daily-worry',
    question: 'Who checks on them?',
    tag: 'The daily worry',
    text: "A phone call can say 'all fine'. Regular visits and WhatsApp reports give your family clearer updates.",
  },
  {
    id: 'practical-worry',
    question: 'Who helps coordinate doctor visits?',
    tag: 'The practical worry',
    text: 'Doctor coordination and free prescribed home sample collection — handled locally according to your plan.',
  },
  {
    id: 'helpless-feeling',
    question: 'Who can coordinate when I am far away?',
    tag: 'The helpless feeling',
    text: 'Amana Care — dependable local support and 24×7 helpline coordination, just a message or call away.',
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'nursing-service',
    question: 'Is Amana Care a nursing service?',
    answer:
      'No. Amana Care is a non-medical elder support and coordination service. We do not provide nursing treatment, medical consultation, or medical procedures.',
    approved: true,
  },
  {
    id: 'injections',
    question: 'Can you administer injections or provide medical diagnosis?',
    answer:
      'No. We do not provide injections, nursing treatment, medical diagnosis, or treatment. BP checking is strictly a basic measurement service, and doctor coordination means practical coordination assistance only.',
    approved: true,
  },
  {
    id: '24-hour-care',
    question: 'Do you provide 24-hour or overnight live-in care?',
    answer:
      'We do not offer live-in or overnight caregiving or 24×7 physical staff availability. Our 24×7 emergency helpline provides telephone helpline and coordination support across all plans, while scheduled home visits follow your selected plan.',
    approved: true,
  },
  {
    id: 'updates-from-abroad',
    question: 'Can we receive updates from abroad?',
    answer:
      'Yes. Families living in another city or abroad stay informed through WhatsApp reports where included in your selected plan (for example, 3 times a week in the Basic plan).',
    approved: true,
  },
  {
    id: 'meet-staff',
    question: 'Can we choose or meet the staff?',
    answer:
      'You can meet the staff member before service begins. If your parents are not comfortable with a staff member, we replace them.',
    approved: true,
  },
  {
    id: 'diagnostic-tests',
    question: 'How does free home sample collection work?',
    answer:
      "If a doctor has prescribed a laboratory test, a sample will be collected free of cost from your home under every subscription plan. If you have a preferred or recommended laboratory, the sample can be sent there for testing, subject to the laboratory's availability and service coverage. Actual laboratory test charges are paid separately; Amana Care does not operate its own laboratory and does not guarantee lab availability or report delivery times.",
    approved: true,
  },
  {
    id: 'service-area',
    question: 'Where is Amana Care available?',
    answer: 'Our service area is Aligarh, Uttar Pradesh, India.',
    approved: true,
  },
  {
    id: 'additional-charges',
    question: 'Are laboratory tests or external medical costs included in plan prices?',
    answer:
      'No. Plan prices cover Amana Care support and coordination as listed on each plan. Laboratory testing charges, doctor consultation fees, and external third-party charges are separate. Please contact our team for complete plan details.',
    approved: true,
  },
];

export const ABOUT_PROMISES: ReadonlyArray<{
  title: string;
  tone: 'pink' | 'yellow' | 'peach' | 'lime';
  description: string;
}> = [
  {
    title: 'Presence',
    tone: 'pink',
    description:
      'Nothing replaces a real person checking in locally. We visit according to your selected plan.',
  },
  {
    title: 'Honesty',
    tone: 'yellow',
    description:
      'We are non-medical, and we say so clearly. We offer coordination assistance and basic BP measurement — never medical diagnosis or treatment.',
  },
  {
    title: 'Transparency',
    tone: 'peach',
    description:
      'Clear plan terms and regular WhatsApp reports (as per your plan) — so your family stays informed across distances.',
  },
  {
    title: 'Respect',
    tone: 'lime',
    description:
      "Your parents' comfort comes first. If they are not comfortable with a staff member, we replace them.",
  },
];
