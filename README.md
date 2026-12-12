# FIRM — Fair Indigenous Reparations Mandate

Institutional website and admin-managed content platform for FIRM, built with
Next.js (App Router), Tailwind CSS v4, and Supabase (database, auth, storage).

## Status (phase 1)

**Public site** — fully built and themed: Home, About, Leadership directory +
individual profiles, Research & Publications, News & Blog, Events, Gallery,
Contact. Pages read from Supabase when it's connected, and fall back to the
supplied content otherwise, so the site is never empty.

**Admin dashboard** (`/admin`) — Supabase-auth login, protected layout, and a
fully working example (Leadership: add/edit/delete, photo upload, publish
toggle). News, Publications, Events, Gallery and the About/Homepage text
editor are stubbed in the nav and will be built next, following the same
pattern as Leadership.

**Database** — full schema with Row Level Security in
`supabase/migrations/0001_init.sql`, plus a seed of the supplied leadership
bios and the featured book in `0002_seed_leadership.sql`.

## Connecting Supabase

1. Create a Supabase project (see the chat for the account/organization
   decision).
2. Run the two files in `supabase/migrations/` against it, in order (via the
   SQL Editor in the Supabase dashboard, or the Supabase CLI).
3. Create your own admin login: Supabase dashboard → Authentication → Users
   → Add user (email + password). There is no public sign-up by design.
4. Copy `.env.example` to `.env.local` and fill in the two values from
   Supabase → Project Settings → API.
5. Add the same two values as Environment Variables in the Vercel project
   settings before deploying.

## Local development

```bash
npm install
npm run dev
```

## Deploying

Import this repository into Vercel, add the two Supabase environment
variables, and deploy. The existing domain can be connected afterwards in
Vercel's Domains settings.

## Content & facts policy

Leadership biographies, corporate/registration details and other
organizational facts in this codebase and its seed data are exactly what was
supplied for the build. Nothing has been invented. Members without a
supplied biography show name and position only, with "coming soon," until
added through `/admin/leadership`.
