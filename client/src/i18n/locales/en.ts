import {
  ABOUT_PROMISES,
  DISTANCE_CHECKLIST,
  FAQ_ITEMS,
  NON_MEDICAL_EMERGENCY_DISCLAIMER,
  PROVIDED_SERVICES_LIST,
  SERVICES,
  STATS_ITEMS,
  TRUST_MEASURES,
  WORRY_CARDS,
} from '../../config/claims.js';
import {
  COMPARISON_ROWS,
  FREE_SAMPLE_COLLECTION_CONDITIONS,
  FREE_SAMPLE_COLLECTION_WORDING,
  PLANS,
  buildPlanEnquiryMessage,
} from '../../config/plans.js';
import { siteConfig } from '../../config/siteConfig.js';
import type { TranslationDictionary } from '../types.js';

function mapById<T extends { id?: string; anchorId?: string }>(
  list: readonly T[],
  keyProp: 'id' | 'anchorId',
) {
  return Object.fromEntries(list.map((item) => [item[keyProp]!, item]));
}

const planMap = Object.fromEntries(
  PLANS.map((plan) => [
    plan.slug,
    {
      name: plan.name,
      shortName: plan.shortName,
      billingPeriodLabel: {
        year: 'year',
        month: 'month',
      },
      summary: plan.summary,
      features: plan.features,
      comparisonCells: plan.comparisonCells,
      enquiryPrefillMessage: buildPlanEnquiryMessage(plan),
    },
  ]),
) as TranslationDictionary['home']['plansSection']['plans'];

const servicesByAnchor = mapById(SERVICES, 'anchorId') as Record<
  string,
  (typeof SERVICES)[number]
>;
const trustById = mapById(TRUST_MEASURES, 'id') as Record<
  string,
  (typeof TRUST_MEASURES)[number]
>;
const worryById = mapById(WORRY_CARDS, 'id') as Record<
  string,
  (typeof WORRY_CARDS)[number]
>;
const faqById = mapById(FAQ_ITEMS, 'id') as Record<string, (typeof FAQ_ITEMS)[number]>;

