DROP POLICY IF EXISTS "anyone can record events" ON public.page_events;
REVOKE INSERT ON TABLE public.page_events FROM anon, authenticated;
REVOKE USAGE ON SEQUENCE public.page_events_id_seq FROM anon, authenticated;