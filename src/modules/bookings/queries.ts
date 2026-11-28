import type { Sql } from "../db/sql";

export type CustomerBooking = {
  id: string;
  confirmationCode: string | null;
  status: string;
  amountCents: number | null;
  serviceName: string | null;
  line1: string;
  city: string;
  stateCode: string;
  postalCode: string;
  windowStartsAt: string | null;
  windowEndsAt: string | null;
  schedulePreference: string | null;
  paymentStatus: string | null;
  jobStatus: string | null;
  marketStatus: string | null;
};

export async function listCustomerBookings(sql: Sql): Promise<CustomerBooking[]> {
  const result = await sql.query<{
    id: string;
    confirmation_code: string | null;
    status: string;
    total_cents: number | null;
    service_name: string | null;
    line1: string;
    city: string;
    state_code: string;
    postal_code: string;
    window_starts_at: string | null;
    window_ends_at: string | null;
    schedule_preference: string | null;
    payment_status: string | null;
    job_status: string | null;
    market_status: string | null;
  }>(`
    SELECT booking.id,
           booking.confirmation_code,
           booking.status,
           booking.total_cents,
           product.name AS service_name,
           property.line1,
           property.city,
           property.state_code,
           property.postal_code,
           booking.window_starts_at,
           booking.window_ends_at,
           booking.schedule_preference,
           payment.status AS payment_status,
           job.status AS job_status,
           market.status AS market_status
    FROM bookings AS booking
    JOIN properties AS property ON property.id = booking.property_id
    LEFT JOIN service_products AS product ON product.id = booking.service_product_id
    LEFT JOIN customer_payments AS payment ON payment.booking_id = booking.id
    LEFT JOIN jobs AS job ON job.booking_id = booking.id
    LEFT JOIN markets AS market ON market.id = booking.market_id
    ORDER BY booking.created_at DESC
  `);

  return result.rows.map((row) => ({
    id: row.id,
    confirmationCode: row.confirmation_code,
    status: row.status,
    amountCents: row.total_cents,
    serviceName: row.service_name,
    line1: row.line1,
    city: row.city,
    stateCode: row.state_code,
    postalCode: row.postal_code,
    windowStartsAt: row.window_starts_at,
    windowEndsAt: row.window_ends_at,
    schedulePreference: row.schedule_preference,
    paymentStatus: row.payment_status,
    jobStatus: row.job_status,
    marketStatus: row.market_status,
  }));
}

export function customerStatusLabel(status: string): string {
  switch (status) {
    case "matching":
    case "confirmed":
      return "Finding your contractor";
    case "payment_failed":
      return "Payment failed";
    case "payment_pending":
      return "Payment pending";
    case "assigned":
      return "Contractor assigned";
    case "scheduled":
      return "Service scheduled";
    case "in_fulfillment":
      return "Cleaning in progress";
    case "completed":
      return "Service completed";
    case "canceled":
      return "Canceled";
    default:
      return "Booking update";
  }
}
