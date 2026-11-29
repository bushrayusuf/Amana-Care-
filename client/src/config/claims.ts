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
  /** Draft FAQ answers 2–8 require owner confirmation before launch. */
  approved: boolean;
}

export const NON_MEDICAL_EMERGENCY_DISCLAIMER =
  'Amana Care is not an emergency medical service. In a medical emergency, contact local emergency services immediately.';

export const DISTANCE_CHECKLIST: readonly string[] = [
  'When your parents need help with everyday activities.',
  'When medicines need checking or reminders.',
  'When a doctor or hospital visit needs coordination.',
  'When an unexpected situation leaves you worried from another country.',
  'When you simply wish someone could visit and check that everything is alright.',
];

export const PROVIDED_SERVICES_LIST: readonly string[] = [
  'Regular home visits.',
  'Basic wellbeing and BP checks, where included in the plan.',
  'Medicine reminders and verification.',
  'Home safety observations.',
  'Family updates through WhatsApp.',
  'Doctor appointment and hospital coordination.',
  'Emergency assistance and coordination.',
];

export const SERVICES: readonly ServiceItem[] = [
  {
    number: '01',
    anchorId: 'home-visits',
    title: 'Regular Home Visits',
    tone: 'pink',
    shortText:
      'A familiar local presence to check on your parents, spend time with them and understand their everyday needs.',
    longText:
      'The same friendly face, visit after visit. Our team sits with your parents, talks with them, notices small changes in mood, appetite or routine, and understands what a good day looks like for them — so that your family never has to guess.',
    imageSlot: 'service-home-visits',
    imageLabel: 'Warm home visit and conversation',
  },
  {
    number: '02',
    anchorId: 'wellbeing-monitoring',
    title: 'Wellbeing Monitoring',
    tone: 'yellow',
    shortText:
      'Basic BP monitoring and other checks according to the selected service plan.',
    longText:
      "Depending on your plan, we take blood pressure readings and other basic checks and record them, so trends are visible to you and to your parents' doctor. This is observation and recording — not diagnosis or treatment.",
    imageSlot: 'service-wellbeing-monitoring',
    imageLabel: 'Routine wellbeing observation and recording',
  },
  {
    number: '03',
    anchorId: 'medicine-reminders',
    title: 'Medicine Reminders',
    tone: 'peach',
    shortText:
      'Helping parents stay mindful of their medication routine and informing family members about concerns.',
    longText:
      'We help parents stay on top of their medication routine, verify that the right medicines are being taken at the right time, and let you know if something looks missed, mixed up or running low.',
    imageSlot: 'service-medicine-reminders',
    imageLabel: 'Organizing daily medicine reminders',
  },
  {
    number: '04',
    anchorId: 'family-updates',
    title: 'Family Updates',
    tone: 'lime',
    shortText:
      'Stay informed through WhatsApp updates, including visit reports and photographs according to the selected plan.',
    longText:
      'No more waiting for the weekly phone call. After each visit you receive a WhatsApp report — and, depending on the plan, photographs — so you know how your parents are doing even from another country.',
    imageSlot: 'service-family-updates',
    imageLabel: 'Sharing calm updates across time zones',
  },
  {
    number: '05',
    anchorId: 'doctor-hospital-coordination',
    title: 'Doctor & Hospital Coordination',
    tone: 'pink',
    shortText:
      'Assistance with appointment arrangements, doctor visits and hospital-related coordination.',
    longText:
      'From booking appointments to arranging for someone to accompany your parents and coordinating hospital formalities, we handle the running around that is so hard to manage from far away.',
    imageSlot: 'service-doctor-coordination',
    imageLabel: 'Coordinating appointments and local transport',
  },
  {
    number: '06',
    anchorId: 'emergency-coordination',
    title: 'Emergency Coordination',
    tone: 'yellow',
    shortText:
      'Help coordinate ambulance arrangements, hospital assistance and family notifications when an emergency occurs.',
    longText:
      'When something goes wrong, every minute counts. Our 24x7 emergency provision coordinates ambulance and doctor arrangements, local transport, hospital assistance — and keeps the whole family informed.',
    imageSlot: 'service-emergency-coordination',
    imageLabel: '24x7 local coordination and family alerts',
  },
];

