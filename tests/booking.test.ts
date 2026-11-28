import { randomUUID } from "node:crypto";
import { describe, expect, it } from "vitest";
import { CheckoutError, placeBooking, type CheckoutInput } from "../src/modules/bookings/checkout";
import { withRole } from "../src/modules/db/sql";
import { fulfillmentWindow } from "../src/modules/bookings/schedule";
import { createTestDatabase, insertUser } from "./database";

const homeowner = "30000000-0000-4000-8000-000000000001";
const other = "30000000-0000-4000-8000-000000000002";

function checkout(overrides: Partial<CheckoutInput> = {}): CheckoutInput {
  return {
    line1: "100 NE Baker St",
    city: "McMinnville",
    stateCode: "OR",
    postalCode: "97128",
    pin: null,
    serviceSlug: "single-story-gutter-cleaning",
    propertyUse: "residential",
    stories: "1",
    exteriorAccess: "yes",
    unusualHeight: false,
    guardsBlockService: false,
    safetyBlocksService: false,
    accessNotes: "",
    gateNotes: "",
    pets: "",
    gutterGuards: "none",
    unusualFeatures: "",
    detachedStructures: "",
    preference: "earliest",
    requestedDate: null,
    requestedWindow: null,
    customerName: "Ada Homeowner",
    customerPhone: "5035550100",
    cardNumber: "4242424242424242",
    idempotencyKey: randomUUID(),
    ...overrides,
  };
}

