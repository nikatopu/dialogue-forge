-- ─────────────────────────────────────────────────────────────────────────────
-- Dialogue Forge — Supabase schema
-- Run this in the Supabase SQL editor after creating your project.
-- ─────────────────────────────────────────────────────────────────────────────

-- ── Projects ─────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.projects (
  id            UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name          TEXT        NOT NULL DEFAULT 'Untitled Project',
  graph         JSONB       NOT NULL DEFAULT '{"nodes":[],"edges":[]}'
                              CONSTRAINT projects_graph_size_check
                              CHECK (octet_length(graph::text) <= 5 * 1024 * 1024),
  -- Kept in sync automatically so the dashboard can list projects (and show
  -- a node count) without ever pulling the full `graph` payload over the wire.
  node_count    INTEGER     GENERATED ALWAYS AS
                              (jsonb_array_length(COALESCE(graph->'nodes', '[]'::jsonb))) STORED,
  preview_image TEXT,
  mode          TEXT        NOT NULL DEFAULT 'cloud'
                              CHECK (mode IN ('local', 'cloud')),
  is_template   BOOLEAN     NOT NULL DEFAULT false,
  theme         TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── v1.3.1 migration (run on existing databases) ──────────────────────────────
-- ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS theme TEXT;

-- ── v1.4.4 migration (run on existing databases) ──────────────────────────────
-- ALTER TABLE public.projects
--   ADD CONSTRAINT projects_graph_size_check
--   CHECK (octet_length(graph::text) <= 5 * 1024 * 1024);
-- ALTER TABLE public.projects
--   ADD COLUMN IF NOT EXISTS node_count INTEGER GENERATED ALWAYS AS
--     (jsonb_array_length(COALESCE(graph->'nodes', '[]'::jsonb))) STORED;

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Users can only read their own projects
CREATE POLICY "select_own_projects"
  ON public.projects FOR SELECT
  USING (auth.uid() = user_id);

-- Users can insert projects for themselves
CREATE POLICY "insert_own_projects"
  ON public.projects FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own projects
CREATE POLICY "update_own_projects"
  ON public.projects FOR UPDATE
  USING (auth.uid() = user_id);

-- Users can delete their own projects
CREATE POLICY "delete_own_projects"
  ON public.projects FOR DELETE
  USING (auth.uid() = user_id);

-- ── Analytics ────────────────────────────────────────────────────────────────
-- Usage analytics moved to Google Analytics 4 + Microsoft Clarity; the app no
-- longer writes to a Supabase table. The old `analytics_events` table is left
-- in place for existing deployments. To retire it once the historical rows are
-- no longer wanted:
--
--   DROP TABLE IF EXISTS public.analytics_events;

-- ── updated_at trigger ────────────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ── Free-plan cloud project limit (server-side backstop) ─────────────────────
-- The app only lets a signed-in free-plan user keep 5 'cloud' projects, but
-- that check previously lived only in the client. RLS enforces ownership, not
-- row count, so nothing stopped a direct API call (or a client bug/loop) from
-- writing unlimited rows. This trigger is the real enforcement; the client
-- check just avoids a round-trip in the common case.
--
-- It only does work when a row is *entering* cloud mode — a new cloud
-- project, or a local draft being promoted to cloud — so a project that is
-- already 'cloud' and stays 'cloud' (every normal autosave update) never
-- pays for the count query.

CREATE OR REPLACE FUNCTION public.enforce_cloud_project_limit()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE
  project_count INTEGER;
  plan_limit CONSTANT INTEGER := 5;
BEGIN
  IF NEW.mode = 'cloud' AND (TG_OP = 'INSERT' OR OLD.mode IS DISTINCT FROM 'cloud') THEN
    SELECT count(*) INTO project_count
      FROM public.projects
      WHERE user_id = NEW.user_id AND mode = 'cloud';

    IF project_count >= plan_limit THEN
      RAISE EXCEPTION
        'Cloud project limit reached (%/%). Upgrade your plan to create more.',
        project_count, plan_limit;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER projects_enforce_cloud_limit
  BEFORE INSERT OR UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.enforce_cloud_project_limit();

-- ── v1.4.4 migration (run on existing databases) ──────────────────────────────
-- CREATE OR REPLACE FUNCTION public.enforce_cloud_project_limit()
-- RETURNS TRIGGER LANGUAGE plpgsql AS $$
-- DECLARE
--   project_count INTEGER;
--   plan_limit CONSTANT INTEGER := 5;
-- BEGIN
--   IF NEW.mode = 'cloud' AND (TG_OP = 'INSERT' OR OLD.mode IS DISTINCT FROM 'cloud') THEN
--     SELECT count(*) INTO project_count FROM public.projects
--       WHERE user_id = NEW.user_id AND mode = 'cloud';
--     IF project_count >= plan_limit THEN
--       RAISE EXCEPTION 'Cloud project limit reached (%/%). Upgrade your plan to create more.',
--         project_count, plan_limit;
--     END IF;
--   END IF;
--   RETURN NEW;
-- END;
-- $$;
-- DROP TRIGGER IF EXISTS projects_enforce_cloud_limit ON public.projects;
-- CREATE TRIGGER projects_enforce_cloud_limit
--   BEFORE INSERT OR UPDATE ON public.projects
--   FOR EACH ROW EXECUTE FUNCTION public.enforce_cloud_project_limit();

-- ── Email preferences (v1.4.5) ───────────────────────────────────────────────
-- Product email (release news, occasional feedback requests) goes only to users
-- who opted in from the app. A row exists once a user has answered; no row
-- means they haven't been asked yet and get no product email. Service messages
-- about a user's own account don't depend on this table.
--
-- opted_in_at / opted_out_at are stamped by the trigger below from the server
-- clock, so a client can't backdate or forge the consent record.
--
-- ── v1.4.5 migration: run this whole section on existing databases. ─────────
--
-- To list the addresses that may receive product email (service role, e.g. the
-- Supabase SQL editor):
--   SELECT u.email, p.opted_in_at
--     FROM public.email_preferences p JOIN auth.users u ON u.id = p.user_id
--    WHERE p.opted_in;

CREATE TABLE IF NOT EXISTS public.email_preferences (
  user_id       UUID        PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  opted_in      BOOLEAN     NOT NULL DEFAULT false,
  opted_in_at   TIMESTAMPTZ,
  opted_out_at  TIMESTAMPTZ,
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.email_preferences ENABLE ROW LEVEL SECURITY;

CREATE POLICY "select_own_email_preferences"
  ON public.email_preferences FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "insert_own_email_preferences"
  ON public.email_preferences FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "update_own_email_preferences"
  ON public.email_preferences FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.stamp_email_consent()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    NEW.opted_in_at  := CASE WHEN NEW.opted_in THEN now() END;
    NEW.opted_out_at := CASE WHEN NEW.opted_in THEN NULL ELSE now() END;
  ELSIF NEW.opted_in IS DISTINCT FROM OLD.opted_in THEN
    NEW.opted_in_at  := CASE WHEN NEW.opted_in THEN now() ELSE OLD.opted_in_at END;
    NEW.opted_out_at := CASE WHEN NEW.opted_in THEN OLD.opted_out_at ELSE now() END;
  ELSE
    NEW.opted_in_at  := OLD.opted_in_at;
    NEW.opted_out_at := OLD.opted_out_at;
  END IF;
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER email_preferences_stamp_consent
  BEFORE INSERT OR UPDATE ON public.email_preferences
  FOR EACH ROW EXECUTE FUNCTION public.stamp_email_consent();

-- ── Indexes ───────────────────────────────────────────────────────────────────

CREATE INDEX IF NOT EXISTS projects_user_id_idx
  ON public.projects (user_id, updated_at DESC);

-- ── Character portraits (v1.5.0) ─────────────────────────────────────────────
-- Portraits uploaded to cloud projects live in the Storage bucket `portraits`,
-- at <user id>/<project id>/<uuid>.<ext>. The bucket is public for reading, so
-- a portrait URL works in exports and game engines (the file names are random
-- UUIDs, so they can't be guessed). Only the owner can upload, list or delete
-- files in their own folder. Local projects keep their portraits in the
-- browser (IndexedDB) and never touch this bucket.
--
-- Limits: 1 MB per file (the app resizes to 512 px WebP first, usually
-- 20–80 KB) and 100 MB per user on the Free plan. Keep the 100 MB in sync
-- with FREE_PORTRAIT_STORAGE_BYTES in lib/services/portraitService.ts and the
-- Pricing sheet ("Cloud storage for portraits and other assets").
--
-- ── v1.5.0 migration: run this whole section on existing databases. ─────────
-- It is safe to run more than once.

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('portraits', 'portraits', true, 1048576, ARRAY['image/webp', 'image/png', 'image/jpeg'])
ON CONFLICT (id) DO UPDATE
  SET public             = EXCLUDED.public,
      file_size_limit    = EXCLUDED.file_size_limit,
      allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Bytes of portraits stored by the calling user. SECURITY DEFINER so the
-- upload policy below can sum storage.objects without recursing into its own
-- row-level security; it only ever reports on auth.uid()'s own folder.
CREATE OR REPLACE FUNCTION public.portrait_storage_used()
RETURNS BIGINT
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT COALESCE(SUM((o.metadata->>'size')::BIGINT), 0)
    FROM storage.objects o
   WHERE o.bucket_id = 'portraits'
     AND (storage.foldername(o.name))[1] = auth.uid()::TEXT;
$$;

REVOKE ALL ON FUNCTION public.portrait_storage_used() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.portrait_storage_used() TO authenticated;

DROP POLICY IF EXISTS "portraits_insert_own" ON storage.objects;
CREATE POLICY "portraits_insert_own"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'portraits'
    AND (storage.foldername(name))[1] = auth.uid()::TEXT
    AND public.portrait_storage_used() < 100 * 1024 * 1024
  );

DROP POLICY IF EXISTS "portraits_select_own" ON storage.objects;
CREATE POLICY "portraits_select_own"
  ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'portraits' AND (storage.foldername(name))[1] = auth.uid()::TEXT);

DROP POLICY IF EXISTS "portraits_delete_own" ON storage.objects;
CREATE POLICY "portraits_delete_own"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'portraits' AND (storage.foldername(name))[1] = auth.uid()::TEXT);

