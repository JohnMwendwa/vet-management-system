export const DEFAULT_AUTH_REDIRECT = "/dashboard";

/**
 * Accept only same-origin destinations from the `callbackUrl` query parameter.
 * Returning a relative path also prevents protocol-relative (`//host`) and
 * non-HTTP schemes from being handed to the Next.js router.
 */
export function getSafeRedirectPath(
  value: string | null | undefined,
  origin: string
): string {
  if (!value) return DEFAULT_AUTH_REDIRECT;

  try {
    const safeOrigin = new URL(origin).origin;
    const destination = new URL(value, safeOrigin);

    if (destination.origin !== safeOrigin) return DEFAULT_AUTH_REDIRECT;

    const path = `${destination.pathname}${destination.search}${destination.hash}`;

    // A same-origin absolute URL can contain a path beginning with "//".
    // Returning that path to the router would turn it into an external URL.
    if (!path.startsWith("/") || path.startsWith("//")) {
      return DEFAULT_AUTH_REDIRECT;
    }

    return path;
  } catch {
    return DEFAULT_AUTH_REDIRECT;
  }
}