describe("homeowner booking", () => {
  it("charges the two catalog prices and opens one job after a sandbox payment", async () => {
    const { executor } = await createTestDatabase();
    await insertUser(executor, { id: homeowner, email: "ada@example.com", role: "homeowner" });

    const single = await placeBooking(executor, homeowner, checkout());
    const two = await placeBooking(
      executor,
      homeowner,
      checkout({
        serviceSlug: "two-story-gutter-cleaning",
        stories: "2",
        line1: "200 NE Baker St",
        cardNumber: "4000000000000077",
      }),
    );

    expect(single.ok && single.amountCents).toBe(19900);
    expect(single.ok && single.paymentStatus).toBe("succeeded");
    expect(two.ok && two.amountCents).toBe(24900);
    expect(two.ok && two.paymentStatus).toBe("authorized");

    const jobs = await executor.query<{ amount_cents: number; status: string; requires_trade_license: boolean }>(
      `SELECT price.amount_cents, job.status, job.requires_trade_license
       FROM jobs AS job
       JOIN service_price_versions AS price ON price.id = job.price_version_id
       ORDER BY price.amount_cents`,
    );
    expect(jobs.rows).toEqual([
      { amount_cents: 19900, status: "available", requires_trade_license: false },
      { amount_cents: 24900, status: "available", requires_trade_license: false },
    ]);

    const insurance = await executor.query<{ status: string; provider_key: string | null }>(
      "SELECT status, provider_key FROM job_insurance_bindings",
    );
    expect(insurance.rows).toEqual([
      { status: "not_configured", provider_key: null },
      { status: "not_configured", provider_key: null },
    ]);

    const again = await placeBooking(executor, homeowner, checkout({ idempotencyKey: (await executor.query<{ idempotency_key: string }>(
      "SELECT idempotency_key FROM bookings WHERE total_cents = 19900",
    )).rows[0]?.idempotency_key }));
    expect(again.ok && again.bookingId).toBe(single.ok ? single.bookingId : "");
    const jobCount = await executor.query<{ count: string }>("SELECT count(*)::text AS count FROM jobs");
    expect(jobCount.rows[0]?.count).toBe("2");
  });

  it("records a declined sandbox card without creating a job", async () => {
    const { executor } = await createTestDatabase();
    await insertUser(executor, { id: homeowner, email: "ada@example.com", role: "homeowner" });
    const result = await placeBooking(
      executor,
      homeowner,
      checkout({ cardNumber: "4000000000000002" }),
    );
    expect(result.ok).toBe(false);

    const jobs = await executor.query<{ count: string }>("SELECT count(*)::text AS count FROM jobs");
    const payments = await executor.query<{ status: string; provider_key: string }>(
      "SELECT status, provider_key FROM customer_payments",
    );
    const bookings = await executor.query<{ status: string }>("SELECT status FROM bookings");
    expect(jobs.rows[0]?.count).toBe("0");
    expect(payments.rows).toEqual([{ status: "failed", provider_key: "sandbox" }]);
    expect(bookings.rows).toEqual([{ status: "payment_failed" }]);
  });

  it("does not create a job for an out-of-market or unsupported property", async () => {
    const { executor } = await createTestDatabase();
    await insertUser(executor, { id: homeowner, email: "ada@example.com", role: "homeowner" });

    await expect(
      placeBooking(
        executor,
        homeowner,
        checkout({ line1: "1 SW Main St", city: "Portland", stateCode: "OR", postalCode: "97201" }),
      ),
    ).rejects.toBeInstanceOf(CheckoutError);

    await expect(
      placeBooking(executor, homeowner, checkout({ propertyUse: "commercial" })),
    ).rejects.toMatchObject({ code: "unsupported" });

    await expect(
      placeBooking(executor, homeowner, checkout({ stories: "more" })),
    ).rejects.toMatchObject({ code: "unsupported" });

    await executor.query(
      `INSERT INTO counties (country_code, state_code, name) VALUES ('US', 'WA', 'King')`,
    );
    const county = await executor.query<{ id: string }>(
      "SELECT id FROM counties WHERE state_code = 'WA' AND name = 'King'",
    );
    await executor.query(`INSERT INTO cities (county_id, name) VALUES ($1, 'Seattle')`, [
      county.rows[0]?.id,
    ]);
    const city = await executor.query<{ id: string }>(
      "SELECT id FROM cities WHERE name = 'Seattle'",
    );
    await executor.query(
      `INSERT INTO postal_codes (country_code, code, city_id) VALUES ('US', '98101', $1)`,
      [city.rows[0]?.id],
    );
    await executor.query(
      `INSERT INTO geographic_boundaries (kind, city_id, geojson)
       SELECT 'city', id, '{"type":"Polygon","coordinates":[[[-122.4,47.6],[-122.3,47.6],[-122.3,47.7],[-122.4,47.7],[-122.4,47.6]]]}'::jsonb
       FROM cities WHERE name = 'Seattle'`,
    );
    await expect(
      placeBooking(
        executor,
        homeowner,
        checkout({ line1: "400 Pine St", city: "Seattle", stateCode: "WA", postalCode: "98101" }),
      ),
    ).rejects.toMatchObject({ code: "out_of_market" });

    const jobs = await executor.query<{ count: string }>("SELECT count(*)::text AS count FROM jobs");
    const bookings = await executor.query<{ count: string }>(
      "SELECT count(*)::text AS count FROM bookings",
    );
    expect(jobs.rows[0]?.count).toBe("0");
    expect(bookings.rows[0]?.count).toBe("0");
  });

  it("hides a booking from another homeowner and rejects an unpaid job", async () => {
    const { executor } = await createTestDatabase();
    await insertUser(executor, { id: homeowner, email: "ada@example.com", role: "homeowner" });
    await insertUser(executor, { id: other, email: "other@example.com", role: "homeowner" });
    const booked = await placeBooking(executor, homeowner, checkout());
    expect(booked.ok).toBe(true);

    const hidden = await withRole(executor, other, (sql) =>
      sql.query("SELECT id FROM bookings"),
    );
    expect(hidden.rows).toEqual([]);

    await expect(
      withRole(executor, homeowner, (sql) =>
        sql.query(
          `INSERT INTO jobs (booking_id, service_product_id, price_version_id, requires_trade_license, status)
           SELECT id, service_product_id, price_version_id, false, 'available' FROM bookings`,
        ),
      ),
    ).rejects.toThrow();

    const visible = await withRole(executor, homeowner, (sql) =>
      sql.query<{ confirmation_code: string }>("SELECT confirmation_code FROM bookings"),
    );
    expect(visible.rows).toHaveLength(1);
  });

  it("uses the customer-approved window for a scheduled booking", () => {
    const window = fulfillmentWindow({
      preference: "scheduled",
      requestedDate: "2026-11-30",
      requestedWindow: "morning",
      windowMinutes: 2880,
      now: new Date("2026-11-28T20:00:00Z"),
    });
    expect(window.startsAt.toISOString()).toBe("2026-11-30T16:00:00.000Z");
    expect(window.endsAt.toISOString()).toBe("2026-11-30T20:00:00.000Z");
  });
});
