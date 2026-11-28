import { randomBytes } from "node:crypto";
import type { Executor, Sql } from "../db/sql";
import { assessAddress, type PostalAddress } from "../address/assess";
import { getPaymentAdapter } from "../payments/adapter";
import { declaredStories, propertyBlockers, type PropertyAnswers } from "./property";
import { fulfillmentWindow, type ScheduleChoice } from "./schedule";

export class CheckoutError extends Error {
  constructor(
    message: string,
    readonly code: "invalid" | "unsupported" | "out_of_market" | "payment_failed",
  ) {
    super(message);
  }
}

export type CheckoutInput = PostalAddress &
  PropertyAnswers &
  ScheduleChoice & {
    serviceSlug: string;
    customerName: string;
    customerPhone: string;
    accessNotes: string;
    gateNotes: string;
    pets: string;
    gutterGuards: string;
    unusualFeatures: string;
    detachedStructures: string;
    cardNumber: string;
    idempotencyKey: string;
    pin: { latitude: number; longitude: number } | null;
  };

export type CheckoutReceipt = {
  ok: true;
  bookingId: string;
  confirmationCode: string;
  amountCents: number;
  serviceName: string;
  paymentStatus: "succeeded" | "authorized";
};

export type CheckoutResult =
  | CheckoutReceipt
  | { ok: false; code: "payment_failed"; bookingId: string };

type PricedService = {
  id: string;
  price_version_id: string;
  name: string;
  slug: string;
  amount_cents: number;
  requires_trade_license: boolean;
  stories: string | null;
};