export const en: TranslationDictionary = {
  meta: {
    brandName: siteConfig.brandName,
    tagline: siteConfig.tagline,
    serviceArea: siteConfig.serviceArea,
    nonMedicalEmergencyDisclaimer: NON_MEDICAL_EMERGENCY_DISCLAIMER,
  },
  languageSelector: {
    label: 'Language',
    selectAriaLabel: 'Select website language',
  },
  nav: {
    skipToContent: 'Skip to main content',
    primaryNavAria: 'Primary navigation',
    mobileNavAria: 'Mobile navigation',
    homeAriaLabel: 'Amana Care — Home',
    openMenuAria: 'Open navigation menu',
    closeMenuAria: 'Close navigation menu',
    home: 'Home',
    about: 'About',
    services: 'Services',
    plans: 'Plans',
    faq: 'FAQ',
    contact: 'Contact',
    talkToTeam: 'Talk to Our Team',
    backToTopAria: 'Back to top',
  },
  floatingContact: {
    whatsappLabel: 'WhatsApp',
    whatsappTooltip: 'Chat with Amana Care on WhatsApp',
    whatsappAriaLabel: 'Chat with Amana Care on WhatsApp (opens in a new tab)',
    whatsappPrefillMessage:
      'Hello Amana Care, I would like to know more about your services and subscription plans.',
    callUsLabel: 'Call Us',
    callUsTooltip: 'Call Amana Care',
    callUsAriaLabel: 'Call Amana Care at {phone}',
  },
  footer: {
    brandDescription:
      'Non-medical elder support and coordination in Aligarh — a dependable local presence for families who live far away.',
    connectWithUs: 'Connect with us',
    explore: 'Explore',
    servicesHeading: 'Services',
    talkToUs: 'Talk to us',
    serviceLinks: {
      homeVisits: 'Home visits',
      sampleCollection: 'Free home sample collection',
      doctorCoordination: 'Doctor coordination',
      emergencyCoordination: '24×7 helpline & coordination',
    },
    contactPageLink: 'Contact page',
    phoneNotProvided: 'Phone: Not yet provided',
    emailNotProvided: 'Email: Not yet provided',
    copyrightTemplate: '© {year} {brand}. {tagline}',
    bottomDisclaimer:
      'Non-medical elder support & coordination · Not a nursing or emergency medical service',
    socialAria: {
      facebook: 'Amana Care on Facebook (opens in a new tab)',
      instagram: 'Amana Care on Instagram (opens in a new tab)',
      linkedin: 'Amana Care on LinkedIn (opens in a new tab)',
    },
    socialNames: {
      facebook: 'Facebook',
      instagram: 'Instagram',
      linkedin: 'LinkedIn',
    },
  },
  finalCta: {
    heading: 'A little closer, even when you are far away.',
    description:
      'Your parents have spent years being there for you. Now, when distance makes it difficult for you to be there every day, let us help bridge that gap.',
    button: 'Talk to Our Team',
  },
  home: {
    seoTitle: 'Amana Care | Non-Medical Elder Support in Aligarh',
    seoDescription:
      'Local, non-medical elder support in Aligarh for families living far away. Regular home visits, basic BP checking, free doctor-prescribed home sample collection, doctor coordination and 24×7 helpline coordination.',
    hero: {
      pill: 'Aligarh · Non-medical elder support',
      headingStart: 'Because being far away should never mean being ',
      headingAccent: 'helpless.',
      subtitle:
        'Your family. Your parents. Our local presence. Non-medical elder support in Aligarh — scheduled home visits, basic BP checking, free doctor-prescribed home sample collection, doctor coordination and 24×7 helpline support.',
      exploreBtn: 'Explore Our Services',
      talkBtn: 'Talk to Our Team',
      imageAlt:
        'An older couple seated outdoors on a veranda bench smiling and holding hands with family, while an attendant brings refreshments on a tray.',
    },
    distance: {
      pill: 'THE DISTANCE IS REAL',
      heading: 'Your concern is even bigger.',
      subtitle:
        'A phone call can tell you that everything is fine. But sometimes, you need someone local who can coordinate and be there.',
      checklist: DISTANCE_CHECKLIST,
      callout:
        'You cannot always be physically present. But you can make sure someone local is there to support them.',
      imageAlt:
        'An older couple sitting together on a living room sofa smiling and waving during a smartphone video call with their son.',
    },
    whatIs: {
      pill: 'WHAT IS AMANA CARE?',
      heading: 'Amana Care is a bridge between parents and the children who love them.',
      subtitle:
        "A local, non-medical elder support service for families whose elderly parents live in Aligarh. We don't replace your presence — we help bridge the distance.",
      providedList: PROVIDED_SERVICES_LIST,
      varyNote: 'Services vary by plan.',
      aboutButton: 'About Amana Care',
      imageAlt:
        'An older couple and a younger woman smiling together on a living room sofa while a uniformed attendant stands nearby.',
    },
    servicesSection: {
      pill: 'WHAT WE DO',
      heading: 'More than a visit. A reassuring connection.',
      readMore: 'Read more',
      showLess: 'Show less',
      varyNote: 'Services and inclusions depend on your selected plan.',
      seeComparisonBtn: 'See which plan includes what',
      items: {
        'home-visits': {
          title: servicesByAnchor['home-visits']!.title,
          shortText: servicesByAnchor['home-visits']!.shortText,
          longText: servicesByAnchor['home-visits']!.longText,
          imageAlt: servicesByAnchor['home-visits']!.imageLabel,
        },
        'wellbeing-monitoring': {
          title: servicesByAnchor['wellbeing-monitoring']!.title,
          shortText: servicesByAnchor['wellbeing-monitoring']!.shortText,
          longText: servicesByAnchor['wellbeing-monitoring']!.longText,
          imageAlt: servicesByAnchor['wellbeing-monitoring']!.imageLabel,
        },
        'sample-collection': {
          title: servicesByAnchor['sample-collection']!.title,
          shortText: servicesByAnchor['sample-collection']!.shortText,
          longText: servicesByAnchor['sample-collection']!.longText,
          imageAlt: servicesByAnchor['sample-collection']!.imageLabel,
        },
        'family-updates': {
          title: servicesByAnchor['family-updates']!.title,
          shortText: servicesByAnchor['family-updates']!.shortText,
          longText: servicesByAnchor['family-updates']!.longText,
          imageAlt: servicesByAnchor['family-updates']!.imageLabel,
        },
        'doctor-hospital-coordination': {
          title: servicesByAnchor['doctor-hospital-coordination']!.title,
          shortText: servicesByAnchor['doctor-hospital-coordination']!.shortText,
          longText: servicesByAnchor['doctor-hospital-coordination']!.longText,
          imageAlt: servicesByAnchor['doctor-hospital-coordination']!.imageLabel,
        },
        'emergency-coordination': {
          title: servicesByAnchor['emergency-coordination']!.title,
          shortText: servicesByAnchor['emergency-coordination']!.shortText,
          longText: servicesByAnchor['emergency-coordination']!.longText,
          imageAlt: servicesByAnchor['emergency-coordination']!.imageLabel,
        },
      },
    },
    plansSection: {
      pill: 'OUR SERVICE PLANS',
      heading: 'Choose the support that suits your family.',
      compareAllBtn: 'Compare all plans',
      viewDetails: 'View details',
      hideDetails: 'Hide details',
      enquireBtn: 'Enquire about this plan',
      freeSampleBadgeTitle: 'Free home sample collection (included in all plans)',
      freeSampleWording: FREE_SAMPLE_COLLECTION_WORDING,
      freeSampleConditions: FREE_SAMPLE_COLLECTION_CONDITIONS,
      termsNote:
        'Service terms, limits, and third-party laboratory charges apply separately. Please contact our team for complete plan details.',
      plans: planMap,
    },
    comparison: {
      pill: 'AT A GLANCE',
      heading: 'Compare plans side by side.',
      collapseBtn: 'Collapse comparison',
      expandBtn: 'Compare all plans',
      caption: 'Side-by-side comparison of Amana Care service plans',
      featureCol: 'Feature',
      includedSr: 'Included',
      notListedSr: 'Not listed',
      summaryNote:
        'Summary only. Plan inclusions and conditions are as listed on each plan card above.',
      notSureHeading: 'Not sure which plan fits your parents?',
      notSureSub:
        'Tell us about them and we will suggest the right level of support — no pressure, no obligation.',
      rows: Object.fromEntries(
        COMPARISON_ROWS.map((r) => [r.key, r.label]),
      ) as TranslationDictionary['home']['comparison']['rows'],
    },
    statsBand: {
      headingStart: 'Helping your parents stay safe, seen and ',
      headingAccent: 'cared for.',
      subtitle:
        'At the heart of our commitment is a belief that peace of mind begins with someone being there.',
      items: STATS_ITEMS,
      imageAlt:
        'Two Amana Care coordinators reviewing a daily visit checklist on a laptop beside a tracking display.',
    },
    trustSection: {
      pill: 'TRUST IS EARNED',
      heading: "Inviting someone into your parents' home deserves confidence.",
      subtitle: 'We understand that. These are our trust measures.',
      items: Object.fromEntries(
        Object.entries(trustById).map(([id, item]) => [
          id,
          { title: item.title, description: item.description },
        ]),
      ),
    },
    faqSection: {
      heading: 'Questions every far-away child asks.',
      worryCards: Object.fromEntries(
        Object.entries(worryById).map(([id, card]) => [
          id,
          { tag: card.tag, question: card.question, text: card.text },
        ]),
      ),
      questionsHeading: 'Questions families ask us.',
      questionsSub: "Straight answers about what we do — and what we don't.",
      items: Object.fromEntries(
        Object.entries(faqById).map(([id, item]) => [
          id,
          { question: item.question, answer: item.answer },
        ]),
      ),
    },
  },
  about: {
    seoTitle: 'About Amana Care | Non-Medical Elder Support in Aligarh',
    seoDescription:
      'Learn why Amana Care exists: a local, non-medical elder support service bridging the distance for families whose parents live in Aligarh.',
    hero: {
      pill: 'ABOUT US',
      heading: "We don't replace your presence. We help bridge the distance.",
      subtitle:
        'Amana Care is a local, non-medical elder support service for families whose elderly parents live in Aligarh.',
      imageAlt:
        'A uniformed attendant handing a small organizer to an older man seated on a living room sofa with family.',
    },
    story: {
      pill: 'OUR STORY',
      heading: 'When your parents live in India and you live miles away…',
      p1: '…even a small unexpected situation can become a major worry. Who checks on them? Who helps coordinate a doctor visit? Who arranges home sample collection for a prescribed test? And who can support locally when you cannot be there?',
      p2: 'Amana Care is designed to bridge that distance. We act as a bridge between parents and their children, providing dependable local support — through scheduled home visits, basic BP checking where included, doctor coordination, free doctor-prescribed home sample collection, and 24×7 helpline coordination.',
      callout:
        'Your parents have spent years being there for you. Now, let us help bridge that gap.',
      imageAlt:
        'An older couple on a living room sofa smiling and waving during a video call with their adult son.',
    },
    standFor: {
      pill: 'WHAT WE STAND FOR',
      heading: 'Four promises behind every visit.',
      promises: ABOUT_PROMISES.map((p) => ({
        title: p.title,
        description: p.description,
      })),
    },
    provides: {
      heading: 'What Amana Care provides.',
      varyNote: 'Services vary by plan.',
      imageAlt:
        "An attendant checking a senior gentleman's blood pressure with a digital monitor while his wife looks on calmly.",
    },
    boundary: {
      pill: 'BE CLEAR ON WHAT WE ARE',
      heading: 'Non-medical, by design.',
      description:
        'Amana Care does not provide nursing treatment, injections, medical consultation, diagnosis, or medical procedures, and does not offer live-in or overnight caregiving or guaranteed emergency medical response. We provide 24×7 telephone emergency helpline and coordination support, basic BP measurement where included, and regular visits according to your selected plan.',
    },
  },
  contact: {
    seoTitle: 'Contact Amana Care | Talk to Our Team',
    seoDescription:
      'Send an enquiry to Amana Care about non-medical elder support for your parents in Aligarh. Our team will review your enquiry and reply by email.',
    hero: {
      pill: 'CONTACT',
      heading: 'Talk to our team.',
      subtitle:
        'Tell us about your parents. Our team will review your enquiry, reply to you and help you choose the right level of support.',
      jumpToForm: 'Go to enquiry form',
      imageAlt:
        'Two uniformed coordinators at a bright office desk, one speaking on a telephone while taking notes and the other using a headset and tablet.',
    },
    info: {
      heading: 'A little closer, even when you are far away.',
      description:
        'Whether you are in Dubai, London, Toronto or Delhi — send us an enquiry at any time. Our 24×7 emergency helpline is available for helpline and coordination support.',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      serviceAreaLabel: 'Service area',
      socialMediaLabel: 'Social media',
      notProvidedDev: 'Not yet provided (hidden in production until confirmed)',
    },
    form: {
      heading: 'Send an enquiry',
      enquiringAboutPrefix: 'Enquiring about:',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'Your full name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      phoneLabel: 'Phone',
      phonePlaceholder: '+971 50 123 4567 or 98765 43210',
      phoneHelper: 'Include your country code if you are outside India, e.g. +971…',
      messageLabel: 'Enquiry / Message',
      messagePlaceholder: 'Their age, daily routine, what worries you most…',
      submitBtn: 'Send enquiry',
      submittingBtn: 'Sending enquiry…',
      privacyNote:
        'We use these details to respond to your enquiry. Please do not include sensitive medical records.',
      loadingText: 'Sending your enquiry…',
      slowText: 'This is taking longer than usual. Please keep this page open.',
      statusSimulated: 'Test mode: no email was sent.',
      statusSuccessFull:
        'Thank you. We have received your enquiry. A confirmation email is on its way; please also check your spam folder.',
      statusSuccessPartial:
        "Thank you. We have received your enquiry, but we could not confirm that your confirmation email was sent. You don't need to submit again.",
      statusNetworkTimeout:
        'We could not confirm whether your enquiry was sent. You can try again without changing the form.',
      statusEmailDailyLimit:
        'This email address has reached the website limit of 3 enquiries in 24 hours. Please try again later.',
      statusIpRateLimit:
        'Too many attempts. Please wait a few minutes and try again.',
      statusSendUnconfirmed:
        'We could not confirm whether your enquiry was sent. You can try again without changing the form.',
      statusValidationError: 'Please check the highlighted fields below.',
      statusDefaultError: 'Sorry, we could not send your enquiry. Please try again.',
      fallbackEmailSuffix: 'You can also email us directly at {email}.',
      invalidFallback: 'Invalid value.',
    },
    validationMap: {},
  },
  notFound: {
    seoTitle: 'Page Not Found | Amana Care',
    seoDescription: 'The page you requested could not be found.',
    pill: 'PAGE NOT FOUND',
    heading: 'We could not find that page.',
    description:
      'The link may be outdated or mistyped. You can return to our home page or send an enquiry to our team.',
    backHomeBtn: 'Back to Home',
    talkBtn: 'Talk to Our Team',
  },
  common: {
    loadingRoute: 'Loading…',
  },
};
