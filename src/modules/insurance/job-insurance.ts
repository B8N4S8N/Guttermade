/**
 * Per-job insurance binding seam.
 *
 * This module is the only place a carrier integration may be attached.
 * Nothing in Phase 1 binds a policy, invents a premium, or creates a charge.
 * Replace UnconfiguredJobInsuranceBinder when a real carrier is approved.
 */

export type JobInsuranceBindRequest = {
  jobId: string;
  marketId: string;
  serviceProductId: string;
};

export class JobInsuranceNotConfiguredError extends Error {
  constructor() {
    super("Per-job insurance is not configured. No carrier is connected.");
    this.name = "JobInsuranceNotConfiguredError";
  }
}

export interface JobInsuranceBinder {
  bindForJob(request: JobInsuranceBindRequest): Promise<never>;
}

export class UnconfiguredJobInsuranceBinder implements JobInsuranceBinder {
  async bindForJob(request: JobInsuranceBindRequest): Promise<never> {
    void request.jobId;
    throw new JobInsuranceNotConfiguredError();
  }
}

export const jobInsuranceBinder: JobInsuranceBinder =
  new UnconfiguredJobInsuranceBinder();