export async function placeBooking(
  executor: Executor,
  actorUserId: string,
  input: CheckoutInput,
): Promise<CheckoutResult> {
  return executor.transaction(async (sql) => {
    const existing = await sql.query<{
      id: string;
      status: string;
      customer_user_id: string;
      confirmation_code: string | null;
      total_cents: number | null;
      service_name: string | null;
      payment_status: "succeeded" | "authorized" | "failed" | null;
    }>(
      `SELECT booking.id,
              booking.status,
              booking.customer_user_id,
              booking.confirmation_code,
              booking.total_cents,
              product.name AS service_name,
              payment.status AS payment_status
       FROM bookings AS booking
       LEFT JOIN service_products AS product ON product.id = booking.service_product_id
       LEFT JOIN customer_payments AS payment ON payment.booking_id = booking.id
       WHERE booking.idempotency_key = $1`,
      [input.idempotencyKey],
    );
    const prior = existing.rows[0];
    if (prior) {
      if (prior.customer_user_id !== actorUserId) {
        throw new CheckoutError("That checkout was already used.", "invalid");
      }
      if (prior.status === "payment_failed" || prior.payment_status === "failed") {
        throw new CheckoutError(
          "That sandbox card was declined. No job was created.",
          "payment_failed",
        );
      }
      if (prior.confirmation_code && prior.total_cents != null && prior.service_name && prior.payment_status) {
        return {
          ok: true,
          bookingId: prior.id,
          confirmationCode: prior.confirmation_code,
          amountCents: prior.total_cents,
          serviceName: prior.service_name,
          paymentStatus: prior.payment_status === "authorized" ? "authorized" : "succeeded",
        };
      }
    }

    const assessment = await assessAddress(sql, input, input.pin);
    if (assessment.outcome === "invalid") {
      throw new CheckoutError(assessment.message, "invalid");
    }
    if (assessment.outcome === "out_of_market") {
      throw new CheckoutError(assessment.message, "out_of_market");
    }

    const blockers = propertyBlockers(input);
    if (blockers.length > 0) {
      throw new CheckoutError(blockers[0] ?? "This property is outside the service.", "unsupported");
    }
    if (!["1", "2", "unsure"].includes(input.stories)) {
      throw new CheckoutError("Choose the number of stories.", "invalid");
    }

    const service = await loadService(sql, input.serviceSlug);
    const stories = declaredStories(input.stories);
    if (stories != null && service.stories != null && service.stories !== String(stories)) {
      throw new CheckoutError(
        stories === 1
          ? "A one-story home uses the single-story price."
          : "A two-story home uses the two-story price.",
        "invalid",
      );
    }
    if (service.requires_trade_license) {
      throw new CheckoutError("That service is not available.", "unsupported");
    }

    const name = input.customerName.trim().replace(/\s+/g, " ");
    const phone = input.customerPhone.replace(/\D/g, "");
    if (name.length < 1 || name.length > 80) {
      throw new CheckoutError("Enter your name.", "invalid");
    }
    if (phone.length < 10 || phone.length > 15) {
      throw new CheckoutError("Enter a phone number.", "invalid");
    }
    if (!/^[0-9a-f-]{16,80}$/i.test(input.idempotencyKey)) {
      throw new CheckoutError("Checkout could not be started again. Refresh and try once more.", "invalid");
    }

    const windowMinutes = await proposedWindowMinutes(sql);
    let window: { startsAt: Date; endsAt: Date };
    try {
      window = fulfillmentWindow({
        preference: input.preference,
        requestedDate: input.requestedDate,
        requestedWindow: input.requestedWindow,
        windowMinutes,
        now: new Date(),
      });
    } catch (error) {
      throw new CheckoutError(
        error instanceof Error ? error.message : "Choose a service window.",
        "invalid",
      );
    }

    const property = await sql.query<{ id: string }>(
      `INSERT INTO properties (
         customer_user_id, line1, city, state_code, postal_code, country_code,
         latitude, longitude, market_id, eligibility, property_use, declared_stories,
         exterior_access, unusual_height, guards_block_service, safety_blocks_service,
         access_notes, gate_notes, pets, gutter_guards, unusual_features, detached_structures
       )
       VALUES (
         $1, $2, $3, $4, $5, 'US', $6, $7, $8, 'eligible', 'residential', $9,
         true, false, false, false, $10, $11, $12, $13, $14, $15
       )
       RETURNING id`,
      [
        actorUserId,
        assessment.address.line1,
        assessment.address.city,
        assessment.address.stateCode,
        assessment.address.postalCode,
        assessment.latitude,
        assessment.longitude,
        assessment.marketId,
        stories,
        blankToNull(input.accessNotes),
        blankToNull(input.gateNotes),
        blankToNull(input.pets),
        blankToNull(input.gutterGuards),
        blankToNull(input.unusualFeatures),
        blankToNull(input.detachedStructures),
      ],
    );
    const propertyId = property.rows[0]?.id;
    if (!propertyId) {
      throw new CheckoutError("The property could not be saved.", "invalid");
    }

    const booking = await sql.query<{ id: string }>(
      `INSERT INTO bookings (
         customer_user_id, market_id, status, service_product_id, price_version_id,
         property_id, amount_cents, tax_cents, discount_cents, total_cents,
         schedule_preference, requested_date, requested_window, window_starts_at,
         window_ends_at, idempotency_key, customer_name, customer_phone, stories_uncertain
       )
       VALUES (
         $1, $2, 'payment_pending', $3, $4, $5, $6, 0, 0, $6,
         $7, $8, $9, $10, $11, $12, $13, $14, $15
       )
       RETURNING id`,
      [
        actorUserId,
        assessment.marketId,
        service.id,
        service.price_version_id,
        propertyId,
        service.amount_cents,
        input.preference,
        input.preference === "scheduled" ? input.requestedDate : null,
        input.preference === "scheduled" ? input.requestedWindow : null,
        window.startsAt.toISOString(),
        window.endsAt.toISOString(),
        input.idempotencyKey,
        name,
        phone,
        input.stories === "unsure",
      ],
    );
    const bookingId = booking.rows[0]?.id;
    if (!bookingId) {
      throw new CheckoutError("The booking could not be saved.", "invalid");
    }
    await recordStatus(sql, bookingId, null, "payment_pending", actorUserId, "Checkout started.");

    const payment = getPaymentAdapter().submit({
      amountCents: service.amount_cents,
      idempotencyKey: input.idempotencyKey,
      cardNumber: input.cardNumber,
    });
    await sql.query(
      `INSERT INTO customer_payments (
         booking_id, amount_cents, status, provider_key, provider_reference
       )
       VALUES ($1, $2, $3, $4, $5)`,
      [
        bookingId,
        service.amount_cents,
        payment.status,
        payment.providerKey,
        payment.providerReference,
      ],
    );

    if (!payment.ok) {
      await sql.query(
        `UPDATE bookings SET status = 'payment_failed', updated_at = now() WHERE id = $1`,
        [bookingId],
      );
      await recordStatus(
        sql,
        bookingId,
        "payment_pending",
        "payment_failed",
        actorUserId,
        "Sandbox payment failed.",
      );
      return { ok: false, code: "payment_failed", bookingId };
    }

    const confirmationCode = `GM-${randomBytes(5).toString("hex").toUpperCase()}`;
    await sql.query(
      `UPDATE bookings
       SET status = 'matching', confirmation_code = $2, updated_at = now()
       WHERE id = $1`,
      [bookingId, confirmationCode],
    );
    await sql.query(
      `INSERT INTO jobs (
         booking_id, service_product_id, price_version_id, requires_trade_license, status
       )
       VALUES ($1, $2, $3, $4, 'available')`,
      [bookingId, service.id, service.price_version_id, service.requires_trade_license],
    );
    await sql.query(
      `INSERT INTO job_insurance_bindings (job_id, status, provider_key)
       SELECT id, 'not_configured', NULL FROM jobs WHERE booking_id = $1`,
      [bookingId],
    );
    await recordStatus(
      sql,
      bookingId,
      "payment_pending",
      "matching",
      actorUserId,
      "Sandbox payment accepted. No contractor is assigned.",
    );
    await sql.query(
      `UPDATE users SET display_name = COALESCE(NULLIF(display_name, ''), $2) WHERE id = $1`,
      [actorUserId, name],
    );
    await sql.query(`UPDATE user_profiles SET phone = $2 WHERE user_id = $1`, [
      actorUserId,
      phone,
    ]);

    return {
      ok: true,
      bookingId,
      confirmationCode,
      amountCents: service.amount_cents,
      serviceName: service.name,
      paymentStatus: payment.status === "authorized" ? "authorized" : "succeeded",
    };
  });
}

