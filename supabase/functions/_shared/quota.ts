// Daily AI request quota, enforced server-side before any AI provider call.
// Order: per-device and per-IP checks first; the global counter is only
// incremented when a request passes every check. Blocked requests consume nothing.
// Raw IPs / device ids are never stored — only salted SHA-256 hashes (rows kept <= 48h).
import { createClient } from "npm:@supabase/supabase-js@2";
import { AI_LIMITS } from "./ai-limits.ts";

export type Plan = "free" | "pro";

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

const json = (body: unknown, status: number, headers: Record<string, string>) =>
  new Response(JSON.stringify(body), { status, headers: { ...headers, "Content-Type": "application/json" } });

function secondsUntilUtcMidnight() {
  const n = new Date();
  return Math.ceil((Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate() + 1) - n.getTime()) / 1000);
}

/** Returns an error Response when the request must not reach the AI provider, otherwise null. */
export async function enforceAiQuota(req: Request, corsHeaders: Record<string, string>): Promise<Response | null> {
  const plan = resolvePlan(req);
  const devLimit = AI_LIMITS.perDevice[plan];
  try {
    const url = Deno.env.get("SUPABASE_URL");
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !key) throw new Error("Quota configuration unavailable");
    const salt = Deno.env.get("AI_QUOTA_SALT") || key;
    const ipKey = `ip:${await sha256(salt + clientIp(req))}`;
    const device = (req.headers.get("x-device-id") || "").slice(0, 64);
    const devKey = /^[a-zA-Z0-9-]{16,64}$/.test(device) ? `dev:${await sha256(salt + device)}` : null;

    const admin = createClient(url, key, { auth: { persistSession: false } });
    const { data, error } = await admin.rpc("consume_ai_quota_v2", {
      _dev: devKey, _ip: ipKey, _dev_limit: devLimit, _ip_limit: AI_LIMITS.perIp, _global_limit: AI_LIMITS.globalDailyCap,
    });
    if (error) throw new Error(error.message);
    const retry = { ...corsHeaders, "Retry-After": String(secondsUntilUtcMidnight()) };
    if (data === "daily_limit") return json({ error: "daily_limit", code: "daily_limit", limit: devLimit, plan }, 429, retry);
    if (data === "ai_system_busy") return json({ error: "AI tools are busy, try again tomorrow.", code: "ai_system_busy" }, 503, retry);
    if (data !== "ok") throw new Error("Invalid quota result");
    return null;
  } catch (e) {
    console.error("quota unavailable:", (e as Error).message);
    return json({ error: "AI is temporarily unavailable. Please try again later.", code: "quota_unavailable" }, 503, corsHeaders);
  }
}
