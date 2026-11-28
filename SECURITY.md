# Security

Authentication is the local adapter in `src/modules/auth/local-dev-adapter.ts`. Passwords are hashed with scrypt. The database stores an HMAC of the session token, not the raw token. The cookie is HTTP-only and `SameSite=Lax`.

`app.register_homeowner` grants only the homeowner role. Password hashes are read through `app.lookup_local_user`, which is not granted to `app_user`.

Request code that reads or writes tenant data uses `withRole`, which runs `SET LOCAL ROLE app_user` and sets `app.user_id`. Policies then apply. Superusers bypass row-level security, so production should connect as a role like `app_server` and assume `app_user`.

Business-rule inserts require `app.is_super_admin()`. A homeowner or finance administrator cannot insert a version. Rule rows are not updated in place. Audit rows are insert-only for the application role.

A contractor business owner can submit a trade license only with status `submitted`. Setting `verified` requires a super administrator.

Sign-in, sign-up, address checks, waitlist joins, and checkout are rate-limited in the server process. That limiter does not survive multiple instances. Checkout stores the property address for the homeowner. It does not store the sandbox card number. Evidence files are not collected. Homeowners can read their own bookings through row-level security. They are not granted inserts on jobs.

`AUTH_SECRET` must be set in production. Do not commit passwords or connection strings.
