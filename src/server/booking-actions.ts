"use server";

import { redirect } from "next/navigation";
import { assertEmail, signUpHomeowner } from "@/modules/auth/local-dev-adapter";
import { assessAddress } from "@/modules/address/assess";
import { CheckoutError, placeBooking, type CheckoutInput } from "@/modules/bookings/checkout";
import { getExecutor } from "@/modules/db/client";
import { withRole } from "@/modules/db/sql";
import { getSession, persistSession } from "@/server/session";

export type BookingActionState = {
  error: string;
  code: string;
};

const attempts = new Map<string, number[]>();

export async function assessAddressAction(
  _previous: BookingActionState,
  formData: FormData,
): Promise<BookingActionState & { assessment?: Awaited<ReturnType<typeof assessAddress>> }> {
  try {
    assertRateLimit(`address:${String(formData.get("postalCode") ?? "")}`);
    const executor = await getExecutor();
    const assessment = await withRole(executor, null, (sql) =>
      assessAddress(sql, addressFrom(formData), pinFrom(formData)),
    );
    if (assessment.outcome === "invalid") {
      return { error: assessment.message, code: "invalid" };
    }
    return { error: "", code: assessment.outcome, assessment };
  } catch (error) {
    return { error: messageFrom(error), code: "invalid" };
  }
}

export async function joinWaitlistAction(
  _previous: BookingActionState,
  formData: FormData,
): Promise<BookingActionState> {
  const emailRaw = String(formData.get("email") ?? "");
  try {
    assertRateLimit(`waitlist:${emailRaw.trim().toLowerCase()}`);
    const email = assertEmail(emailRaw);
    const name = String(formData.get("name") ?? "").trim().replace(/\s+/g, " ");
    const phone = String(formData.get("phone") ?? "").replace(/\D/g, "");
    if (name.length < 1 || name.length > 80) {
      return { error: "Enter your name.", code: "invalid" };
    }
    const executor = await getExecutor();
    const assessment = await withRole(executor, null, (sql) =>
      assessAddress(sql, addressFrom(formData), null),
    );
    if (assessment.outcome !== "out_of_market") {
      return {
        error: "The waitlist is only for addresses that cannot be booked.",
        code: "invalid",
      };
    }
    await executor.query(
      `INSERT INTO service_area_waitlist (
         email, name, phone, line1, city, state_code, postal_code, reason
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'out_of_market')`,
      [
        email,
        name,
        phone || null,
        assessment.address.line1,
        assessment.address.city,
        assessment.address.stateCode,
        assessment.address.postalCode,
      ],
    );
  } catch (error) {
    return { error: messageFrom(error), code: "invalid" };
  }
  redirect("/book?waitlist=joined");
}

export async function checkoutAction(
  _previous: BookingActionState,
  formData: FormData,
): Promise<BookingActionState> {
  const emailRaw = String(formData.get("email") ?? "");
  let bookingId = "";
  try {
    assertRateLimit(`checkout:${emailRaw.trim().toLowerCase()}`);
    const executor = await getExecutor();
    const existing = await getSession();
    let userId = existing?.userId ?? "";
    const email = assertEmail(emailRaw);
    if (existing && existing.email !== email) {
      return { error: "Sign out before booking with a different email.", code: "invalid" };
    }
    if (!existing) {
      const password = String(formData.get("password") ?? "");
      const created = await signUpHomeowner(executor, { email, password });
      await persistSession(created.token, created.expiresAt);
      userId = created.userId;
    }

    const input = checkoutFrom(formData);
    const result = await placeBooking(executor, userId, input);
    if (!result.ok) {
      return {
        error: "That sandbox card was declined. No job was created.",
        code: "payment_failed",
      };
    }
    bookingId = result.bookingId;
  } catch (error) {
    const code = error instanceof CheckoutError ? error.code : "invalid";
    return { error: messageFrom(error), code };
  }
  redirect(`/bookings/${bookingId}`);
}

function addressFrom(formData: FormData) {
  return {
    line1: String(formData.get("line1") ?? ""),
    city: String(formData.get("city") ?? ""),
    stateCode: String(formData.get("stateCode") ?? ""),
    postalCode: String(formData.get("postalCode") ?? ""),
  };
}

function pinFrom(formData: FormData) {
  const latitude = Number(formData.get("latitude"));
  const longitude = Number(formData.get("longitude"));
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return null;
  }
  if (String(formData.get("latitude") ?? "") === "" || String(formData.get("longitude") ?? "") === "") {
    return null;
  }
  return { latitude, longitude };
}

function checkoutFrom(formData: FormData): CheckoutInput {
  const preference = String(formData.get("preference") ?? "earliest");
  return {
    ...addressFrom(formData),
    pin: pinFrom(formData),
    serviceSlug: String(formData.get("serviceSlug") ?? ""),
    propertyUse: String(formData.get("propertyUse") ?? ""),
    stories: String(formData.get("stories") ?? ""),
    exteriorAccess: String(formData.get("exteriorAccess") ?? ""),
    unusualHeight: formData.get("unusualHeight") === "yes",
    guardsBlockService: formData.get("guardsBlockService") === "yes",
    safetyBlocksService: formData.get("safetyBlocksService") === "yes",
    accessNotes: String(formData.get("accessNotes") ?? ""),
    gateNotes: String(formData.get("gateNotes") ?? ""),
    pets: String(formData.get("pets") ?? ""),
    gutterGuards: String(formData.get("gutterGuards") ?? ""),
    unusualFeatures: String(formData.get("unusualFeatures") ?? ""),
    detachedStructures: String(formData.get("detachedStructures") ?? ""),
    preference: preference === "flexible" || preference === "scheduled" ? preference : "earliest",
    requestedDate: String(formData.get("requestedDate") ?? "") || null,
    requestedWindow:
      formData.get("requestedWindow") === "afternoon"
        ? "afternoon"
        : formData.get("requestedWindow") === "morning"
          ? "morning"
          : null,
    customerName: String(formData.get("name") ?? ""),
    customerPhone: String(formData.get("phone") ?? ""),
    cardNumber: String(formData.get("cardNumber") ?? ""),
    idempotencyKey: String(formData.get("idempotencyKey") ?? ""),
  };
}

function assertRateLimit(key: string): void {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter((timestamp) => now - timestamp < 15 * 60 * 1000);
  if (recent.length >= 8) {
    throw new Error("Too many attempts. Wait a few minutes and try again.");
  }
  recent.push(now);
  attempts.set(key, recent);
}

function messageFrom(error: unknown): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return "Something went wrong. Try again.";
}
