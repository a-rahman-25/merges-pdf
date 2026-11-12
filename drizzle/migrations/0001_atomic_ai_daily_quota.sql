CREATE OR REPLACE FUNCTION public.consume_ai_quota(_keys text[], _limit integer)
RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  _day date := (now() AT TIME ZONE 'utc')::date;
  _max integer;
  _key text;
BEGIN
  IF _limit < 1 OR _limit > 500 OR cardinality(_keys) NOT BETWEEN 1 AND 2
     OR EXISTS (SELECT 1 FROM unnest(_keys) k WHERE k IS NULL OR k !~ '^(ip|dev):[a-f0-9]{64}$') THEN
    RAISE EXCEPTION 'Invalid quota parameters';
  END IF;
  FOR _key IN SELECT DISTINCT k FROM unnest(_keys) k ORDER BY k LOOP
    PERFORM pg_advisory_xact_lock(hashtextextended(_day::text || _key, 0));
  END LOOP;
  SELECT COALESCE(MAX(request_count), 0) INTO _max
    FROM public.ai_usage_counters WHERE usage_day = _day AND key_hash = ANY(_keys);
  IF _max >= _limit THEN RETURN -1; END IF;
  INSERT INTO public.ai_usage_counters (key_hash, usage_day, request_count)
    SELECT DISTINCT k, _day, 1 FROM unnest(_keys) k
    ON CONFLICT (key_hash, usage_day) DO UPDATE
    SET request_count = public.ai_usage_counters.request_count + 1;
  DELETE FROM public.ai_usage_counters WHERE usage_day < _day - 2;
  RETURN _limit - (_max + 1);
END;
$$;
REVOKE ALL ON FUNCTION public.consume_ai_quota(text[], integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_ai_quota(text[], integer) TO service_role;
GRANT ALL ON public.ai_usage_counters TO service_role;
REVOKE ALL ON public.ai_usage_counters FROM anon, authenticated;