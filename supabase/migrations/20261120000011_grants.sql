-- Required grants — RLS policies alone do not grant table access.
-- Without these, anon/authenticated get "permission denied for table".
-- Discovered during KURA-005 local testing (2026-12-09).
-- Applied manually to kura-dev and kura-prod — this file makes it permanent
-- for any future environment (new dev DB, staging, etc.)

GRANT SELECT ON public.portfolios TO anon, authenticated;
GRANT SELECT ON public.sections TO anon, authenticated;
GRANT SELECT ON public.projects TO anon, authenticated;
GRANT SELECT ON public.experience TO anon, authenticated;
GRANT SELECT ON public.design_tokens TO anon, authenticated;
GRANT SELECT ON public.media TO anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.portfolios TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.sections TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.projects TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.experience TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.design_tokens TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.media TO authenticated;
GRANT SELECT, UPDATE ON public.users TO authenticated;
