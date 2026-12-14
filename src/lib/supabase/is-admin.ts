import { createClient } from "@/lib/supabase/server";

/**
 * True when the current request carries a signed-in admin session.
 * Used to gate draft/scheduled-post previews — never to show anything
 * extra to a logged-out visitor.
 */
export async function isAdminAuthenticated(): Promise<boolean> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return Boolean(user);
  } catch {
    return false;
  }
}
