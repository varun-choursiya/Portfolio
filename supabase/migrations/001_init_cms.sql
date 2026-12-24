-- ============================================================================
-- 001_init_cms.sql
-- Private Portfolio Admin CMS schema with strict Row Level Security (RLS).
-- Safe, idempotent DDL following Supabase security best practices:
--   - `private.is_admin()` lives in an unexposed schema (`private`)
--   - Uses explicit `TO anon` / `TO authenticated` clauses (never `auth.role()`)
--   - Every UPDATE policy includes both USING and WITH CHECK
--   - Explicit GRANT statements for `anon` and `authenticated`
--   - Storage bucket `portfolio-media` allows public read + admin-only writes
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Unexposed schema for privileged helper functions
CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM PUBLIC;
GRANT USAGE ON SCHEMA private TO authenticated;

-- ----------------------------------------------------------------------------
-- 1. ADMIN ALLOWLIST
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Only allow a signed-in user to read their own allowlist row (no public read, no client write)
DROP POLICY IF EXISTS "admin_users_read_own" ON public.admin_users;
CREATE POLICY "admin_users_read_own"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = user_id);

-- Helper function inside unexposed `private` schema
CREATE OR REPLACE FUNCTION private.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = (SELECT auth.uid())
  );
$$;

REVOKE ALL ON FUNCTION private.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION private.is_admin() TO authenticated;

-- Generic updated_at trigger
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- ----------------------------------------------------------------------------
-- 2. PROFILE SETTINGS (singleton row id = 1)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profile_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  brand TEXT NOT NULL DEFAULT 'Varun Choursiya',
  brand_short TEXT NOT NULL DEFAULT 'VC',
  role_title TEXT NOT NULL,
  positioning TEXT NOT NULL,
  headline TEXT NOT NULL,
  supporting_text TEXT NOT NULL,
  portrait_url TEXT NOT NULL DEFAULT '/portrait.jpg',
  portrait_alt TEXT NOT NULL DEFAULT 'Portrait of Varun Choursiya',
  resume_url TEXT NOT NULL DEFAULT '/Varun_Choursiya_Resume.pdf',
  github_username TEXT NOT NULL DEFAULT 'varun-choursiya',
  github_url TEXT NOT NULL,
  linkedin_url TEXT NOT NULL,
  hashnode_url TEXT,
  email TEXT NOT NULL,
  location TEXT NOT NULL,
  about_eyebrow TEXT NOT NULL DEFAULT 'About',
  about_title TEXT NOT NULL,
  about_paragraphs JSONB NOT NULL DEFAULT '[]'::jsonb,
  about_facts JSONB NOT NULL DEFAULT '[]'::jsonb,
  contact_subtitle TEXT NOT NULL DEFAULT '',
  footer_tagline TEXT NOT NULL DEFAULT '',
  seo_title TEXT NOT NULL DEFAULT '',
  seo_description TEXT NOT NULL DEFAULT '',
  is_published BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS profile_settings_updated_at ON public.profile_settings;
CREATE TRIGGER profile_settings_updated_at
  BEFORE UPDATE ON public.profile_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 3. PROJECTS (Engineering Case Studies)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  index_label TEXT NOT NULL DEFAULT '01',
  title TEXT NOT NULL,
  tagline TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Software Engineering',
  kind TEXT NOT NULL DEFAULT 'Prototype',
  status TEXT NOT NULL DEFAULT 'In Development',
  date_label TEXT,
  featured BOOLEAN NOT NULL DEFAULT true,
  is_archived BOOLEAN NOT NULL DEFAULT false,
  cover_variant TEXT NOT NULL DEFAULT 'ml-pipeline',
  cover_label TEXT NOT NULL DEFAULT 'PROJECT',
  cover_image_url TEXT,
  stack TEXT[] NOT NULL DEFAULT '{}'::text[],
  repo_url TEXT,
  live_url TEXT,
  overview TEXT NOT NULL DEFAULT '',
  problem_statement TEXT,
  why_it_matters TEXT,
  implementation TEXT,
  contribution TEXT,
  architecture JSONB NOT NULL DEFAULT '{"summary": null, "layers": []}'::jsonb,
  metrics JSONB,
  technical_decisions JSONB NOT NULL DEFAULT '[]'::jsonb,
  challenges JSONB NOT NULL DEFAULT '[]'::jsonb,
  limitations JSONB NOT NULL DEFAULT '[]'::jsonb,
  learnings JSONB NOT NULL DEFAULT '[]'::jsonb,
  future_improvements JSONB NOT NULL DEFAULT '[]'::jsonb,
  screenshots JSONB NOT NULL DEFAULT '[]'::jsonb,
  notes TEXT,
  is_published BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS projects_published_sort_idx
  ON public.projects (is_published, is_archived, sort_order);

