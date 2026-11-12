export const MAX_REQUEST_BYTES = 256_000;
export const MAX_AI_FILE_BYTES = 20 * 1024 * 1024;

export class AIInputError extends Error {
  constructor(message: string, public status = 400) { super(message); }
}

/** Reject oversize/type-invalid input before quota consumption or provider work. */
export function validateAiBody(body: unknown): asserts body is Record<string, unknown> {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new AIInputError('Expected a JSON object.');
  const stringLimits: Record<string, number> = {
    text: 20000, text2: 20000, textContent: 20000, documentText: 20000, contextText: 20000,
    question: 2000, prompt: 4000, description: 4000, filename: 300, filename2: 300,
    targetLanguage: 100, toolSlug: 100, formType: 100, documentType: 100, tone: 50,
    name: 300, type: 100, role: 20, content: 2000,
  };
  let totalChars = 0;
  const visit = (value: unknown, depth: number) => {
    if (depth > 5) throw new AIInputError('Input is too deeply nested.');
    if (Array.isArray(value)) {
      value.forEach(v => visit(v, depth + 1));
    } else if (value && typeof value === 'object') {
      for (const [key, v] of Object.entries(value)) {
        if (key in stringLimits && (typeof v !== 'string' || v.length > stringLimits[key])) {
          throw new AIInputError(`${key} must be text of at most ${stringLimits[key]} characters.`);
        }
        const arrayLimits: Record<string, number> = { documents: 10, history: 20, formFields: 100 };
        if (key in arrayLimits && (!Array.isArray(v) || v.length > arrayLimits[key])) {
          throw new AIInputError(`${key} exceeds its allowed item count.`);
        }
        if (key === 'pageCount' && (typeof v !== 'number' || !Number.isInteger(v) || v < 1 || v > 100000)) throw new AIInputError('Invalid page count.');
        if (key === 'fileSize' && (typeof v !== 'number' || v < 0 || v > MAX_AI_FILE_BYTES)) throw new AIInputError('AI files must be 20 MB or smaller.', 413);
        visit(v, depth + 1);
      }
    } else if (typeof value === 'string') {
      totalChars += value.length;
    }
  };
  visit(body, 0);
  if (totalChars > 60000) throw new AIInputError('Please send at most 60,000 characters across all inputs.', 413);
}

export async function readAiBody(req: Request): Promise<Record<string, unknown>> {
  if (req.method !== 'POST') throw new AIInputError('Use POST for AI requests.', 405);
  if (!req.headers.get('content-type')?.includes('application/json')) throw new AIInputError('Use application/json.');
  const reader = req.body?.getReader();
  if (!reader) throw new AIInputError('Request body is required.');
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_REQUEST_BYTES) {
        await reader.cancel();
        throw new AIInputError('Request is too large.', 413);
      }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const merged = new Uint8Array(bytes);
  let offset = 0;
  chunks.forEach(chunk => { merged.set(chunk, offset); offset += chunk.length; });
  let body: unknown;
  try { body = JSON.parse(new TextDecoder().decode(merged)); }
  catch { throw new AIInputError('Invalid JSON.'); }
  validateAiBody(body);
  return body;
}