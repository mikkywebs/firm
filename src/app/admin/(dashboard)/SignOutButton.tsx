"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function SignOutButton() {
  const router = useRouter();

  return (
    <button
      onClick={async () => {
        const supabase = createClient();
        await supabase.auth.signOut();
        router.replace("/admin/login");
        router.refresh();
      }}
      className="w-full rounded px-3 py-2 text-left text-sm text-gold-light/80 hover:bg-plum hover:text-gold-light"
    >
      Sign out
    </button>
  );
}
