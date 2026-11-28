# Database

Migrations live in `db/migrations` and are applied in filename order. Tests run them on PGlite. `npm run db:migrate` applies them to `DATABASE_URL` or to `.data/pglite`.

Identity: `users`, `user_profiles`, `roles`, `user_roles`, `organizations`, `organization_members`, `sessions`, `authentication_events`.

Contractors: `contractor_profiles`, `trade_licenses`.

Catalog: `service_products`, `service_price_versions`, `service_eligibility_rule_versions`.

Membership: `membership_plans`, `membership_plan_versions`, `membership_entitlements`.

Rules: `business_rule_versions`, `business_rules`, `platform_settings`, `audit_logs`.

Geography: `countries`, `states`, `counties`, `cities`, `postal_codes`, `markets`, `market_coverages`, `geographic_boundaries`.

Booking: `properties`, `bookings`, `booking_status_events`, `customer_payments`, `service_area_waitlist`, plus the Phase 1 `jobs` and `job_insurance_bindings` rows created after an accepted sandbox payment.

`market_coverages.accepts_bookings` is separate from market status. A recruitment market can have one bookable ZIP without meaning a contractor is available. A database trigger rejects a job unless that payment, eligibility, price, and coverage all match.

Still unused by this phase: `job_assignments` and `ledger_entries`.

`job_assignments` allows one row per job with `active_assignment = true`. Ledger rows use nonnegative cents plus a debit or credit direction, and `event_key` is unique. The application role is not granted writes on bookings, jobs, assignments, insurance bindings, or the ledger.

Approval status is `definitive`, `launch_configuration`, or `proposed_default`. See `DECISIONS.md` for which values use which status.

Row-level security is enabled on the application tables. `SECURITY.md` describes the role switch.
