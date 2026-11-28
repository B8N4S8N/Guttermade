"use client";

import { useActionState, useState } from "react";
import {
  assessAddressAction,
  checkoutAction,
  joinWaitlistAction,
  type BookingActionState,
} from "@/server/booking-actions";
import { formatUsdFromCents } from "@/modules/money";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

type ServiceChoice = {
  slug: string;
  name: string;
  summary: string;
  amountCents: number;
  stories: number | null;
};

type WizardProps = {
  services: ServiceChoice[];
  windowMinutes: number;
  signedInEmail: string | null;
  initialAddress: {
    line1: string;
    city: string;
    stateCode: string;
    postalCode: string;
  };
};

const emptyAction: BookingActionState = { error: "", code: "" };
const steps = ["Address", "Home", "Property", "Schedule", "You", "Payment"] as const;

export function BookingWizard({
  services,
  windowMinutes,
  signedInEmail,
  initialAddress,
}: WizardProps) {
  const [step, setStep] = useState(0);
  const [line1, setLine1] = useState(initialAddress.line1);
  const [city, setCity] = useState(initialAddress.city);
  const [stateCode, setStateCode] = useState(initialAddress.stateCode);
  const [postalCode, setPostalCode] = useState(initialAddress.postalCode);
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [addressNote, setAddressNote] = useState("");
  const [outOfMarket, setOutOfMarket] = useState(false);
  const [serviceSlug, setServiceSlug] = useState(services[0]?.slug ?? "");
  const [stories, setStories] = useState("1");
  const [propertyUse, setPropertyUse] = useState("residential");
  const [exteriorAccess, setExteriorAccess] = useState("yes");
  const [unusualHeight, setUnusualHeight] = useState(false);
  const [guards, setGuards] = useState("none");
  const [safety, setSafety] = useState(false);
  const [accessNotes, setAccessNotes] = useState("");
  const [gateNotes, setGateNotes] = useState("");
  const [pets, setPets] = useState("");
  const [unusualFeatures, setUnusualFeatures] = useState("");
  const [detachedStructures, setDetachedStructures] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState(signedInEmail ?? "");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerPassword, setCustomerPassword] = useState("");
  const [preference, setPreference] = useState("earliest");
  const [requestedDate, setRequestedDate] = useState("");
  const [requestedWindow, setRequestedWindow] = useState("morning");
  const [stepError, setStepError] = useState("");
  const [checking, setChecking] = useState(false);
  const [idempotencyKey, setIdempotencyKey] = useState(() => crypto.randomUUID());
  const [waitlistState, joinWaitlist, waitlistPending] = useActionState(joinWaitlistAction, emptyAction);
  const [checkoutState, checkout, checkoutPending] = useActionState(
    async (previous: BookingActionState, formData: FormData) => {
      const result = await checkoutAction(previous, formData);
      if (result.code === "payment_failed") {
        setIdempotencyKey(crypto.randomUUID());
      }
      return result;
    },
    emptyAction,
  );

  const selected = services.find((service) => service.slug === serviceSlug) ?? services[0];
  const proposedHours = Math.round(windowMinutes / 60);

  async function continueFromAddress() {
    setChecking(true);
    setStepError("");
    const formData = new FormData();
    formData.set("line1", line1);
    formData.set("city", city);
    formData.set("stateCode", stateCode);
    formData.set("postalCode", postalCode);
    if (latitude && longitude) {
      formData.set("latitude", latitude);
      formData.set("longitude", longitude);
    }
    const result = await assessAddressAction(emptyAction, formData);
    setChecking(false);
    if (result.error) {
      setOutOfMarket(false);
      setStepError(result.error);
      return;
    }
    if (result.code === "out_of_market") {
      setOutOfMarket(true);
      setAddressNote(result.assessment?.outcome === "out_of_market" ? result.assessment.message : "");
      return;
    }
    if (result.assessment?.outcome === "bookable") {
      setOutOfMarket(false);
      setLatitude(String(result.assessment.latitude));
      setLongitude(String(result.assessment.longitude));
      setAddressNote(
        `${result.assessment.marketName} is ${result.assessment.marketStatus}. This ZIP can accept a booking in this database. That is not a claim that a contractor is available.`,
      );
      setStep(1);
    }
  }

  function continueFromHome() {
    if (stories === "more") {
      setStepError("Buildings over two stories are outside this service. No job will be created.");
      return;
    }
    if (!selected) {
      setStepError("Choose a service.");
      return;
    }
    if (stories === "1" && selected.stories === 2) {
      setStepError("A one-story home uses the single-story price.");
      return;
    }
    if (stories === "2" && selected.stories === 1) {
      setStepError("A two-story home uses the two-story price.");
      return;
    }
    setStepError("");
    setStep(2);
  }

  function continueFromProperty() {
    if (propertyUse !== "residential") {
      setStepError("Commercial buildings are outside this service. No job will be created.");
      return;
    }
    if (exteriorAccess !== "yes") {
      setStepError("The service needs exterior access. No job will be created.");
      return;
    }
    if (unusualHeight || guards === "blocks" || safety) {
      setStepError("This property is outside the service. No job will be created.");
      return;
    }
    setStepError("");
    setStep(3);
  }

  function continueFromSchedule() {
    if (preference === "scheduled" && (!requestedDate || !requestedWindow)) {
      setStepError("Choose a requested date and a morning or afternoon window.");
      return;
    }
    setStepError("");
    setStep(4);
  }

  function continueFromCustomer() {
    if (customerName.trim().length < 1 || customerPhone.replace(/\D/g, "").length < 10) {
      setStepError("Enter your name and phone number.");
      return;
    }
    if (!signedInEmail && customerPassword.length < 12) {
      setStepError("Use at least 12 characters for the password.");
      return;
    }
    setStepError("");
    setStep(5);
  }

  return (
    <div className="grid gap-6">
      <ol className="flex flex-wrap gap-2" aria-label="Booking steps">
        {steps.map((label, index) => (
          <li
            key={label}
            className={`rounded-full px-3 py-1 text-sm ${index === step ? "bg-primary text-white" : "bg-surface text-muted"}`}
            aria-current={index === step ? "step" : undefined}
          >
            {index + 1}. {label}
          </li>
        ))}
      </ol>

      {step === 0 ? (
        <section className="grid gap-4" aria-labelledby="address-step">
          <h2 id="address-step" className="text-2xl font-semibold">
            Property address
          </h2>
          <p className="text-sm text-muted">
            Suggestions are places recorded in this database, not a national address book.
          </p>
          <TextField label="Street address" name="line1" value={line1} onChange={(event) => setLine1(event.target.value)} autoComplete="street-address" required />
          <div className="grid gap-4 sm:grid-cols-3">
            <TextField label="City" name="city" value={city} onChange={(event) => setCity(event.target.value)} autoComplete="address-level2" required />
            <TextField label="State" name="stateCode" value={stateCode} onChange={(event) => setStateCode(event.target.value)} autoComplete="address-level1" maxLength={2} required />
            <TextField label="ZIP code" name="postalCode" value={postalCode} onChange={(event) => setPostalCode(event.target.value)} autoComplete="postal-code" inputMode="numeric" required />
          </div>
          {latitude && longitude ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="Pin latitude" name="latitude" value={latitude} onChange={(event) => setLatitude(event.target.value)} inputMode="decimal" hint="Starts at the center of the recorded city polygon." />
              <TextField label="Pin longitude" name="longitude" value={longitude} onChange={(event) => setLongitude(event.target.value)} inputMode="decimal" />
            </div>
          ) : null}
          {addressNote ? <p className="text-sm text-muted">{addressNote}</p> : null}
          {stepError ? <p role="alert" className="text-sm text-danger">{stepError}</p> : null}
          {outOfMarket ? (
            <WaitlistForm
              line1={line1}
              city={city}
              stateCode={stateCode}
              postalCode={postalCode}
              signedInEmail={signedInEmail}
              action={joinWaitlist}
              pending={waitlistPending}
              error={waitlistState.error}
            />
          ) : (
            <Button type="button" onClick={() => void continueFromAddress()} disabled={checking}>
              {checking ? "Checking address" : "Continue"}
            </Button>
          )}
        </section>
      ) : null}

      {step === 1 ? (
        <section className="grid gap-4" aria-labelledby="home-step">
          <h2 id="home-step" className="text-2xl font-semibold">
            Home type
          </h2>
          <p className="text-sm text-muted">
            Both prices include accessible debris removal, downspout openings, a drainage check where safe, debris cleanup, before-and-after photos, and a digital completion report. Repairs, guards, roof cleaning, and other trades are not included.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {services.map((service) => (
              <label key={service.slug} className={`grid gap-2 rounded-3xl border p-6 ${service.slug === serviceSlug ? "border-primary" : "border-border"} bg-surface`}>
                <span className="flex items-center justify-between gap-3">
                  <span className="text-xl font-semibold">{service.name}</span>
                  <input type="radio" name="serviceSlug" value={service.slug} checked={service.slug === serviceSlug} onChange={() => setServiceSlug(service.slug)} />
                </span>
                <span className="numeric text-4xl font-semibold">{formatUsdFromCents(service.amountCents)}</span>
                <span className="text-sm text-muted">{service.summary}</span>
              </label>
            ))}
          </div>
          <fieldset className="grid gap-2">
            <legend className="text-sm font-medium">Stories</legend>
            {[
              ["1", "One story"],
              ["2", "Two stories"],
              ["unsure", "I'm not sure"],
              ["more", "More than two"],
            ].map(([value, label]) => (
              <label key={value} className="flex min-h-11 items-center gap-3">
                <input type="radio" name="stories" value={value} checked={stories === value} onChange={() => setStories(value)} />
                {label}
              </label>
            ))}
          </fieldset>
          {stepError ? <p role="alert" className="text-sm text-danger">{stepError}</p> : null}
          <div className="flex gap-3">
            <Button type="button" variant="secondary" onClick={() => setStep(0)}>Back</Button>
            <Button type="button" onClick={continueFromHome}>Continue</Button>
          </div>
        </section>
      ) : null}

      {step === 2 ? (
        <section className="grid gap-4" aria-labelledby="property-step">
          <h2 id="property-step" className="text-2xl font-semibold">
            Property information
          </h2>
          <p className="text-sm text-muted">Property photos are not collected in this phase.</p>
          <fieldset className="grid gap-2">
            <legend className="text-sm font-medium">Property</legend>
            <label className="flex min-h-11 items-center gap-3">
              <input type="radio" name="propertyUse" checked={propertyUse === "residential"} onChange={() => setPropertyUse("residential")} />
              House
            </label>
            <label className="flex min-h-11 items-center gap-3">
              <input type="radio" name="propertyUse" checked={propertyUse === "commercial"} onChange={() => setPropertyUse("commercial")} />
              Commercial building
            </label>
          </fieldset>
          <fieldset className="grid gap-2">
            <legend className="text-sm font-medium">Exterior access</legend>
            <label className="flex min-h-11 items-center gap-3">
              <input type="radio" checked={exteriorAccess === "yes"} onChange={() => setExteriorAccess("yes")} />
              The gutters can be reached from outside
            </label>
            <label className="flex min-h-11 items-center gap-3">
              <input type="radio" checked={exteriorAccess === "no"} onChange={() => setExteriorAccess("no")} />
              No exterior access
            </label>
          </fieldset>
          <label className="flex min-h-11 items-center gap-3">
            <input type="checkbox" checked={unusualHeight} onChange={(event) => setUnusualHeight(event.target.checked)} />
            Unusual building height
          </label>
          <label className="flex min-h-11 items-center gap-3">
            <input type="checkbox" checked={safety} onChange={(event) => setSafety(event.target.checked)} />
            There is a known safety concern that should block service
          </label>
          <fieldset className="grid gap-2">
            <legend className="text-sm font-medium">Gutter guards</legend>
            {[
              ["none", "No guards"],
              ["present", "Guards are present and cleaning can still be done"],
              ["blocks", "Guards block cleaning"],
            ].map(([value, label]) => (
              <label key={value} className="flex min-h-11 items-center gap-3">
                <input type="radio" name="guards" checked={guards === value} onChange={() => setGuards(value)} />
                {label}
              </label>
            ))}
          </fieldset>
          <TextField label="Access notes" name="accessNotes" value={accessNotes} onChange={(event) => setAccessNotes(event.target.value)} />
          <TextField label="Gate" name="gateNotes" value={gateNotes} onChange={(event) => setGateNotes(event.target.value)} />
          <TextField label="Pets" name="pets" value={pets} onChange={(event) => setPets(event.target.value)} />
          <TextField label="Detached structures" name="detachedStructures" value={detachedStructures} onChange={(event) => setDetachedStructures(event.target.value)} />
          <TextField label="Anything unusual" name="unusualFeatures" value={unusualFeatures} onChange={(event) => setUnusualFeatures(event.target.value)} />
          {stepError ? <p role="alert" className="text-sm text-danger">{stepError}</p> : null}
          <div className="flex gap-3">
            <Button type="button" variant="secondary" onClick={() => setStep(1)}>Back</Button>
            <Button type="button" onClick={continueFromProperty}>Continue</Button>
          </div>
        </section>
      ) : null}

      {step === 3 ? (
        <section className="grid gap-4" aria-labelledby="schedule-step">
          <h2 id="schedule-step" className="text-2xl font-semibold">
            Scheduling
          </h2>
          <p className="text-sm text-muted">
            The stored proposed window is {proposedHours} hours. This market is still recruiting, so that window is not a capacity guarantee and no appointment is confirmed.
          </p>
          {[
            ["earliest", "Earliest available service"],
            ["flexible", "Flexible within the proposed window"],
            ["scheduled", "Request a date"],
          ].map(([value, label]) => (
            <label key={value} className="flex min-h-11 items-center gap-3">
              <input type="radio" name="preference" checked={preference === value} onChange={() => setPreference(value)} />
              {label}
            </label>
          ))}
          {preference === "scheduled" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="Requested date" name="requestedDate" type="date" value={requestedDate} onChange={(event) => setRequestedDate(event.target.value)} />
              <fieldset className="grid gap-2">
                <legend className="text-sm font-medium">Requested window</legend>
                <label className="flex min-h-11 items-center gap-3">
                  <input type="radio" checked={requestedWindow === "morning"} onChange={() => setRequestedWindow("morning")} />
                  Morning
                </label>
                <label className="flex min-h-11 items-center gap-3">
                  <input type="radio" checked={requestedWindow === "afternoon"} onChange={() => setRequestedWindow("afternoon")} />
                  Afternoon
                </label>
              </fieldset>
            </div>
          ) : null}
          {stepError ? <p role="alert" className="text-sm text-danger">{stepError}</p> : null}
          <div className="flex gap-3">
            <Button type="button" variant="secondary" onClick={() => setStep(2)}>Back</Button>
            <Button type="button" onClick={continueFromSchedule}>Continue</Button>
          </div>
        </section>
      ) : null}

      {step === 4 ? (
        <section className="grid gap-4" aria-labelledby="customer-step">
          <h2 id="customer-step" className="text-2xl font-semibold">
            Your details
          </h2>
          <p className="text-sm text-muted">
            {signedInEmail
              ? `Booking as ${signedInEmail}.`
              : "Create a homeowner account as part of checkout. Price and availability are already shown."}
          </p>
          <TextField label="Name" name="customerName" autoComplete="name" value={customerName} onChange={(event) => setCustomerName(event.target.value)} required />
          <TextField label="Email" name="customerEmail" type="email" autoComplete="email" value={customerEmail} onChange={(event) => setCustomerEmail(event.target.value)} readOnly={Boolean(signedInEmail)} required />
          <TextField label="Phone" name="customerPhone" type="tel" autoComplete="tel" value={customerPhone} onChange={(event) => setCustomerPhone(event.target.value)} required />
          {signedInEmail ? null : (
            <TextField label="Password" name="customerPassword" type="password" autoComplete="new-password" minLength={12} hint="At least 12 characters." value={customerPassword} onChange={(event) => setCustomerPassword(event.target.value)} required />
          )}
          {stepError ? <p role="alert" className="text-sm text-danger">{stepError}</p> : null}
          <div className="flex gap-3">
            <Button type="button" variant="secondary" onClick={() => setStep(3)}>Back</Button>
            <Button type="button" onClick={continueFromCustomer}>Continue</Button>
          </div>
        </section>
      ) : null}

      {step === 5 && selected ? (
        <section className="grid gap-4" aria-labelledby="payment-step">
          <h2 id="payment-step" className="text-2xl font-semibold">
            Payment
          </h2>
          <dl className="grid gap-3 rounded-3xl border border-border bg-surface p-6">
            <div>
              <dt className="text-sm text-muted">Service</dt>
              <dd>{selected.name}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Address</dt>
              <dd>{line1}, {city}, {stateCode} {postalCode}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Proposed window</dt>
              <dd>{preference === "scheduled" ? `Requested ${requestedDate}, ${requestedWindow}` : `${proposedHours} hours from checkout, not a guarantee`}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Price</dt>
              <dd className="numeric">{formatUsdFromCents(selected.amountCents)}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Discounts</dt>
              <dd>None</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Tax</dt>
              <dd>Not calculated in this build. None is charged.</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Total</dt>
              <dd className="numeric text-2xl font-semibold">{formatUsdFromCents(selected.amountCents)}</dd>
            </div>
          </dl>
          <p className="text-sm text-muted">
            Cancellation and refund terms are not approved yet. This sandbox payment does not charge a bank.
          </p>
          <form action={checkout} className="grid gap-4">
            <input type="hidden" name="line1" value={line1} />
            <input type="hidden" name="city" value={city} />
            <input type="hidden" name="stateCode" value={stateCode} />
            <input type="hidden" name="postalCode" value={postalCode} />
            <input type="hidden" name="latitude" value={latitude} />
            <input type="hidden" name="longitude" value={longitude} />
            <input type="hidden" name="serviceSlug" value={selected.slug} />
            <input type="hidden" name="stories" value={stories} />
            <input type="hidden" name="propertyUse" value={propertyUse} />
            <input type="hidden" name="exteriorAccess" value={exteriorAccess} />
            <input type="hidden" name="unusualHeight" value={unusualHeight ? "yes" : "no"} />
            <input type="hidden" name="guardsBlockService" value={guards === "blocks" ? "yes" : "no"} />
            <input type="hidden" name="gutterGuards" value={guards} />
            <input type="hidden" name="safetyBlocksService" value={safety ? "yes" : "no"} />
            <input type="hidden" name="accessNotes" value={accessNotes} />
            <input type="hidden" name="gateNotes" value={gateNotes} />
            <input type="hidden" name="pets" value={pets} />
            <input type="hidden" name="unusualFeatures" value={unusualFeatures} />
            <input type="hidden" name="detachedStructures" value={detachedStructures} />
            <input type="hidden" name="preference" value={preference} />
            <input type="hidden" name="requestedDate" value={requestedDate} />
            <input type="hidden" name="requestedWindow" value={preference === "scheduled" ? requestedWindow : ""} />
            <input type="hidden" name="idempotencyKey" value={idempotencyKey} />
            <input type="hidden" name="name" value={customerName} />
            <input type="hidden" name="email" value={customerEmail} />
            <input type="hidden" name="phone" value={customerPhone} />
            {signedInEmail ? null : <input type="hidden" name="password" value={customerPassword} />}
            <TextField
              label="Sandbox card number"
              name="cardNumber"
              inputMode="numeric"
              autoComplete="off"
              hint="Use 4242424242424242 to approve, 4000000000000077 to authorize, or 4000000000000002 to decline. Nothing is charged."
              required
            />
            {checkoutState.error ? <p role="alert" className="text-sm text-danger">{checkoutState.error}</p> : null}
            <div className="flex gap-3">
              <Button type="button" variant="secondary" onClick={() => setStep(4)}>Back</Button>
              <Button type="submit" disabled={checkoutPending}>
                {checkoutPending ? "Submitting" : "Pay in sandbox"}
              </Button>
            </div>
          </form>
        </section>
      ) : null}
    </div>
  );
}

