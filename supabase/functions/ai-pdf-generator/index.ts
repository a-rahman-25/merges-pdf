import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { AIInputError, readAiBody } from "../_shared/request.ts";
import { enforceAiQuota } from "../_shared/quota.ts";
import { cap, MAX_PROMPT_CHARS } from "../_shared/limits.ts";

import { corsHeaders as sdkCorsHeaders } from "npm:@supabase/supabase-js@2/cors";
const corsHeaders = { ...sdkCorsHeaders, "Access-Control-Allow-Headers": `${sdkCorsHeaders["Access-Control-Allow-Headers"]}, x-device-id` };

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const body = await readAiBody(req);
    const quotaBlocked = await enforceAiQuota(req, corsHeaders);
    if (quotaBlocked) return quotaBlocked;
    const prompt = cap(body.prompt, MAX_PROMPT_CHARS);
    const documentType = cap(body.documentType, 100);
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    if (!prompt || prompt.trim().length < 10) {
      return new Response(JSON.stringify({ error: "Please provide a more detailed description (at least 10 characters)." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const typeHint = documentType ? `\nDocument type requested: ${documentType}` : '';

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
            content: `You are a professional document generator. Given a natural language description, generate well-structured, professional document content.

Format the output as clean, structured text with proper headings, paragraphs, and formatting. Use markdown-style formatting:
- # for main title
- ## for section headings
- ### for subsections
- **bold** for emphasis
- - for bullet points
- 1. for numbered lists

Create realistic, professional content appropriate for the document type. Include placeholder values where specific data is needed (e.g., [Company Name], [Date], [Amount]).

Make the document comprehensive and ready to use.`,
          },
          {
            role: "user",
            content: `Generate a professional document based on this description:\n\n${prompt}${typeHint}`,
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
    console.error("pdf-generator error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: e instanceof AIInputError ? e.status : 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
