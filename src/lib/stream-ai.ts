import { aiRequestHeaders, AIDailyLimitError, AISystemBusyError, isDailyLimitBody, isSystemBusyBody, notifyDailyLimit, notifySystemBusy } from "@/lib/ai-quota";

const FUNCTIONS_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1`;

type StreamOptions = {
  functionName: string;
  body: Record<string, unknown>;
  onDelta: (text: string) => void;
  onDone: () => void;
  onError?: (error: Error) => void;
};

export async function streamAI({ functionName, body, onDelta, onDone, onError }: StreamOptions) {
  const resp = await fetch(`${FUNCTIONS_URL}/${functionName}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
      ...aiRequestHeaders(),
    },
    body: JSON.stringify(body),
  });

  if (!resp.ok) {
    const errorText = await resp.text();
    if (resp.status === 429 && isDailyLimitBody(errorText)) {
      notifyDailyLimit();
      throw new AIDailyLimitError();
    }
    if (resp.status === 503 && isSystemBusyBody(errorText)) {
      notifySystemBusy();
      throw new AISystemBusyError();
    }
    let errorMsg = "AI request failed";
    if (resp.status === 429) errorMsg = "Rate limited — please try again in a moment.";
    else if (resp.status === 402) errorMsg = "AI credits depleted.";
    else {
      try {
        const parsed = JSON.parse(errorText);
        errorMsg = parsed.error || errorMsg;
      } catch { /* use default */ }
    }
    const err = new Error(errorMsg);
    (err as any).status = resp.status;
    throw err;
  }

  if (!resp.body) throw new Error("No response body");

  const reader = resp.body.getReader();
  const decoder = new TextDecoder();
  let textBuffer = "";
  let streamDone = false;

  while (!streamDone) {
    const { done, value } = await reader.read();
    if (done) break;
    textBuffer += decoder.decode(value, { stream: true });

    let newlineIndex: number;
    while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
      let line = textBuffer.slice(0, newlineIndex);
      textBuffer = textBuffer.slice(newlineIndex + 1);

      if (line.endsWith("\r")) line = line.slice(0, -1);
      if (line.startsWith(":") || line.trim() === "") continue;
      if (!line.startsWith("data: ")) continue;

      const jsonStr = line.slice(6).trim();
      if (jsonStr === "[DONE]") {
        streamDone = true;
        break;
      }

      try {
        const parsed = JSON.parse(jsonStr);
        const content = parsed.choices?.[0]?.delta?.content as string | undefined;
        if (content) onDelta(content);
      } catch {
        textBuffer = line + "\n" + textBuffer;
        break;
      }
    }
  }

  // Final flush
  if (textBuffer.trim()) {
    for (let raw of textBuffer.split("\n")) {
      if (!raw) continue;
      if (raw.endsWith("\r")) raw = raw.slice(0, -1);
      if (raw.startsWith(":") || raw.trim() === "") continue;
      if (!raw.startsWith("data: ")) continue;
      const jsonStr = raw.slice(6).trim();
      if (jsonStr === "[DONE]") continue;
      try {
        const parsed = JSON.parse(jsonStr);
        const content = parsed.choices?.[0]?.delta?.content as string | undefined;
        if (content) onDelta(content);
      } catch { /* ignore */ }
    }
  }

  onDone();
}
