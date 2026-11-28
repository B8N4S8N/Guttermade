# Operations

This phase runs locally. There is no production deployment, email provider, or insurance carrier. Payments are the sandbox adapter unless `STRIPE_SECRET_KEY` is set, in which case the app refuses to run checkout rather than guessing. A live Stripe key is refused.

```sh
npm install
npm test
npm run dev
```

`npm run db:migrate` applies SQL migrations. `npm run auth:create-admin` creates one local super administrator from `LOCAL_DEV_ADMIN_EMAIL` and `LOCAL_DEV_ADMIN_PASSWORD`.

The local database directory is `.data/pglite`. Removing it and starting again reapplies the migrations and the launch seed. That also removes local accounts.

If a migration fails halfway on a persistent database, the failure is recorded only after every statement in that file succeeds. Fix the database or reset the local data directory before retrying.

Do not point `DATABASE_URL` at a database that contains real customer data. Do not take a live charge.
