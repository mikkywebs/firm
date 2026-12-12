-- FIRM website schema: public content tables + admin auth via Supabase Auth.
-- Admins are rows in auth.users; there is no public registration, so admin
-- accounts are created by hand in the Supabase dashboard (Authentication →
-- Users → Add user). Any signed-in auth.users row counts as an admin.

create extension if not exists "pgcrypto";

-- ---------- Leadership ----------
create table if not exists public.leadership (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  position text not null,
  bio text,
  photo_url text,
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------- News & blog articles ----------
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text,
  content text not null,
  author text,
  category text, -- e.g. Announcement, News, Research Commentary, Press Release
  featured_image_url text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------- Research & publications ----------
create table if not exists public.publications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  author text,
  year text,
  url text,
  summary text,
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ---------- Events ----------
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  location text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------- Gallery ----------
create table if not exists public.gallery_albums (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  album_id uuid not null references public.gallery_albums(id) on delete cascade,
  url text not null,
  caption text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ---------- Contact form submissions ----------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  created_at timestamptz not null default now()
);

-- ---------- Site content (About mission/vision/objectives, etc.) ----------
create table if not exists public.site_content (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

-- ============ Row Level Security ============
-- Public (anon) can read published rows only. Any authenticated user
-- (= an admin, since there is no public sign-up) has full read/write.

alter table public.leadership enable row level security;
alter table public.articles enable row level security;
alter table public.publications enable row level security;
alter table public.events enable row level security;
alter table public.gallery_albums enable row level security;
alter table public.gallery_images enable row level security;
alter table public.contact_messages enable row level security;
alter table public.site_content enable row level security;

-- Leadership
create policy "public read published leadership" on public.leadership
  for select to anon using (published = true);
create policy "admin full access leadership" on public.leadership
  for all to authenticated using (true) with check (true);

-- Articles
create policy "public read published articles" on public.articles
  for select to anon using (published = true);
create policy "admin full access articles" on public.articles
  for all to authenticated using (true) with check (true);

-- Publications
create policy "public read published publications" on public.publications
  for select to anon using (published = true);
create policy "admin full access publications" on public.publications
  for all to authenticated using (true) with check (true);

-- Events
create policy "public read published events" on public.events
  for select to anon using (published = true);
create policy "admin full access events" on public.events
  for all to authenticated using (true) with check (true);

-- Gallery
create policy "public read published albums" on public.gallery_albums
  for select to anon using (published = true);
create policy "admin full access albums" on public.gallery_albums
  for all to authenticated using (true) with check (true);

create policy "public read images in published albums" on public.gallery_images
  for select to anon using (
    exists (
      select 1 from public.gallery_albums a
      where a.id = gallery_images.album_id and a.published = true
    )
  );
create policy "admin full access images" on public.gallery_images
  for all to authenticated using (true) with check (true);

-- Contact messages: anyone can submit (insert), only admins can read
create policy "anyone can submit a contact message" on public.contact_messages
  for insert to anon with check (true);
create policy "admin read contact messages" on public.contact_messages
  for select to authenticated using (true);
create policy "admin manage contact messages" on public.contact_messages
  for update to authenticated using (true) with check (true);
create policy "admin delete contact messages" on public.contact_messages
  for delete to authenticated using (true);

-- Site content
create policy "public read site content" on public.site_content
  for select to anon using (true);
create policy "admin full access site content" on public.site_content
  for all to authenticated using (true) with check (true);

-- ============ Storage ============
-- Buckets for photographs/files. Created here so they exist once this
-- migration runs; public read, admin-only write.
insert into storage.buckets (id, name, public)
values
  ('leadership-photos', 'leadership-photos', true),
  ('gallery-photos', 'gallery-photos', true),
  ('article-images', 'article-images', true)
on conflict (id) do nothing;

create policy "public read leadership photos" on storage.objects
  for select to anon using (bucket_id = 'leadership-photos');
create policy "admin write leadership photos" on storage.objects
  for all to authenticated using (bucket_id = 'leadership-photos')
  with check (bucket_id = 'leadership-photos');

create policy "public read gallery photos" on storage.objects
  for select to anon using (bucket_id = 'gallery-photos');
create policy "admin write gallery photos" on storage.objects
  for all to authenticated using (bucket_id = 'gallery-photos')
  with check (bucket_id = 'gallery-photos');

create policy "public read article images" on storage.objects
  for select to anon using (bucket_id = 'article-images');
create policy "admin write article images" on storage.objects
  for all to authenticated using (bucket_id = 'article-images')
  with check (bucket_id = 'article-images');
