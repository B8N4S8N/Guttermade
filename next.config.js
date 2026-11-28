/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Next.js allows the hostname the dev server started as (localhost) and
  // blocks other hosts from /_next, including the HMR socket. Browsers and
  // checks that open 127.0.0.1 need that host listed or client components
  // never hydrate. See allowedDevOrigins.
  allowedDevOrigins: ["127.0.0.1"],
  // PGlite and node-postgres use Node filesystem and sockets. Bundling them
  // breaks path handling inside the Next.js server.
  serverExternalPackages: ["@electric-sql/pglite", "pg"],
};

module.exports = nextConfig;
