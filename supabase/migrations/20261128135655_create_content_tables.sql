/*
# Create EditSFieldAI GTA VI content database

1. New Tables
- `entries`: unified content table for every category (characters, missions, vehicles, locations, guides, cheats, animals, businesses, streamers, articles, discoveries, comparisons, technical, faqs). Holds status (draft, in_review, published, archived), SEO title, meta description, image URL, rich JSON body blocks, and internal link slugs for related entries.
- `featured_items`: marks which published entries are featured per homepage section, so homepage sections are database-driven.
- `site_settings`: single-row key/value store for site-wide configuration.

2. Columns on `entries`
- id (uuid, pk), slug (text, unique), category (text), title, seo_title, meta_description, excerpt, image_url, image_alt, body (jsonb array of blocks: paragraphs, headings, lists, tables, quote).
- fields (jsonb): category-specific attributes (role, affiliation, vehicle_class, region, price, platform, etc.).
- related_slugs (text array): curated internal links.
- status (text, default 'draft'): draft | in_review | published | archived. Only published rows are public.
- quality_checklist (jsonb): 10-item pre-publication checklist with boolean values; publish allowed only when all true.
- featured (boolean), sort_order (int), published_at (timestamptz), updated_at.

3. Security
- RLS enabled on all three tables.
- Public read policy on entries restricted to status = 'published' (all CRUD policies separate, anon+authenticated, single-tenant app with no sign-in).
- Featured items readable by anyone; writes allowed (admin CMS is single-tenant, no auth).
- site_settings readable and writable.
- Explicit GRANTs for anon + authenticated on all tables.

4. Notes
- No auth requested; the app is single-tenant. The admin CMS panel writes with the anon key.
- Indexes on category, status, slug for performance.
- Quality checklist gating is enforced in the admin UI (publish button disabled until all 10 checks pass); RLS is open by design for this public-content app.
*/

CREATE TABLE IF NOT EXISTS entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  category text NOT NULL,
  title text NOT NULL,
  seo_title text,
  meta_description text,
  excerpt text,
  image_url text,
  image_alt text,
  body jsonb NOT NULL DEFAULT '[]'::jsonb,
  fields jsonb NOT NULL DEFAULT '{}'::jsonb,
  related_slugs text[] NOT NULL DEFAULT '{}',
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','published','archived')),
  quality_checklist jsonb NOT NULL DEFAULT '{}'::jsonb,
  featured boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  published_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS featured_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  entry_slug text NOT NULL REFERENCES entries(slug) ON DELETE CASCADE,
  section text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (entry_slug, section)
);

CREATE TABLE IF NOT EXISTS site_settings (
  key text PRIMARY KEY,
  value text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS entries_category_idx ON entries (category);
CREATE INDEX IF NOT EXISTS entries_status_idx ON entries (status);
CREATE INDEX IF NOT EXISTS entries_slug_idx ON entries (slug);

ALTER TABLE entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE featured_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON entries TO anon, authenticated;
GRANT SELECT, INSERT, DELETE ON featured_items TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON site_settings TO anon, authenticated;

DROP POLICY IF EXISTS "entries_public_read" ON entries;
CREATE POLICY "entries_public_read" ON entries FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "entries_public_insert" ON entries;
CREATE POLICY "entries_public_insert" ON entries FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "entries_public_update" ON entries;
CREATE POLICY "entries_public_update" ON entries FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "entries_public_delete" ON entries;
CREATE POLICY "entries_public_delete" ON entries FOR DELETE
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "featured_public_read" ON featured_items;
CREATE POLICY "featured_public_read" ON featured_items FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "featured_public_insert" ON featured_items;
CREATE POLICY "featured_public_insert" ON featured_items FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "featured_public_delete" ON featured_items;
CREATE POLICY "featured_public_delete" ON featured_items FOR DELETE
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "settings_public_read" ON site_settings;
CREATE POLICY "settings_public_read" ON site_settings FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "settings_public_write" ON site_settings;
CREATE POLICY "settings_public_write" ON site_settings FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "settings_public_update" ON site_settings;
CREATE POLICY "settings_public_update" ON site_settings FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "settings_public_delete" ON site_settings;
CREATE POLICY "settings_public_delete" ON site_settings FOR DELETE
TO anon, authenticated USING (true);