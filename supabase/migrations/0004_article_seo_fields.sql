-- Adds SEO/publishing fields to articles: an optional search-engine title
-- and description (distinct from the on-page excerpt), tags, and keywords
-- for the admin to target when writing a post.

alter table public.articles
  add column if not exists seo_title text,
  add column if not exists seo_description text,
  add column if not exists tags text,
  add column if not exists focus_keyword text,
  add column if not exists secondary_keywords text;
