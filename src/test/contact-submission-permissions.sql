-- Run against the live database after contact-access migrations.
-- Each assertion returns 1 on success and raises division by zero on failure.
SELECT 1 / CASE WHEN NOT has_table_privilege('anon', 'public.contact_submissions', 'INSERT') THEN 1 ELSE 0 END AS anonymous_direct_writes_denied;
SELECT 1 / CASE WHEN NOT has_table_privilege('authenticated', 'public.contact_submissions', 'INSERT') THEN 1 ELSE 0 END AS signed_in_direct_writes_denied;
SELECT 1 / CASE WHEN has_table_privilege('service_role', 'public.contact_submissions', 'INSERT') THEN 1 ELSE 0 END AS contact_service_writes_allowed;
SELECT 1 / CASE WHEN NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'contact_submissions' AND cmd = 'INSERT') THEN 1 ELSE 0 END AS public_insert_policy_removed;