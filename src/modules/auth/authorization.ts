import { SUPER_ADMINISTRATOR } from "./roles";

export class AuthorizationError extends Error {
  readonly status = 403;

  constructor(message: string) {
    super(message);
    this.name = "AuthorizationError";
  }
}

/**
 * Business-rule changes are limited to the super administrator in this phase.
 * This helper is for interface display. The database policy is authoritative.
 */
export function canChangeBusinessRules(roles: readonly string[]): boolean {
  return roles.includes(SUPER_ADMINISTRATOR);
}
