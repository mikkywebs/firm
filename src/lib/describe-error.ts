/**
 * Supabase query errors (PostgrestError) are plain objects
 * (message/details/hint/code), not Error instances, so a bare
 * String(err) prints "[object Object]". Pull out whatever's useful
 * instead so admin-only error states are actually diagnosable.
 */
export function describeError(err: unknown): string {
  if (err instanceof Error) return err.message;
  if (err && typeof err === "object") {
    const e = err as Record<string, unknown>;
    const parts = [e.message, e.details, e.hint, e.code].filter(
      (v): v is string => typeof v === "string" && v.length > 0,
    );
    if (parts.length > 0) return parts.join(" — ");
    try {
      return JSON.stringify(err);
    } catch {
      return "Unknown error (not serializable)";
    }
  }
  return String(err);
}