export const STATS_ITEMS: ReadonlyArray<{ value: string; label: string }> = [
  { value: '24x7', label: 'Emergency helpline' },
  { value: '5', label: 'Flexible care plans' },
  { value: '100%', label: 'Police-verified staff' },
];

export const SAMPLE_COLLECTION_STEPS: readonly string[] = [
  'Request a sample collection.',
  'Schedule a convenient home visit.',
  'Sample collection is arranged.',
  'The sample is delivered to your preferred laboratory.',
  'Reports are collected and shared with your family.',
];

export const SAMPLE_COLLECTION_FREE_ITEMS: readonly string[] = [
  'Sample collection coordination',
  'Sample delivery',
  'Report collection',
  'Report sharing',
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
    text: "A phone call can say 'all fine'. A familiar face notices what a call never will.",
  },
  {
    id: 'practical-worry',
    question: 'Who helps when they need to visit a doctor?',
    tag: 'The practical worry',
    text: 'Appointments, transport and hospital formalities — handled by someone local. Depending on your plan.',
  },
  {
    id: 'helpless-feeling',
    question: 'Who can be physically present when I cannot?',
    tag: 'The helpless feeling',
    text: 'Amana Care — a dependable local presence, just an enquiry away.',
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'nursing-service',
    question: 'Is Amana Care a nursing service?',
    answer:
      'No. Amana Care is a non-medical elder support service. We do not provide nursing treatment or medical procedures.',
    approved: true,
  },
  {
    id: 'injections',
    question: 'Can you administer injections?',
    answer:
      'No. We do not provide injections, nursing treatment or medical procedures. Where medical care is needed, we coordinate with qualified professionals.',
    approved: false,
  },
  {
    id: '24-hour-care',
    question: 'Do you provide 24-hour care?',
    answer:
      'We do not offer live-in or overnight caregiving. Regular visits follow your selected plan. Please contact us for the details of our 24x7 emergency coordination.',
    approved: false,
  },
  {
    id: 'updates-from-abroad',
    question: 'Can we receive updates from abroad?',
    answer:
      'Yes. Family updates are shared on WhatsApp. How often, and what they include, depends on your plan.',
    approved: false,
  },
  {
    id: 'meet-staff',
    question: 'Can we choose or meet the staff?',
    answer:
      'You can meet the staff member before service begins. If your parents are not comfortable with a staff member, we replace them.',
    approved: false,
  },
  {
    id: 'diagnostic-tests',
    question: 'Can we arrange diagnostic tests?',
    answer:
      'We coordinate home sample collection, delivery to your chosen laboratory and report sharing. Laboratory charges are paid directly to the laboratory.',
    approved: false,
  },
  {
    id: 'service-area',
    question: 'Where is Amana Care available?',
    answer: 'Our service area is Aligarh, Uttar Pradesh, India.',
    approved: false,
  },
  {
    id: 'additional-charges',
    question: 'Are there any additional charges?',
    answer:
      'Service terms, limits and additional charges apply. Laboratory test charges are paid separately. Please contact our team for complete details.',
    approved: false,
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
      'Nothing replaces a real person walking through the door. We make sure someone local does.',
  },
  {
    title: 'Honesty',
    tone: 'yellow',
    description:
      'We are non-medical, and we say so clearly. We coordinate with doctors; we never pretend to be one.',
  },
  {
    title: 'Transparency',
    tone: 'peach',
    description:
      'Visit reports, photographs and updates on WhatsApp — so you always know what is happening. As per your plan.',
  },
  {
    title: 'Respect',
    tone: 'lime',
    description:
      "Your parents' comfort comes first. If they are not comfortable with a staff member, we replace them.",
  },
];
