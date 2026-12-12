"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import { createClient } from "@/lib/supabase/client";
import { org } from "@/lib/content";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
    setLoading(false);
    if (error) {
      setError("Incorrect email or password.");
      return;
    }
    router.replace("/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-ivory-deep px-4">
      <div className="w-full max-w-sm rounded-sm border border-gold/30 bg-white p-8 shadow-sm">
        <div className="flex flex-col items-center">
          <Logo markOnly className="h-14 w-14" dark={false} />
          <h1 className="font-display mt-4 text-lg text-ink">{org.shortName} Admin</h1>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label className="text-sm text-ink/70" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="username"
              className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
            />
          </div>
          <div>
            <label className="text-sm text-ink/70" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
            />
          </div>
          {error && <p className="text-sm text-red-700">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-sm bg-plum-deep px-4 py-2.5 text-sm font-medium text-gold-light transition hover:bg-plum disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>
        <p className="mt-6 text-center text-xs text-ink/40">
          Administrator access only — there is no public registration.
        </p>
      </div>
    </div>
  );
}
