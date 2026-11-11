CREATE TABLE IF NOT EXISTS public.ai_usage_counters (
  key_hash text NOT NULL,
  usage_day date NOT NULL,
  request_count integer NOT NULL DEFAULT 0,
  PRIMARY KEY (key_hash, usage_day)
);
GRANT ALL ON public.ai_usage_counters TO service_role;
ALTER TABLE public.ai_usage_counters ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.consume_ai_quota(_keys text[], _limit integer)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _day date := (now() AT TIME ZONE 'utc')::date;
  _max integer;
BEGIN
  SELECT COALESCE(MAX(request_count), 0) INTO _max
  FROM public.ai_usage_counters WHERE usage_day = _day AND key_hash = ANY(_keys);
  IF _max >= _limit THEN
    RETURN -1;
  END IF;
  INSERT INTO public.ai_usage_counters (key_hash, usage_day, request_count)
  SELECT k, _day, 1 FROM unnest(_keys) AS k
  ON CONFLICT (key_hash, usage_day) DO UPDATE SET request_count = public.ai_usage_counters.request_count + 1;
  DELETE FROM public.ai_usage_counters WHERE usage_day < _day - 2;
  RETURN _limit - (_max + 1);
END;
$$;
REVOKE ALL ON FUNCTION public.consume_ai_quota(text[], integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_ai_quota(text[], integer) TO service_role;