/**
 * Role slugs stored in the roles table. Server-side checks and row-level
 * security use these values. Adding a role requires a migration and a matching
 * entry here.
 */
export const ROLE_SLUGS = [
  "homeowner",
  "independent_contractor",
  "contractor_business_owner",
  "crew_member",
  "customer_support",
  "quality_assurance",
  "regional_operations_manager",
  "finance_administrator",
  "super_administrator",
] as const;

export type RoleSlug = (typeof ROLE_SLUGS)[number];

export const SUPER_ADMINISTRATOR: RoleSlug = "super_administrator";

export function isRoleSlug(value: string): value is RoleSlug {
  return (ROLE_SLUGS as readonly string[]).includes(value);
}
