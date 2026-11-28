export type LicenseVerificationStatus =
  | "unsubmitted"
  | "submitted"
  | "pending_review"
  | "verified"
  | "rejected"
  | "expired";

export type ServiceEligibilityDecision = {
  allowed: boolean;
  reason:
    | "contractor_not_approved"
    | "unlicensed_service"
    | "licensed_contracting_disabled"
    | "license_not_verified"
    | "verified_license";
};

/**
 * Two contractor paths:
 * 1. Approved contractors may perform services that do not require a trade license.
 * 2. A verified company license can unlock license-required services only after
 *    licensed contracting is explicitly enabled. That switch stays off in Phase 1.
 */
export function decideServiceEligibility(input: {
  contractorApproved: boolean;
  serviceRequiresTradeLicense: boolean;
  licensedContractingEnabled: boolean;
  licenseVerificationStatus: LicenseVerificationStatus | null;
}): ServiceEligibilityDecision {
  if (!input.contractorApproved) {
    return { allowed: false, reason: "contractor_not_approved" };
  }
  if (!input.serviceRequiresTradeLicense) {
    return { allowed: true, reason: "unlicensed_service" };
  }
  if (!input.licensedContractingEnabled) {
    return { allowed: false, reason: "licensed_contracting_disabled" };
  }
  if (input.licenseVerificationStatus !== "verified") {
    return { allowed: false, reason: "license_not_verified" };
  }
  return { allowed: true, reason: "verified_license" };
}
