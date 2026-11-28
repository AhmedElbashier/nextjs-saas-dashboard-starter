/**
 * Auth integration point.
 *
 * The layout and middleware are "auth-ready": they only depend on `getSession()`.
 * This starter ships with a demo session so it runs with zero config. To add real auth,
 * implement `getSession()` with Auth.js (NextAuth), Clerk, Supabase Auth, Cognito, etc.,
 * and set AUTH_REQUIRED=true so middleware.ts redirects anonymous users to /login.
 */
export interface Session {
  user: { name: string; email: string; role: "owner" | "admin" | "member" };
}

export const SESSION_COOKIE = "session";

export const DEFAULT_AFTER_LOGIN = "/dashboard";

/**
 * Sanitizes the `?next=` value that middleware.ts adds when it redirects to /login.
 * Only same-origin absolute paths are allowed, so the login flow can't be used as an
 * open redirect (e.g. `?next=//evil.example` or `?next=https://evil.example`).
 */
export function safeNextPath(next: string | string[] | null | undefined): string {
  const value = Array.isArray(next) ? next[0] : next;
  if (!value || !value.startsWith("/")) return DEFAULT_AFTER_LOGIN;
  // "//host" and "/\\host" are protocol-relative URLs in browsers; control chars can smuggle them too.
  if (value.startsWith("//") || value.startsWith("/\\") || /[\u0000-\u001f\u007f]/.test(value)) {
    return DEFAULT_AFTER_LOGIN;
  }
  try {
    const url = new URL(value, "http://localhost");
    if (url.origin !== "http://localhost") return DEFAULT_AFTER_LOGIN;
    return url.pathname + url.search + url.hash;
  } catch {
    return DEFAULT_AFTER_LOGIN;
  }
}

export async function getSession(): Promise<Session | null> {
  return { user: { name: "Demo User", email: "demo@example.com", role: "owner" } };
}