-- ── Plans & billing (feature/payments branch) ────────────────────────────────
-- Paid plans are sold through Paddle (merchant of record). Paddle tells us
-- about subscriptions through a signed webhook (app/api/billing/webhook), which
-- writes `subscriptions` with the service-role key. Manual grants (Founding
-- Forgers' lifetime Pro) go in `plan_grants`. Users can read their own rows but
-- never write them, so a plan can't be self-assigned.
--
-- A user's plan is the best of their active subscriptions and unexpired grants.
-- The limits below are the database's enforcement; lib/billing/plans.ts holds
-- the same numbers for display and must be kept in sync.
--
-- Downgrades never delete anything: existing cloud projects stay, and a project
-- over the new size limit can still be saved as long as it doesn't grow.
--
-- ── Billing migration: run this whole section on existing databases, after
-- the v1.5.0 section. It is safe to run more than once.

CREATE TABLE IF NOT EXISTS public.subscriptions (
  paddle_subscription_id TEXT        PRIMARY KEY,
  user_id                UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  paddle_customer_id     TEXT,
  plan                   TEXT        NOT NULL CHECK (plan IN ('pro', 'premium')),
  billing_interval       TEXT        CHECK (billing_interval IN ('month', 'year')),
  -- Paddle's status: active, trialing, past_due, paused or canceled.
  status                 TEXT        NOT NULL,
  current_period_end     TIMESTAMPTZ,
  cancel_at_period_end   BOOLEAN     NOT NULL DEFAULT false,
  -- occurred_at of the newest webhook applied; older, late deliveries are ignored.
  last_event_at          TIMESTAMPTZ NOT NULL,
  updated_at             TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS subscriptions_user_id_idx ON public.subscriptions (user_id);

ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_subscriptions" ON public.subscriptions;
CREATE POLICY "select_own_subscriptions"
  ON public.subscriptions FOR SELECT
  USING (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.plan_grants (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  plan        TEXT        NOT NULL CHECK (plan IN ('pro', 'premium')),
  -- Why it was granted, e.g. 'founding_forger'.
  reason      TEXT        NOT NULL,
  -- NULL means it never expires.
  expires_at  TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS plan_grants_user_id_idx ON public.plan_grants (user_id);

ALTER TABLE public.plan_grants ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_plan_grants" ON public.plan_grants;
CREATE POLICY "select_own_plan_grants"
  ON public.plan_grants FOR SELECT
  USING (auth.uid() = user_id);

-- To grant a Founding Forger lifetime Pro (Supabase SQL editor):
--   INSERT INTO public.plan_grants (user_id, plan, reason)
--   SELECT id, 'pro', 'founding_forger' FROM auth.users WHERE email = '<their email>';

-- Limits per plan. NULL cloud_projects means unlimited.
CREATE OR REPLACE FUNCTION public.plan_limits(p_plan TEXT)
RETURNS TABLE (cloud_projects INTEGER, project_bytes BIGINT, portrait_bytes BIGINT)
LANGUAGE sql IMMUTABLE SET search_path = ''
AS $$
  SELECT * FROM (VALUES
    ('free',    5,    5::BIGINT * 1024 * 1024,  100::BIGINT * 1024 * 1024),
    ('pro',     NULL, 20::BIGINT * 1024 * 1024, 5::BIGINT * 1024 * 1024 * 1024),
    ('premium', NULL, 20::BIGINT * 1024 * 1024, 25::BIGINT * 1024 * 1024 * 1024)
  ) AS l(plan, cloud_projects, project_bytes, portrait_bytes)
  WHERE l.plan = COALESCE(p_plan, 'free');
$$;

-- The plan a user is on. Not callable by clients (it takes any user id);
-- clients use current_plan() below.
CREATE OR REPLACE FUNCTION public.plan_for(p_user UUID)
RETURNS TEXT
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT COALESCE(
    (SELECT plan FROM (
        SELECT s.plan FROM public.subscriptions s
         WHERE s.user_id = p_user
           AND s.status IN ('active', 'trialing', 'past_due')
        UNION ALL
        SELECT g.plan FROM public.plan_grants g
         WHERE g.user_id = p_user
           AND (g.expires_at IS NULL OR g.expires_at > now())
      ) AS p
      ORDER BY CASE plan WHEN 'premium' THEN 2 WHEN 'pro' THEN 1 ELSE 0 END DESC
      LIMIT 1),
    'free');
$$;

REVOKE ALL ON FUNCTION public.plan_for(UUID) FROM PUBLIC, anon, authenticated;

-- The signed-in user's plan, for the app to show.
CREATE OR REPLACE FUNCTION public.current_plan()
RETURNS TEXT
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT public.plan_for(auth.uid());
$$;

REVOKE ALL ON FUNCTION public.current_plan() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.current_plan() TO authenticated;

-- The signed-in user's portrait allowance, for the upload policy.
CREATE OR REPLACE FUNCTION public.portrait_storage_limit()
RETURNS BIGINT
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT portrait_bytes FROM public.plan_limits(public.plan_for(auth.uid()));
$$;

REVOKE ALL ON FUNCTION public.portrait_storage_limit() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.portrait_storage_limit() TO authenticated;

-- Webhook writes. One atomic upsert that ignores deliveries older than the
-- event already stored (Paddle doesn't guarantee order). Service role only.
CREATE OR REPLACE FUNCTION public.upsert_paddle_subscription(
  p_subscription_id TEXT,
  p_user_id UUID,
  p_customer_id TEXT,
  p_plan TEXT,
  p_interval TEXT,
  p_status TEXT,
  p_current_period_end TIMESTAMPTZ,
  p_cancel_at_period_end BOOLEAN,
  p_occurred_at TIMESTAMPTZ
)
RETURNS BOOLEAN
LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  applied BOOLEAN;
BEGIN
  INSERT INTO public.subscriptions AS s (
    paddle_subscription_id, user_id, paddle_customer_id, plan, billing_interval,
    status, current_period_end, cancel_at_period_end, last_event_at, updated_at
  ) VALUES (
    p_subscription_id, p_user_id, p_customer_id, p_plan, p_interval,
    p_status, p_current_period_end, p_cancel_at_period_end, p_occurred_at, now()
  )
  ON CONFLICT (paddle_subscription_id) DO UPDATE SET
    paddle_customer_id   = EXCLUDED.paddle_customer_id,
    plan                 = EXCLUDED.plan,
    billing_interval     = EXCLUDED.billing_interval,
    status               = EXCLUDED.status,
    current_period_end   = EXCLUDED.current_period_end,
    cancel_at_period_end = EXCLUDED.cancel_at_period_end,
    last_event_at        = EXCLUDED.last_event_at,
    updated_at           = now()
  WHERE s.last_event_at < EXCLUDED.last_event_at
  RETURNING true INTO applied;
  RETURN COALESCE(applied, false);
END;
$$;

REVOKE ALL ON FUNCTION public.upsert_paddle_subscription(TEXT, UUID, TEXT, TEXT, TEXT, TEXT, TIMESTAMPTZ, BOOLEAN, TIMESTAMPTZ)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.upsert_paddle_subscription(TEXT, UUID, TEXT, TEXT, TEXT, TEXT, TIMESTAMPTZ, BOOLEAN, TIMESTAMPTZ)
  TO service_role;

-- Cloud project count, by plan (replaces the fixed 5 above). SECURITY DEFINER
-- so it can look up the plan; it only ever counts NEW.user_id's own rows.
CREATE OR REPLACE FUNCTION public.enforce_cloud_project_limit()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  project_count INTEGER;
  plan_limit INTEGER;
BEGIN
  IF NEW.mode = 'cloud' AND (TG_OP = 'INSERT' OR OLD.mode IS DISTINCT FROM 'cloud') THEN
    SELECT cloud_projects INTO plan_limit FROM public.plan_limits(public.plan_for(NEW.user_id));
    IF plan_limit IS NOT NULL THEN
      SELECT count(*) INTO project_count
        FROM public.projects
        WHERE user_id = NEW.user_id AND mode = 'cloud';
      IF project_count >= plan_limit THEN
        RAISE EXCEPTION
          'Cloud project limit reached (%/%). Upgrade your plan to create more.',
          project_count, plan_limit;
      END IF;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

-- Project size, by plan. The CHECK constraint becomes the absolute ceiling
-- (the largest plan's size); this trigger applies the user's own limit.
ALTER TABLE public.projects DROP CONSTRAINT IF EXISTS projects_graph_size_check;
ALTER TABLE public.projects
  ADD CONSTRAINT projects_graph_size_check
  CHECK (octet_length(graph::text) <= 20 * 1024 * 1024);

CREATE OR REPLACE FUNCTION public.enforce_project_size()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  new_size BIGINT := octet_length(NEW.graph::text);
  size_limit BIGINT;
BEGIN
  SELECT project_bytes INTO size_limit FROM public.plan_limits(public.plan_for(NEW.user_id));
  -- After a downgrade, a project over the limit can still be saved if it doesn't grow.
  IF new_size > size_limit
     AND (TG_OP = 'INSERT' OR new_size > octet_length(OLD.graph::text)) THEN
    RAISE EXCEPTION
      'Project is too large to save (% MB; your plan allows % MB).',
      round(new_size / 1048576.0, 1), size_limit / 1048576;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS projects_enforce_size ON public.projects;
CREATE TRIGGER projects_enforce_size
  BEFORE INSERT OR UPDATE OF graph ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.enforce_project_size();

-- Portrait uploads, by plan (replaces the fixed 100 MB in the v1.5.0 section).
DROP POLICY IF EXISTS "portraits_insert_own" ON storage.objects;
CREATE POLICY "portraits_insert_own"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'portraits'
    AND (storage.foldername(name))[1] = auth.uid()::TEXT
    AND public.portrait_storage_used() < public.portrait_storage_limit()
  );
