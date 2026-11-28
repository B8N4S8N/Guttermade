# Decisions

## Approved direction, 2026-11-28

The product owner approved this direction. It is also recorded as Addendum A in `PRD.md`.

Launch scope is still exactly two active services: single-story gutter cleaning at $199 (19900 cents) and two-story gutter cleaning at $249 (24900 cents). Softwash, roof cleaning, window washing, and general contracting are not built or seeded in this phase.

The platform is not hardcoded as Oregon-only or as a permanent two-product system.

- Geography is country, state, county, city, ZIP code, and polygon. Oregon is the first seeded market, with status `recruitment`. McMinnville, Yamhill County, and ZIP 97128 show that a city can be represented. There is no Oregon-specific table or column, and no generated pages for unserved cities.
- A service is a catalog row with a name, price versions, eligibility rules, and `requires_trade_license`. Later services can be inserted by configuration and left inactive. This phase does not seed fake offerings. The seed migration checks that exactly two services are active. That check runs once at seed time. It is not a permanent cap.
- Approved contractors may perform jobs that do not require a trade license. A company can store a license authority (such as CCB), a license number, and a verification status. A business owner may submit a license. Only a super administrator can mark it verified. `licensed_contracting_enabled` is false, so a verified license does not unlock license-required work.
- Per-job insurance is the `JobInsuranceBinder` interface in `src/modules/insurance/job-insurance.ts`. The only implementation throws `JobInsuranceNotConfiguredError`. `job_insurance_bindings` cannot store a carrier key or any status other than `not_configured`. There is no carrier API, no fabricated policy, and no charge.

## Catalog and rule approval

The two launch prices and the gutter-cleaning scope of those two active services are `definitive`.

Free, Hustler, and Pro monthly prices ($0, $14, $29) and contractor shares (50%, 60%, 70%) are `launch_configuration`. Section 5 says to implement them. They are not labeled proposed defaults, and saving them here is not a legal sign-off.

These section 40 values are `proposed_default`. They are stored that way and must not be treated as production-approved:

- Daily, monthly, and unfinished-assignment quotas, including unlimited Pro volume.
- Release delays: Pro immediately, Hustler after 60 minutes, Free after 120 minutes.
- Scheduling confirmation deadline of 5 hours.
- Standard fulfillment window of 48 hours, the 24-hour reminder, the 12-hour reconfirmation, and the 6-hour critical review.
- Reclamation eligibility for an unstarted overdue assignment.
- Immediate rescue access for eligible tiers and the $25 default rescue incentive.
- The $20 customer recovery credit.
- The rolling 30-day reliability review and the four avoidable-miss outcomes (warning, 24-hour restriction, 7-day restriction, account review).
- Pro referral commission of 30%, the proposed $20 customer referral discount, and the proposed 5% customer referral commission.
- The 10% recovery contribution concept, stored disabled.

Editing a rule appends a version and copies the existing approval status. An edit does not promote a proposed default to definitive.

Service prices live on `service_price_versions`. Membership values live on `membership_entitlements`. Other scalars live on `business_rules`. Each value has one home.

Money is integer cents. Shares and commissions are basis points. Example, not a second stored price: 19900 cents at 5000 basis points is 9950 cents ($99.50).

## Authentication

No Supabase project or credentials are configured in this repository. The app has one authentication adapter, the local development adapter. It is marked for replacement by Supabase Auth. Database policies use `app.current_user_id()`, which a replacement should point at `auth.uid()`.

New sign-ups receive only the homeowner role. Phase 1 business-rule changes require `super_administrator`. That check is in the domain function and in row-level security.

Runtime queries are expected to `SET ROLE app_user`. Superusers bypass row-level security, so a production `DATABASE_URL` should not be a superuser. `app_server` is the non-login role intended to own that connection and assume `app_user`.

## Geography and maps

Polygons are GeoJSON in SRID 4326. The Oregon market polygon is a simplified extent, not a survey boundary. PostGIS is the production spatial index from section 30.4 and is not installed in this phase. A later migration can add a geography column from the stored GeoJSON.

City landing pages wait until a market is actually served. This phase has a markets list, not thousands of city URLs.

## Insurance seam

Call `jobInsuranceBinder.bindForJob` when a later phase needs a policy for a job. Do not call a carrier from a page component. Enabling a carrier requires a real provider, a migration that allows a new binding status, and a binder that returns only a policy the carrier actually bound.

## Payments

Phase 2 checkout has one payment adapter, `getPaymentAdapter` in `src/modules/payments/adapter.ts`. With no Stripe key, that adapter is the sandbox. It accepts two test card numbers and declines the rest. It does not call a bank, does not store the card number, and does not create a job when the card is declined.

A `sk_live_` key is refused. A `sk_test_` key is also refused until Stripe.js is connected in this same module. Raw card numbers will not be sent to Stripe. Do not add a second payment provider beside this module.

Tax is shown as not calculated and stored as 0 cents. Discounts are none. Cancellation terms remain unapproved, so checkout says that instead of inventing a policy.

## Booking coverage

`accepts_bookings` on a market coverage is the only switch that lets an address through checkout. The seed turns it on for ZIP 97128, McMinnville, inside the Oregon recruitment market. That lets a developer complete a sandbox purchase. It does not mean a contractor is available, and it does not make Oregon a special case in the schema. Every other address is offered a waitlist. Unsupported properties are refused and are not waitlisted into dispatch.

## Preserved legacy application

The previous Next.js 12 pages application, including its Prisma schema and PUNK3 mark, is in `legacy/platforms-starter/`. It is not compiled. The product requirements disallow blockchain, NFT, DAO, and token mechanics, and Phase 1 needs the App Router. Keeping the files preserves the earlier work without making it the marketplace.

There were no approved GutterMade brand assets in the repository. The public logos are the old template mark. The app uses a temporary text wordmark.

## Unresolved legal and operational items

Section 33 is not approved. Do not enable production transactions until these are reviewed for Oregon and any later state:

- Licensing requirements.
- Insurance requirements, separate from the unbound per-job seam above.
- Independent contractor classification. Calling a worker an independent contractor does not settle classification.
- Marketplace responsibilities.
- Consumer protection.
- Service guarantee terms.
- Cancellation and refund policies.
- Payment provider compliance.
- Tax obligations and contractor tax reporting.
- Worker safety obligations. Deadline penalties, incentives, and reliability scoring must not pressure unsafe work.
- Privacy requirements.
- Referral rules and promotional rules.
- Recovery contribution disclosures. The 10% concept stays disabled and is not advertised.
- Background screening, if it is used.
- Contractor restriction policies.
- Membership billing during restrictions.
- Compensation after partial service.

Contractors must keep real control over availability, job selection, and business operations. Accepted assignments may carry fulfillment obligations only as the law allows.
