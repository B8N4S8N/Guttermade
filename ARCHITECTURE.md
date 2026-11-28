# Architecture

Phase 1 is a modular monolith on the Next.js App Router.

| Module | Responsibility |
| --- | --- |
| `src/modules/auth` | The only authentication adapter, passwords, sessions, and role names. |
| `src/modules/catalog` | Reads active services and current prices. |
| `src/modules/rules` | Reads business rules and appends a new version. |
| `src/modules/geography` | Reads markets and the places recorded under them. |
| `src/modules/contractors` | Decides whether a contractor may perform a service. |
| `src/modules/insurance` | The per-job insurance boundary. It does not bind a policy. |
| `src/modules/address` | Validates an address and decides whether it is bookable, out of market, or invalid. |
| `src/modules/bookings` | Checkout, the proposed service window, and the homeowner's own bookings. |
| `src/modules/payments` | The only payment adapter. Sandbox only until Stripe test mode replaces it. |
| `src/modules/db` | Migrations, Postgres or local PGlite, and `withRole`. |
| `src/app` | Pages. They call modules. They do not own business rules. |

`src/server/actions.ts` is the request boundary for sign-in, sign-up, sign-out, and rule changes. `src/server/booking-actions.ts` is the request boundary for address checks, the waitlist, and checkout. Authorization is repeated in the domain function and in row-level security.

Assignment and ledger work should keep extending the existing tables and call domain modules rather than put rules in components.

Claiming, deadlines, rescue, notifications, and a live map are not implemented. Checkout geocodes a recorded city polygon and can nudge that pin. It does not call an external geocoder.
