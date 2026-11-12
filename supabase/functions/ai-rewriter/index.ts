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
    const tone = cap(body.tone, 50);
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const toneMap: Record<string, string> = {
      professional: "Rewrite in a professional, formal business tone. Use precise language and clear structure.",
      casual: "Rewrite in a casual, friendly, conversational tone. Keep it easy to read and approachable.",
      academic: "Rewrite in an academic, scholarly tone. Use formal language, proper citations style, and structured arguments.",
      simplified: "Rewrite in simple, easy-to-understand language. Use short sentences, common words, and clear explanations. Suitable for a general audience.",
      creative: "Rewrite in a creative, engaging tone. Use vivid language, metaphors, and storytelling elements.",
      concise: "Rewrite to be as concise as possible. Remove redundancy, simplify sentences, and keep only essential information.",
    };

    const toneInstruction = toneMap[tone] || toneMap.professional;

    const systemContent = `You are an expert document rewriter. The user uploaded a PDF called "${filename}" (${pageCount} pages). Here is the extracted text:\n\n${textContent}\n\n${toneInstruction}\n\nPreserve the meaning and key information. Output the rewritten text in markdown format with proper headings and structure.`;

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
          { role: "system", content: systemContent },
          { role: "user", content: `Please rewrite this document in a ${tone} tone.` },
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) return new Response(JSON.stringify({ error: "Rate limited" }), { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      if (response.status === 402) return new Response(JSON.stringify({ error: "Payment required" }), { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      throw new Error("AI gateway error");
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("rewriter error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: e instanceof AIInputError ? e.status : 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