function WaitlistForm({
  line1,
  city,
  stateCode,
  postalCode,
  signedInEmail,
  action,
  pending,
  error,
}: {
  line1: string;
  city: string;
  stateCode: string;
  postalCode: string;
  signedInEmail: string | null;
  action: (payload: FormData) => void;
  pending: boolean;
  error: string;
}) {
  return (
    <form action={action} className="grid gap-4 rounded-3xl border border-border bg-surface p-6">
      <h3 className="text-xl font-semibold">Join the waitlist</h3>
      <p className="text-sm text-muted">
        This does not create a booking or a job, and it does not mean a crew will be assigned.
      </p>
      <input type="hidden" name="line1" value={line1} />
      <input type="hidden" name="city" value={city} />
      <input type="hidden" name="stateCode" value={stateCode} />
      <input type="hidden" name="postalCode" value={postalCode} />
      <TextField label="Name" name="name" autoComplete="name" required />
      <TextField label="Email" name="email" type="email" autoComplete="email" defaultValue={signedInEmail ?? ""} required />
      <TextField label="Phone" name="phone" type="tel" autoComplete="tel" />
      {error ? <p role="alert" className="text-sm text-danger">{error}</p> : null}
      <Button type="submit" disabled={pending}>{pending ? "Saving" : "Join the waitlist"}</Button>
    </form>
  );
}