async function loadService(sql: Sql, slug: string): Promise<PricedService> {
  const result = await sql.query<PricedService>(
    `SELECT product.id,
            price.id AS price_version_id,
            product.name,
            product.slug,
            price.amount_cents,
            product.requires_trade_license,
            (
              SELECT rules.rules->>'stories'
              FROM service_eligibility_rule_versions AS rules
              WHERE rules.service_product_id = product.id
                AND rules.effective_to IS NULL
              ORDER BY rules.version DESC
              LIMIT 1
            ) AS stories
     FROM service_products AS product
     JOIN service_price_versions AS price
       ON price.service_product_id = product.id
      AND price.effective_to IS NULL
     WHERE product.slug = $1
       AND product.status = 'active'`,
    [slug],
  );
  const service = result.rows[0];
  if (!service) {
    throw new CheckoutError("Choose one of the two gutter cleaning services.", "invalid");
  }
  return service;
}

async function proposedWindowMinutes(sql: Sql): Promise<number> {
  const result = await sql.query<{ minutes: number }>(
    "SELECT app.proposed_fulfillment_window_minutes() AS minutes",
  );
  const minutes = result.rows[0]?.minutes;
  if (!minutes || minutes <= 0) {
    throw new CheckoutError("The fulfillment window is not configured.", "invalid");
  }
  return minutes;
}

async function recordStatus(
  sql: Sql,
  bookingId: string,
  previous: string | null,
  next: string,
  actorUserId: string,
  reason: string,
): Promise<void> {
  await sql.query(
    `INSERT INTO booking_status_events (
       booking_id, previous_status, new_status, actor_user_id, reason
     )
     VALUES ($1, $2, $3, $4, $5)`,
    [bookingId, previous, next, actorUserId, reason],
  );
}

function blankToNull(value: string): string | null {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed.slice(0, 500) : null;
}