DROP TRIGGER IF EXISTS projects_updated_at ON public.projects;
CREATE TRIGGER projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 4. PUBLICATION SERIES & PUBLICATIONS (Hashnode + Future Self-Hosted)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.publication_series (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  publication TEXT NOT NULL DEFAULT 'Beyond The Model',
  platform TEXT NOT NULL DEFAULT 'Hashnode',
  url TEXT,
  description TEXT NOT NULL DEFAULT '',
  is_published BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS publication_series_updated_at ON public.publication_series;
CREATE TRIGGER publication_series_updated_at
  BEFORE UPDATE ON public.publication_series
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.publications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  summary TEXT NOT NULL DEFAULT '',
  publication TEXT NOT NULL DEFAULT 'Beyond The Model',
  publication_url TEXT,
  platform TEXT NOT NULL DEFAULT 'Hashnode',
  author TEXT NOT NULL DEFAULT 'Varun Choursiya',
  series_id UUID REFERENCES public.publication_series(id) ON DELETE SET NULL,
  part INTEGER,
  total_parts INTEGER,
  categories TEXT[] NOT NULL DEFAULT '{}'::text[],
  tags TEXT[] NOT NULL DEFAULT '{}'::text[],
  date_label TEXT,
  iso_date DATE,
  reading_time TEXT,
  external_url TEXT,
  cover_image_url TEXT,
  related_project_slugs TEXT[] NOT NULL DEFAULT '{}'::text[],
  content_blocks JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_published BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS publications_published_idx
  ON public.publications (is_published, iso_date DESC, sort_order);

DROP TRIGGER IF EXISTS publications_updated_at ON public.publications;
CREATE TRIGGER publications_updated_at
  BEFORE UPDATE ON public.publications
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 5. OPEN SOURCE ITEMS
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.open_source_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  item_type TEXT NOT NULL CHECK (
    item_type IN ('own_repo', 'package', 'accepted_pr', 'docs', 'community')
  ),
  title TEXT NOT NULL,
  repo_name TEXT,
  url TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  topics TEXT[] NOT NULL DEFAULT '{}'::text[],
  status_label TEXT,
  date_label TEXT,
  is_published BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (item_type, url)
);

CREATE INDEX IF NOT EXISTS open_source_items_idx
  ON public.open_source_items (is_published, item_type, sort_order);

DROP TRIGGER IF EXISTS open_source_items_updated_at ON public.open_source_items;
CREATE TRIGGER open_source_items_updated_at
  BEFORE UPDATE ON public.open_source_items
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 6. SKILL GROUPS & SKILLS (Honest Proficiency Tiers)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.skill_groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  icon TEXT NOT NULL DEFAULT 'code',
  description TEXT NOT NULL DEFAULT '',
  is_published BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS skill_groups_updated_at ON public.skill_groups;
CREATE TRIGGER skill_groups_updated_at
  BEFORE UPDATE ON public.skill_groups
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID NOT NULL REFERENCES public.skill_groups(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  level TEXT NOT NULL CHECK (level IN ('Core', 'Working Knowledge', 'Foundational')),
  is_published BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (group_id, name)
);

CREATE INDEX IF NOT EXISTS skills_group_idx
  ON public.skills (group_id, is_published, sort_order);

DROP TRIGGER IF EXISTS skills_updated_at ON public.skills;
CREATE TRIGGER skills_updated_at
  BEFORE UPDATE ON public.skills
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 7. TIMELINE ENTRIES (Experience, Education, Achievements, Certifications)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.timeline_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entry_type TEXT NOT NULL CHECK (
    entry_type IN ('experience', 'education', 'achievement', 'certification', 'community')
  ),
  title TEXT NOT NULL,
  organization TEXT NOT NULL,
  period TEXT,
  location TEXT,
  category_label TEXT,
  summary TEXT NOT NULL DEFAULT '',
  highlights TEXT[] NOT NULL DEFAULT '{}'::text[],
  verify_url TEXT,
  meta JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_published BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (entry_type, title, organization)
);

CREATE INDEX IF NOT EXISTS timeline_entries_idx
  ON public.timeline_entries (is_published, entry_type, sort_order);

DROP TRIGGER IF EXISTS timeline_entries_updated_at ON public.timeline_entries;
CREATE TRIGGER timeline_entries_updated_at
  BEFORE UPDATE ON public.timeline_entries
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 8. MEDIA ASSETS (Metadata index for Supabase Storage bucket)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.media_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  file_name TEXT NOT NULL,
  bucket_path TEXT NOT NULL UNIQUE,
  public_url TEXT NOT NULL,
  alt_text TEXT NOT NULL DEFAULT '',
  mime_type TEXT NOT NULL,
  size_bytes BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ----------------------------------------------------------------------------
