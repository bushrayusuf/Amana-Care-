import type {
  ComparisonCellValue,
  ComparisonRowKey,
  PlanSlug,
} from '../config/plans.js';

export type LanguageCode = 'en' | 'hi' | 'ur';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  shortLabel: string;
  dir: 'ltr' | 'rtl';
}

export interface PlanTranslation {
  name: string;
  shortName: string;
  billingPeriodLabel: {
    year: string;
    month: string;
  };
  summary: string;
  features: readonly string[];
  comparisonCells: Record<ComparisonRowKey, ComparisonCellValue>;
  enquiryPrefillMessage: string;
}

export interface ServiceTranslation {
  title: string;
  shortText: string;
  longText: string;
  imageAlt: string;
}

export interface TrustMeasureTranslation {
  title: string;
  description: string;
}

export interface WorryCardTranslation {
  tag: string;
  question: string;
  text: string;
}

export interface FaqTranslation {
  question: string;
  answer: string;
}

export interface PromiseTranslation {
  title: string;
  description: string;
}

export interface TranslationDictionary {
  meta: {
    brandName: string;
    tagline: string;
    serviceArea: string;
    nonMedicalEmergencyDisclaimer: string;
  };
  languageSelector: {
    label: string;
    selectAriaLabel: string;
  };
  nav: {
    skipToContent: string;
    primaryNavAria: string;
    mobileNavAria: string;
    homeAriaLabel: string;
    openMenuAria: string;
    closeMenuAria: string;
    home: string;
    about: string;
    services: string;
    plans: string;
    faq: string;
    contact: string;
    talkToTeam: string;
    backToTopAria: string;
  };
  floatingContact: {
    whatsappLabel: string;
    whatsappTooltip: string;
    whatsappAriaLabel: string;
    whatsappPrefillMessage: string;
    callUsLabel: string;
    callUsTooltip: string;
    callUsAriaLabel: string;
  };
  footer: {
    brandDescription: string;
    connectWithUs: string;
    explore: string;
    servicesHeading: string;
    talkToUs: string;
    serviceLinks: {
      homeVisits: string;
      sampleCollection: string;
      doctorCoordination: string;
      emergencyCoordination: string;
    };
    contactPageLink: string;
    phoneNotProvided: string;
    emailNotProvided: string;
    copyrightTemplate: string;
    bottomDisclaimer: string;
    socialAria: {
      facebook: string;
      instagram: string;
      linkedin: string;
    };
    socialNames: {
      facebook: string;
      instagram: string;
      linkedin: string;
    };
  };
  finalCta: {
    heading: string;
    description: string;
    button: string;
  };
  home: {
    seoTitle: string;
    seoDescription: string;
    hero: {
      pill: string;
      headingStart: string;
      headingAccent: string;
      subtitle: string;
      exploreBtn: string;
      talkBtn: string;
      imageAlt: string;
    };
    distance: {
      pill: string;
      heading: string;
      subtitle: string;
      checklist: readonly string[];
      callout: string;
      imageAlt: string;
    };
    whatIs: {
      pill: string;
      heading: string;
      subtitle: string;
      providedList: readonly string[];
      varyNote: string;
      aboutButton: string;
      imageAlt: string;
    };
    servicesSection: {
      pill: string;
      heading: string;
      readMore: string;
      showLess: string;
      varyNote: string;
      seeComparisonBtn: string;
      items: Record<string, ServiceTranslation>;
    };
    plansSection: {
      pill: string;
      heading: string;
      compareAllBtn: string;
      viewDetails: string;
      hideDetails: string;
      enquireBtn: string;
      freeSampleBadgeTitle: string;
      freeSampleWording: string;
      freeSampleConditions: string;
      termsNote: string;
      plans: Record<PlanSlug, PlanTranslation>;
    };
    comparison: {
      pill: string;
      heading: string;
      collapseBtn: string;
      expandBtn: string;
      caption: string;
      featureCol: string;
      includedSr: string;
      notListedSr: string;
      summaryNote: string;
      notSureHeading: string;
      notSureSub: string;
      rows: Record<ComparisonRowKey, string>;
    };
    statsBand: {
      headingStart: string;
      headingAccent: string;
      subtitle: string;
      items: ReadonlyArray<{ value: string; label: string }>;
      imageAlt: string;
    };
    trustSection: {
      pill: string;
      heading: string;
      subtitle: string;
      items: Record<string, TrustMeasureTranslation>;
    };
    faqSection: {
      heading: string;
      worryCards: Record<string, WorryCardTranslation>;
      questionsHeading: string;
      questionsSub: string;
      items: Record<string, FaqTranslation>;
    };
  };
  about: {
    seoTitle: string;
    seoDescription: string;
    hero: {
      pill: string;
      heading: string;
      subtitle: string;
      imageAlt: string;
    };
    story: {
      pill: string;
      heading: string;
      p1: string;
      p2: string;
      callout: string;
      imageAlt: string;
    };
    standFor: {
      pill: string;
      heading: string;
      promises: readonly PromiseTranslation[];
    };
    provides: {
      heading: string;
      varyNote: string;
      imageAlt: string;
    };
    boundary: {
      pill: string;
      heading: string;
      description: string;
    };
  };
  contact: {
    seoTitle: string;
    seoDescription: string;
    hero: {
      pill: string;
      heading: string;
      subtitle: string;
      jumpToForm: string;
      imageAlt: string;
    };
    info: {
      heading: string;
      description: string;
      phoneLabel: string;
      emailLabel: string;
      serviceAreaLabel: string;
      socialMediaLabel: string;
      notProvidedDev: string;
    };
    form: {
      heading: string;
      enquiringAboutPrefix: string;
      fullNameLabel: string;
      fullNamePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      phoneHelper: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitBtn: string;
      submittingBtn: string;
      privacyNote: string;
      loadingText: string;
      slowText: string;
      statusSimulated: string;
      statusSuccessFull: string;
      statusSuccessPartial: string;
      statusNetworkTimeout: string;
      statusEmailDailyLimit: string;
      statusIpRateLimit: string;
      statusSendUnconfirmed: string;
      statusValidationError: string;
      statusDefaultError: string;
      fallbackEmailSuffix: string;
      invalidFallback: string;
    };
    validationMap: Record<string, string>;
  };
  notFound: {
    seoTitle: string;
    seoDescription: string;
    pill: string;
    heading: string;
    description: string;
    backHomeBtn: string;
    talkBtn: string;
  };
  common: {
    loadingRoute: string;
  };
}
