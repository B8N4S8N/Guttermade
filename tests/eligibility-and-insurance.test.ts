import { describe, expect, it } from "vitest";
import { decideServiceEligibility } from "../src/modules/contractors/eligibility";
import { withRole } from "../src/modules/db/sql";
import {
  JobInsuranceNotConfiguredError,
  jobInsuranceBinder,
} from "../src/modules/insurance/job-insurance";
import { createTestDatabase, insertUser } from "./database";

describe("contractor paths and insurance", () => {
  it("allows approved contractors on unlicensed work and blocks licensed jobs", () => {
    expect(
      decideServiceEligibility({
        contractorApproved: true,
        serviceRequiresTradeLicense: false,
        licensedContractingEnabled: false,
        licenseVerificationStatus: null,
      }),
    ).toEqual({ allowed: true, reason: "unlicensed_service" });

    expect(
      decideServiceEligibility({
        contractorApproved: true,
        serviceRequiresTradeLicense: true,
        licensedContractingEnabled: false,
        licenseVerificationStatus: "verified",
      }),
    ).toEqual({ allowed: false, reason: "licensed_contracting_disabled" });
  });

  it("stores a submitted license and refuses a self-verified or fake policy", async () => {
    const { executor } = await createTestDatabase();
    const ownerId = "31000000-0000-4000-8000-000000000001";
    await insertUser(executor, {
      id: ownerId,
      email: "owner@example.com",
      role: "contractor_business_owner",
    });
    await executor.query(
      `INSERT INTO organizations (id, name, owner_user_id) VALUES ($1, 'North Valley Gutters', $2)`,
      ["32000000-0000-4000-8000-000000000001", ownerId],
    );
    await executor.query(
      `INSERT INTO organization_members (organization_id, user_id, member_role)
       VALUES ($1, $2, 'owner')`,
      ["32000000-0000-4000-8000-000000000001", ownerId],
    );

    const submitted = await withRole(executor, ownerId, (sql) =>
      sql.query<{ verification_status: string }>(
        `INSERT INTO trade_licenses (
           organization_id, license_authority, license_number, verification_status, submitted_at
         ) VALUES ($1, 'CCB', '123456', 'submitted', now())
         RETURNING verification_status`,
        ["32000000-0000-4000-8000-000000000001"],
      ),
    );
    expect(submitted.rows[0]?.verification_status).toBe("submitted");

    await expect(
      withRole(executor, ownerId, (sql) =>
        sql.query(
          `INSERT INTO trade_licenses (
             organization_id, license_authority, license_number, verification_status, submitted_at
           ) VALUES ($1, 'CCB', '999999', 'verified', now())`,
          ["32000000-0000-4000-8000-000000000001"],
        ),
      ),
    ).rejects.toThrow(/row-level security/i);

    const setting = await executor.query<{ value_boolean: boolean }>(
      "SELECT value_boolean FROM platform_settings WHERE key = 'licensed_contracting_enabled'",
    );
    expect(setting.rows[0]?.value_boolean).toBe(false);

    await expect(
      jobInsuranceBinder.bindForJob({
        jobId: "33000000-0000-4000-8000-000000000001",
        marketId: "12000000-0000-4000-8000-000000000001",
        serviceProductId: "11000000-0000-4000-8000-000000000001",
      }),
    ).rejects.toBeInstanceOf(JobInsuranceNotConfiguredError);

    await executor.query(
      `INSERT INTO bookings (id, customer_user_id, status) VALUES ($1, $2, 'draft')`,
      ["34000000-0000-4000-8000-000000000001", ownerId],
    );
    await executor.query(
      `INSERT INTO jobs (
         id, booking_id, service_product_id, price_version_id, requires_trade_license, status
       ) VALUES ($1, $2, $3, $4, false, 'draft')`,
      [
        "33000000-0000-4000-8000-000000000001",
        "34000000-0000-4000-8000-000000000001",
        "11000000-0000-4000-8000-000000000001",
        "11000000-0000-4000-8000-000000000011",
      ],
    );

    await expect(
      executor.query(
        `INSERT INTO job_insurance_bindings (job_id, status, provider_key)
         VALUES ($1, 'bound', 'fake-carrier')`,
        ["33000000-0000-4000-8000-000000000001"],
      ),
    ).rejects.toThrow(/check constraint|violates/i);
  });
});
