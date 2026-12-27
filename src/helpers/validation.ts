export const USER_ROLES = ["doctor", "nurse", "client"] as const;

export type UserRole = (typeof USER_ROLES)[number];

export const EMPLOYEE_ROLES = [
  "doctor",
  "nurse",
] as const satisfies readonly UserRole[];

export const PASSWORD_MIN_LENGTH = 7;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;
const MAX_NAME_LENGTH = 80;

export function normalizeEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;

  const email = value.trim().toLowerCase();

  if (
    !email ||
    email.length > MAX_EMAIL_LENGTH ||
    !EMAIL_PATTERN.test(email)
  ) {
    return null;
  }

  return email;
}

export function normalizeName(value: unknown): string | null {
  if (typeof value !== "string") return null;

  const name = value.trim();

  if (!name || name.length > MAX_NAME_LENGTH) return null;

  return name;
}

export function isValidPassword(value: unknown): value is string {
  // Passwords are intentionally not trimmed: the exact bytes used for hashing
  // must also be used when verifying a later sign-in.
  return (
    typeof value === "string" &&
    value.length >= PASSWORD_MIN_LENGTH &&
    value.trim().length > 0
  );
}

export function isEmployeeRole(value: unknown): value is UserRole {
  return (
    typeof value === "string" &&
    (EMPLOYEE_ROLES as readonly string[]).includes(value)
  );
}