-- 9. EXPLICIT GRANTS + STRICT ROW LEVEL SECURITY ON ALL PUBLIC TABLES
-- ----------------------------------------------------------------------------
GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT SELECT ON
  public.profile_settings,
  public.projects,
  public.publication_series,
  public.publications,
  public.open_source_items,
  public.skill_groups,
  public.skills,
  public.timeline_entries
TO anon, authenticated;

GRANT SELECT ON public.admin_users, public.media_assets TO authenticated;
GRANT INSERT, UPDATE, DELETE ON
  public.profile_settings,
  public.projects,
  public.publication_series,
  public.publications,
  public.open_source_items,
  public.skill_groups,
  public.skills,
  public.timeline_entries,
  public.media_assets
TO authenticated;

DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'profile_settings',
    'projects',
    'publication_series',
    'publications',
    'open_source_items',
    'skill_groups',
    'skills',
    'timeline_entries'
  ] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', tbl);

    EXECUTE format('DROP POLICY IF EXISTS "public_read_published" ON public.%I;', tbl);
    EXECUTE format(
      'CREATE POLICY "public_read_published" ON public.%I FOR SELECT TO anon, authenticated USING (is_published = true);',
      tbl
    );

    EXECUTE format('DROP POLICY IF EXISTS "admin_read_all" ON public.%I;', tbl);
    EXECUTE format(
      'CREATE POLICY "admin_read_all" ON public.%I FOR SELECT TO authenticated USING ((SELECT private.is_admin()));',
      tbl
    );

    EXECUTE format('DROP POLICY IF EXISTS "admin_insert" ON public.%I;', tbl);
    EXECUTE format(
      'CREATE POLICY "admin_insert" ON public.%I FOR INSERT TO authenticated WITH CHECK ((SELECT private.is_admin()));',
      tbl
    );

    EXECUTE format('DROP POLICY IF EXISTS "admin_update" ON public.%I;', tbl);
    EXECUTE format(
      'CREATE POLICY "admin_update" ON public.%I FOR UPDATE TO authenticated USING ((SELECT private.is_admin())) WITH CHECK ((SELECT private.is_admin()));',
      tbl
    );

    EXECUTE format('DROP POLICY IF EXISTS "admin_delete" ON public.%I;', tbl);
    EXECUTE format(
      'CREATE POLICY "admin_delete" ON public.%I FOR DELETE TO authenticated USING ((SELECT private.is_admin()));',
      tbl
    );
  END LOOP;
END;
$$;

-- Media assets: admin-only catalog management (public files served via Storage bucket)
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "media_admin_select" ON public.media_assets;
CREATE POLICY "media_admin_select"
  ON public.media_assets FOR SELECT TO authenticated
  USING ((SELECT private.is_admin()));

DROP POLICY IF EXISTS "media_admin_insert" ON public.media_assets;
CREATE POLICY "media_admin_insert"
  ON public.media_assets FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.is_admin()));

DROP POLICY IF EXISTS "media_admin_update" ON public.media_assets;
CREATE POLICY "media_admin_update"
  ON public.media_assets FOR UPDATE TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));

DROP POLICY IF EXISTS "media_admin_delete" ON public.media_assets;
CREATE POLICY "media_admin_delete"
  ON public.media_assets FOR DELETE TO authenticated
  USING ((SELECT private.is_admin()));

-- ----------------------------------------------------------------------------
-- 10. STORAGE BUCKET (`portfolio-media`) + RLS POLICIES
-- Note: Storage upsert requires INSERT + SELECT + UPDATE for admin.
-- ----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portfolio-media',
  'portfolio-media',
  true,
  10485760,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'application/pdf']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "portfolio_media_public_read" ON storage.objects;
CREATE POLICY "portfolio_media_public_read"
  ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id = 'portfolio-media');

DROP POLICY IF EXISTS "portfolio_media_admin_insert" ON storage.objects;
CREATE POLICY "portfolio_media_admin_insert"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'portfolio-media' AND (SELECT private.is_admin()));

DROP POLICY IF EXISTS "portfolio_media_admin_update" ON storage.objects;
CREATE POLICY "portfolio_media_admin_update"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'portfolio-media' AND (SELECT private.is_admin()))
  WITH CHECK (bucket_id = 'portfolio-media' AND (SELECT private.is_admin()));

DROP POLICY IF EXISTS "portfolio_media_admin_delete" ON storage.objects;
CREATE POLICY "portfolio_media_admin_delete"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'portfolio-media' AND (SELECT private.is_admin()));
