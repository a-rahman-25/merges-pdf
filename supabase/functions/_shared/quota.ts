// Daily AI request quota, enforced server-side for every AI function.
// Identity = hashed client IP + hashed device id (x-device-id header). The
// request is refused when EITHER has reached the plan's daily limit, so
// clearing browser storage or switching networks alone doesn't reset it.
// Raw IPs / device ids are never stored — only salted SHA-256 hashes.
import { createClient } from "npm:@supabase/supabase-js@2";

export type Plan = "free" | "pro";

/** Requests per UTC day for each plan. A future Pro plan only needs resolvePlan() to return "pro". */
export const PLAN_DAILY_LIMITS: Record<Plan, number> = { free: 5, pro: 500 };

/** Hook for a future paid plan (e.g. verify a signed pro token). Today everyone is free. */
export function resolvePlan(_req: Request): Plan {
  return "free";
}

async function sha256(input: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] || req.headers.get("cf-connecting-ip") || req.headers.get("x-real-ip") || "unknown").trim();
}

/**
 * Consumes one AI request. Returns a 429 Response when the daily limit is
 * reached, otherwise null. Fails closed to prevent unmetered provider costs.
 */
export async function enforceAiQuota(req: Request, corsHeaders: Record<string, string>): Promise<Response | null> {
  const plan = resolvePlan(req);
  const limit = PLAN_DAILY_LIMITS[plan];
  try {
    const url = Deno.env.get("SUPABASE_URL");
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !key) throw new Error("Quota configuration unavailable");
    const salt = key;
    const keys = [`ip:${await sha256(salt + clientIp(req))}`];
    const device = (req.headers.get("x-device-id") || "").slice(0, 64);
    if (/^[a-zA-Z0-9-]{16,64}$/.test(device)) keys.push(`dev:${await sha256(salt + device)}`);

    const admin = createClient(url, key, { auth: { persistSession: false } });
    const { data, error } = await admin.rpc("consume_ai_quota", { _keys: keys, _limit: limit });
    if (error) {
      console.error("quota rpc error:", error.message);
      throw new Error("Quota service unavailable");
    }
    if (typeof data !== "number") throw new Error("Invalid quota result");
    if (data < 0) {
      return new Response(
        JSON.stringify({ error: "daily_limit_reached", code: "daily_limit_reached", limit, plan }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json", "Retry-After": String(Math.ceil((Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), new Date().getUTCDate() + 1) - Date.now()) / 1000)) } },
      );
    }
    return null;
  } catch (e) {
    console.error("quota unavailable");
    return new Response(JSON.stringify({ error: "AI is temporarily unavailable. Please try again later.", code: "quota_unavailable" }), {
      status: 503, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
}
