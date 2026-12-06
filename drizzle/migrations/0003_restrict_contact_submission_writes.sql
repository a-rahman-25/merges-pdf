DROP POLICY IF EXISTS "Anyone can submit contact form" ON public.contact_submissions;
REVOKE INSERT ON public.contact_submissions FROM PUBLIC, anon, authenticated;
GRANT INSERT ON public.contact_submissions TO service_role;