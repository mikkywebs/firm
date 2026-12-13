-- Table-level privilege grants.
--
-- RLS policies only take effect once the underlying Postgres role
-- also has the base grant to touch the table — row-level security
-- restricts rows, it doesn't substitute for a GRANT. These tables were
-- created without that grant ever being applied, so every query from
-- the site (as "anon") or the admin dashboard (as "authenticated")
-- failed with "permission denied for table ...", regardless of the
-- RLS policies already in place.

grant usage on schema public to anon, authenticated;

grant select on
  public.leadership,
  public.articles,
  public.publications,
  public.events,
  public.gallery_albums,
  public.gallery_images,
  public.site_content
to anon;

grant insert on public.contact_messages to anon;

grant select, insert, update, delete on
  public.leadership,
  public.articles,
  public.publications,
  public.events,
  public.gallery_albums,
  public.gallery_images,
  public.contact_messages,
  public.site_content
to authenticated;
