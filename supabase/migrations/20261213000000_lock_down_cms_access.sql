/*
  Secure the single-tenant editorial CMS.

  Admin access is granted only to authenticated users whose trusted JWT
  app_metadata contains { "role": "admin" }. Never grant this role through
  user-editable user_metadata or client-side code.
*/
ALTER TABLE public.entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.featured_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Remove the original intentionally-open policies from the initial schema.
DROP POLICY IF EXISTS "entries_public_read" ON public.entries;
DROP POLICY IF EXISTS "entries_public_insert" ON public.entries;
DROP POLICY IF EXISTS "entries_public_update" ON public.entries;
DROP POLICY IF EXISTS "entries_public_delete" ON public.entries;
DROP POLICY IF EXISTS "featured_public_read" ON public.featured_items;
DROP POLICY IF EXISTS "featured_public_insert" ON public.featured_items;
DROP POLICY IF EXISTS "featured_public_delete" ON public.featured_items;
DROP POLICY IF EXISTS "settings_public_read" ON public.site_settings;
DROP POLICY IF EXISTS "settings_public_write" ON public.site_settings;
DROP POLICY IF EXISTS "settings_public_update" ON public.site_settings;
DROP POLICY IF EXISTS "settings_public_delete" ON public.site_settings;

-- Public visitors can only read published editorial content.
CREATE POLICY "entries_published_read"
  ON public.entries FOR SELECT TO anon, authenticated
  USING (status = 'published');

-- Public read-only access to featured configuration and site settings.
CREATE POLICY "featured_public_read"
  ON public.featured_items FOR SELECT TO anon, authenticated
  USING (true);
CREATE POLICY "settings_public_read"
  ON public.site_settings FOR SELECT TO anon, authenticated
  USING (true);

-- Authenticated administrators can manage editorial content and settings.
CREATE POLICY "entries_admin_all"
  ON public.entries FOR ALL TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "featured_admin_all"
  ON public.featured_items FOR ALL TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "settings_admin_all"
  ON public.site_settings FOR ALL TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Remove anonymous write privileges. RLS remains the authorization boundary.
REVOKE INSERT, UPDATE, DELETE ON public.entries FROM anon;
REVOKE INSERT, UPDATE, DELETE ON public.featured_items FROM anon;
REVOKE INSERT, UPDATE, DELETE ON public.site_settings FROM anon;

GRANT SELECT ON public.entries, public.featured_items, public.site_settings TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.entries, public.featured_items, public.site_settings TO authenticated;
