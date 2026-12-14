-- ---------- FAQ ----------
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  link_label text,
  link_url text,
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.faqs enable row level security;

create policy "public read published faqs" on public.faqs
  for select to anon using (published = true);
create policy "admin full access faqs" on public.faqs
  for all to authenticated using (true) with check (true);

-- Table-level grants (RLS alone isn't enough — see 0003_grants.sql).
grant select on public.faqs to anon;
grant select, insert, update, delete on public.faqs to authenticated;

-- Starter set of questions, each pointing back to an existing page or
-- category. Add, edit or remove these any time from /admin/faq — this
-- is a one-time seed, safe to run even if you've already added your own.
insert into public.faqs (question, answer, link_label, link_url, sort_order) values
('What is FIRM?',
 'FIRM, the Fair Indigenous Reparations Mandate, researches, documents and advocates for reparative justice on behalf of Indigenous peoples harmed by war, slavery, colonialism, neocolonialism and internal colonialism. Our work begins with an honest historical record and builds the case for reparative action and genuine accountability.',
 'Read more about FIRM', '/about', 1),
('What do you mean by "reparations"?',
 'Reparations cover compensation, restitution, historical accountability and redress for communities affected by colonialism, slavery, war and other historical injustices. It is one of FIRM''s two signature research areas.',
 'Explore our Reparations coverage', '/category/reparations', 2),
('Why does FIRM focus on the Nigeria-Biafra War?',
 'The 1967–1970 Nigeria-Biafra War and its humanitarian toll are central to FIRM''s mandate. Our research examines its causes, cost and lasting impact on Igbo and other affected communities, and builds the case for national atonement.',
 'Read our Nigeria-Biafra War research', '/category/nigeria-biafra-war', 3),
('Where can I read FIRM''s research and publications?',
 'FIRM publishes books, papers and reports on reparations, historical justice and Indigenous rights, alongside shorter articles and analysis on the Blog.',
 'Browse Research & Publications', '/research', 4),
('How can I keep up with FIRM''s latest articles and analysis?',
 'The Blog is where FIRM publishes ongoing research, explainers and policy advocacy, organized by subject so you can follow the topics you care about most.',
 'Visit the Blog', '/blog', 5),
('Does FIRM host events or public programs?',
 'Yes — FIRM holds events as part of its research, education and advocacy work. Upcoming and past events are listed on the Events page.',
 'See upcoming Events', '/events', 6),
('Who leads FIRM?',
 'FIRM is led by a President and a board of advisers, scholars and professionals drawn from law, criminal justice, sociology and related fields.',
 'Meet our Leadership', '/leadership', 7),
('How can I get in touch with FIRM?',
 'You can reach FIRM directly through the Contact page, and we''ll respond as soon as we can.',
 'Contact FIRM', '/contact', 8)
on conflict do nothing;
