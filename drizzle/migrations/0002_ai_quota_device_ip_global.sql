CREATE OR REPLACE FUNCTION public.consume_ai_quota_v2(_dev text, _ip text, _dev_limit integer, _ip_limit integer, _global_limit integer)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  _day date := (now() AT TIME ZONE 'utc')::date;
  _g text := 'global:all';
  _n integer;
BEGIN
  IF _ip IS NULL OR _ip !~ '^ip:[a-f0-9]{64}$' OR (_dev IS NOT NULL AND _dev !~ '^dev:[a-f0-9]{64}$')
     OR _dev_limit NOT BETWEEN 1 AND 1000 OR _ip_limit NOT BETWEEN 1 AND 10000 OR _global_limit NOT BETWEEN 1 AND 1000000 THEN
    RAISE EXCEPTION 'Invalid quota parameters';
  END IF;
  DELETE FROM public.ai_usage_counters WHERE usage_day < _day - 1;
  IF _dev IS NOT NULL THEN PERFORM pg_advisory_xact_lock(hashtextextended(_day::text || _dev, 0)); END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(_day::text || _ip, 0));
  PERFORM pg_advisory_xact_lock(hashtextextended(_day::text || _g, 0));
  IF _dev IS NOT NULL THEN
    SELECT request_count INTO _n FROM public.ai_usage_counters WHERE key_hash = _dev AND usage_day = _day;
    IF COALESCE(_n, 0) >= _dev_limit THEN RETURN 'daily_limit'; END IF;
  END IF;
  SELECT request_count INTO _n FROM public.ai_usage_counters WHERE key_hash = _ip AND usage_day = _day;
  IF COALESCE(_n, 0) >= _ip_limit THEN RETURN 'daily_limit'; END IF;
  SELECT request_count INTO _n FROM public.ai_usage_counters WHERE key_hash = _g AND usage_day = _day;
  IF COALESCE(_n, 0) >= _global_limit THEN RETURN 'ai_system_busy'; END IF;
  INSERT INTO public.ai_usage_counters (key_hash, usage_day, request_count)
    SELECT k, _day, 1 FROM unnest(ARRAY[_dev, _ip, _g]) k WHERE k IS NOT NULL
    ON CONFLICT (key_hash, usage_day) DO UPDATE SET request_count = public.ai_usage_counters.request_count + 1;
  RETURN 'ok';
END;
$$;
REVOKE ALL ON FUNCTION public.consume_ai_quota_v2(text, text, integer, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_ai_quota_v2(text, text, integer, integer, integer) TO service_role;
COMMENT ON FUNCTION public.consume_ai_quota(text[], integer) IS 'DEPRECATED: replaced by consume_ai_quota_v2';