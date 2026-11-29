/**
 * Owner confirmation gates required before production launch.
 * Every flag MUST remain `false` until the project owner has written client approval
 * and verified real values in CLIENT_CHECKLIST.md.
 */
export interface OwnerConfirmations {
  /** 1. Business phone, public email, domain and enquiry recipient confirmed. */
  businessContactAndRecipient: boolean;
  /** 2. All prices, plan inclusions and terms confirmed. */
  planPricingAndTerms: boolean;
  /** 3. 24x7 helpline eligibility across plans and pages reconciled and confirmed. */
  helplineEligibility: boolean;
  /** 4. Emergency coordination difference between Care Lite and Emergency Activation confirmed. */
  careLiteEmergencyCoordination: boolean;
  /** 5. Which plans include doctor and hospital coordination confirmed. */
  doctorHospitalCoordinationPlans: boolean;
  /** 6. Trust claims (100% police verification, ID cards, GPS, meet before start, replacement, insurance) confirmed. */
  trustClaims: boolean;
  /** 7. "Same friendly face" promise reconciled with replacement/leave and confirmed. */
  sameFriendlyFacePromise: boolean;
  /** 8. BP/blood sugar checks performer and non-medical wording legally/professionally reviewed and confirmed. */
  nonMedicalCheckWording: boolean;
  /** 9. "No pressure, no obligation" wording and "Free" sample collection eligibility/conditions confirmed. */
  noPressureAndFreeSampleCollection: boolean;
  /** 10. Draft FAQ answers 2–8 approved by client. */
  faqAnswers2To8: boolean;
  /** 11. Image usage rights and replacement non-clinical logo icon approved. */
  imageRightsAndLogo: boolean;
  /** 12. Form privacy note and enquiry email retention period confirmed. */
  privacyAndRetention: boolean;
}

export const confirmations: OwnerConfirmations = {
  businessContactAndRecipient: false,
  planPricingAndTerms: false,
  helplineEligibility: false,
  careLiteEmergencyCoordination: false,
  doctorHospitalCoordinationPlans: false,
  trustClaims: false,
  sameFriendlyFacePromise: false,
  nonMedicalCheckWording: false,
  noPressureAndFreeSampleCollection: false,
  faqAnswers2To8: false,
  imageRightsAndLogo: false,
  privacyAndRetention: false,
};

export const CONFIRMATION_LABELS: Record<keyof OwnerConfirmations, string> = {
  businessContactAndRecipient:
    '1. Business phone, public email, domain and enquiry recipient confirmed',
  planPricingAndTerms: '2. All prices, plan inclusions and terms confirmed',
  helplineEligibility: '3. 24x7 helpline eligibility reconciled and confirmed',
  careLiteEmergencyCoordination:
    '4. Care Lite vs Emergency Activation emergency coordination confirmed',
  doctorHospitalCoordinationPlans:
    '5. Plans including doctor and hospital coordination confirmed',
  trustClaims:
    '6. All 6 trust claims (police verification, ID, GPS, meet, replacement, insurance) confirmed',
  sameFriendlyFacePromise:
    '7. "Same friendly face" promise confirmed alongside leave/replacement',
  nonMedicalCheckWording:
    '8. BP/blood sugar checks & non-medical wording confirmed',
  noPressureAndFreeSampleCollection:
    '9. "No pressure, no obligation" & "Free" sample collection details confirmed',
  faqAnswers2To8: '10. Draft FAQ answers 2–8 confirmed',
  imageRightsAndLogo: '11. Image usage rights and logo icon confirmed',
  privacyAndRetention: '12. Form privacy note and email retention policy confirmed',
};
