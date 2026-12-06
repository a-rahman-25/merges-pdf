import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { AIInputError, readAiBody } from "../_shared/request.ts";
import { enforceAiQuota } from "../_shared/quota.ts";
import { cap, MAX_DOCUMENT_CHARS, MAX_FILENAME_CHARS } from "../_shared/limits.ts";

import { corsHeaders as sdkCorsHeaders } from "npm:@supabase/supabase-js@2/cors";
const corsHeaders = { ...sdkCorsHeaders, "Access-Control-Allow-Headers": `${sdkCorsHeaders["Access-Control-Allow-Headers"]}, x-device-id` };

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const body = await readAiBody(req);
    const quotaBlocked = await enforceAiQuota(req, corsHeaders);
    if (quotaBlocked) return quotaBlocked;
    const textContent = cap(body.textContent, MAX_DOCUMENT_CHARS);
    const filename = cap(body.filename, MAX_FILENAME_CHARS) || "document.pdf";
    const pageCount = Number(body.pageCount) || 1;
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-6-astra",
        reasoning_effort: "low",
        messages: [
          {
            role: "system",
            content: `You are a table extraction specialist. Given text extracted from a PDF, identify ALL tables and tabular data. For each table found, output it as a clean CSV format with headers. Separate multiple tables with a blank line and a header like "## Table N: [description]". Be thorough — look for data that is structured in rows/columns even if not explicitly formatted as a table. Use commas as delimiters and quote fields containing commas.`,
          },
          {
            role: "user",
            content: `Extract all tables from this PDF document:\n\nFilename: ${filename}\nPages: ${pageCount}\n\nExtracted text:\n${textContent}`,
          },
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limited" }), { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Payment required" }), { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      throw new Error("AI gateway error");
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("table-extract error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: e instanceof AIInputError ? e.status : 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
