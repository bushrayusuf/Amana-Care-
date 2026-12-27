/**
 * Client confirmation flags verified before production launch.
 * All items have received client approval and are reflected in CLIENT_CHECKLIST.md.
 */
export interface OwnerConfirmations {
  /** 1. Business phone, public email, domain and enquiry recipient confirmed. */
  businessContactAndRecipient: boolean;
  /** 2. All prices, plan inclusions and terms confirmed. */
  planPricingAndTerms: boolean;
  /** 3. 24x7 helpline eligibility across plans and pages reconciled and confirmed. */
  helplineEligibility: boolean;
  /** 4. Emergency coordination inclusions across all 5 plans confirmed. */
  careLiteEmergencyCoordination: boolean;
  /** 5. Doctor coordination inclusions across all 5 plans confirmed. */
  doctorHospitalCoordinationPlans: boolean;
  /** 6. Trust claims (police verification, ID cards, GPS, meet before start, replacement, insurance) confirmed. */
  trustClaims: boolean;
  /** 7. "Same friendly face" promise reconciled with replacement/leave and confirmed. */
  sameFriendlyFacePromise: boolean;
  /** 8. Basic BP measurement wording and non-medical positioning confirmed. */
  nonMedicalCheckWording: boolean;
  /** 9. "No pressure, no obligation" wording and "Free" prescribed sample collection conditions confirmed. */
  noPressureAndFreeSampleCollection: boolean;
  /** 10. All FAQ answers 1–8 approved by client. */
  faqAnswers2To8: boolean;
  /** 11. Client-supplied image usage rights and non-clinical logo icon approved. */
  imageRightsAndLogo: boolean;
  /** 12. Form privacy note and enquiry email handling confirmed. */
  privacyAndRetention: boolean;
}

export const confirmations: OwnerConfirmations = {
  businessContactAndRecipient: true,
  planPricingAndTerms: true,
  helplineEligibility: true,
  careLiteEmergencyCoordination: true,
  doctorHospitalCoordinationPlans: true,
  trustClaims: true,
  sameFriendlyFacePromise: true,
  nonMedicalCheckWording: true,
  noPressureAndFreeSampleCollection: true,
  faqAnswers2To8: true,
  imageRightsAndLogo: true,
  privacyAndRetention: true,
};

export const CONFIRMATION_LABELS: Record<keyof OwnerConfirmations, string> = {
  businessContactAndRecipient:
    '1. Business phone, public email, domain and enquiry recipient confirmed',
  planPricingAndTerms: '2. All prices, plan inclusions and terms confirmed',
  helplineEligibility: '3. 24x7 helpline eligibility across all plans confirmed',
  careLiteEmergencyCoordination:
    '4. Emergency coordination inclusions across all 5 plans confirmed',
  doctorHospitalCoordinationPlans:
    '5. Doctor coordination inclusions across all 5 plans confirmed',
  trustClaims:
    '6. All 6 trust claims (police verification, ID, GPS, meet, replacement, insurance) confirmed',
  sameFriendlyFacePromise:
    '7. Continuity & staff-replacement wording confirmed',
  nonMedicalCheckWording:
    '8. Basic BP measurement & non-medical positioning confirmed',
  noPressureAndFreeSampleCollection:
    '9. "No pressure, no obligation" & free prescribed sample collection details confirmed',
  faqAnswers2To8: '10. All FAQ answers 1–8 confirmed',
  imageRightsAndLogo: '11. Client-supplied image rights and logo icon confirmed',
  privacyAndRetention: '12. Form privacy note and enquiry handling confirmed',
};
