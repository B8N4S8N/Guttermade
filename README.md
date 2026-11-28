# GutterMade

GutterMade is a two-sided marketplace for residential gutter cleaning. Homeowners buy a standard service. Approved contractors will later claim the purchased job. This repository contains the Phase 1 foundation and Phase 2 homeowner booking.

Checkout uses one sandbox payment adapter. It does not charge a bank. A declined sandbox card does not create a job. The only seeded place that can accept a booking is McMinnville, ZIP 97128, and that is not a claim that a contractor is available. Other addresses can join a waitlist. Nothing in this build invents reviews, coverage, or statistics.

## Setup

Requirements: Node.js 22.

```sh
npm install
npm test
npm run dev
```

Open http://localhost:3000. `127.0.0.1` is also allowed for the dev server.

With no `DATABASE_URL`, the app creates a local Postgres-compatible database in `.data/pglite` and applies `db/migrations`. Delete `.data` to reset that database.

To use your own Postgres database:

```sh
# DATABASE_URL=postgresql://localhost:5432/guttermade
npm run db:migrate
```

Copy `.env.example` if you want a file for local variables. Do not commit secrets.

### Local accounts

Authentication is one local development adapter, marked in `src/modules/auth/local-dev-adapter.ts`. It is the stand-in for Supabase Auth. Do not add a second login system.

Create a homeowner from the sign-in page. Create a super administrator from the shell:

```sh
LOCAL_DEV_ADMIN_EMAIL=you@example.com LOCAL_DEV_ADMIN_PASSWORD='a-long-password' npm run auth:create-admin
```

The password needs at least 12 characters. The script refuses an email that already exists.

Set `AUTH_SECRET` to a long random value before any production deployment. Session tokens are HMAC-signed with it. Local development uses a fixed dev-only fallback.

## What is enforced

- The seeded active catalog is single-story gutter cleaning at 19900 cents and two-story at 24900 cents.
- Further services can be added later as data. This phase does not seed them.
- Business rule edits append a new version and require the super administrator role, in the application and in row-level security.
- Oregon is the first seeded recruitment market. The schema is country, state, county, city, ZIP code, and polygon.
- Licensed contracting and per-job insurance are stored as boundaries and are off.
- A marketplace job is inserted only after the sandbox adapter accepts a card, and only for an eligible residential property in a postal coverage with `accepts_bookings`.

Sandbox cards, entered only at checkout and not stored: `4242424242424242` succeeds, `4000000000000077` authorizes, and `4000000000000002` declines.

Product requirements are in `PRD.md`. Decisions and unresolved legal items are in `DECISIONS.md`.

## Earlier code

`legacy/platforms-starter/` keeps the previous Next.js 12 pages application. It is not part of this build. See `legacy/platforms-starter/LEGACY.md`.
