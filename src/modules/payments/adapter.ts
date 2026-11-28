/**
 * PAYMENT ADAPTER
 *
 * One payment boundary. The sandbox implementation is the only one connected.
 * It does not call a bank or Stripe. A later swap replaces getPaymentAdapter
 * with Stripe test mode (Stripe.js, sk_test_ keys only). Do not add a second
 * provider beside this module, and do not accept a live secret key.
 */

export type PaymentOutcome = "succeeded" | "authorized" | "failed";

export type PaymentRequest = {
  amountCents: number;
  idempotencyKey: string;
  cardNumber: string;
};

export type PaymentResult = {
  ok: boolean;
  status: PaymentOutcome;
  providerKey: "sandbox";
  providerReference: string;
};

export interface PaymentAdapter {
  readonly key: "sandbox";
  submit(request: PaymentRequest): PaymentResult;
}

export function getPaymentAdapter(): PaymentAdapter {
  const key = process.env.STRIPE_SECRET_KEY;
  if (key?.startsWith("sk_live_") || (key && !key.startsWith("sk_test_"))) {
    throw new Error("Refusing a live Stripe key. This build does not make real charges.");
  }
  if (key?.startsWith("sk_test_")) {
    throw new Error(
      "A Stripe test key is set, but Stripe.js is not connected. Unset STRIPE_SECRET_KEY to use the sandbox adapter.",
    );
  }
  return sandboxPaymentAdapter;
}

/**
 * SANDBOX PAYMENT ADAPTER
 *
 * No card number is stored. No network call is made.
 * 4242424242424242 is a successful sandbox payment.
 * 4000000000000077 is a valid sandbox authorization.
 * 4000000000000002 is a decline. Anything else fails.
 */
export const sandboxPaymentAdapter: PaymentAdapter = {
  key: "sandbox",
  submit(request) {
    const card = request.cardNumber.replace(/\s+/g, "");
    const reference = `sandbox_${request.idempotencyKey}`;
    if (!Number.isInteger(request.amountCents) || request.amountCents <= 0) {
      return { ok: false, status: "failed", providerKey: "sandbox", providerReference: reference };
    }
    if (card === "4242424242424242") {
      return { ok: true, status: "succeeded", providerKey: "sandbox", providerReference: reference };
    }
    if (card === "4000000000000077") {
      return { ok: true, status: "authorized", providerKey: "sandbox", providerReference: reference };
    }
    return { ok: false, status: "failed", providerKey: "sandbox", providerReference: reference };
  },
};
