# Changelog

## Unreleased

### Added

- Phase 1 foundation for the GutterMade marketplace.
- Next.js App Router application, TypeScript, Tailwind, and the section 28 palette with Geist, light and dark themes, and accessible form, button, and dialog primitives.
- Temporary GutterMade wordmark. The previous repository mark belongs to the preserved platforms starter and is not used.
- One local development authentication adapter with the section 4 roles, server-side checks, and Postgres row-level security prepared for a later Supabase Auth replacement.
- Migrations for identity, roles, the service catalog, versioned membership and business rules, nationwide geography, and anchors for later bookings, assignments, and ledger entries.
- Launch seed: single-story gutter cleaning at 19900 cents and two-story at 24900 cents. Free, Hustler, and Pro membership configuration. Oregon as the first recruitment market, including Yamhill County, McMinnville, and ZIP 97128.
- A license record and verification status for a future licensed-company path, left disabled. An insurance module boundary that refuses to bind a policy.
- Tests for the two launch prices, proposed-default rule metadata, and the rule that a non-administrator cannot change business rules.
- `PRD.md`, `DECISIONS.md`, and this changelog.
- Phase 2 homeowner booking: landing page, address check, booking wizard, sandbox payment, confirmation, and a customer dashboard for a real booking.
- A postal coverage can accept bookings without claiming contractor coverage. The seed allows ZIP 97128 only.
- A database trigger that refuses a marketplace job without an accepted sandbox payment, an eligible property, and a bookable postal code.

### Fixed

- Development client hydration when the app is opened at `127.0.0.1`. Next.js blocks that host from the dev socket unless it is listed in `allowedDevOrigins`.

The previous pages-router application remains in `legacy/platforms-starter/`.
