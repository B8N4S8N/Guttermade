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
| `src/modules/db` | Migrations, Postgres or local PGlite, and `withRole`. |
| `src/app` | Pages. They call modules. They do not own business rules. |

`src/server/actions.ts` is the request boundary for sign-in, sign-up, sign-out, and rule changes. Authorization is repeated in the domain function and in row-level security.

Later booking, assignment, and ledger work should add tables or columns beside the anchors already in `db/migrations/0001_schema.sql`, and should call domain modules rather than put rules in components.

Background jobs, payments, maps, and notifications are not implemented.
