/**
 * Client side of the AI daily quota. The real limit is enforced on the server
 * (supabase/functions/_shared/quota.ts); this file only supplies the anonymous
 * device id and broadcasts the "daily limit reached" state to the UI.
 */
export const AI_FREE_DAILY_LIMIT = 5;
export const AI_DAILY_LIMIT_EVENT = 'mergespdf:ai-daily-limit';
const DEVICE_KEY = 'mergespdf_device_id';

export function getDeviceId(): string {
  try {
    let id = localStorage.getItem(DEVICE_KEY);
    if (!id || !/^[a-zA-Z0-9-]{16,64}$/.test(id)) {
      id = crypto.randomUUID();
      localStorage.setItem(DEVICE_KEY, id);
    }
    return id;
  } catch {
    return '';
  }
}

export function aiRequestHeaders(): Record<string, string> {
  const id = getDeviceId();
  return id ? { 'x-device-id': id } : {};
}

export class AIDailyLimitError extends Error {
  status = 'daily_limit' as const;
  constructor() {
    super(`You've used your ${AI_FREE_DAILY_LIMIT} free AI requests for today. Come back tomorrow — all PDF tools stay unlimited.`);
    this.name = 'AIDailyLimitError';
  }
}

/** True when a 429 body comes from our daily quota (not a transient provider rate limit). */
export function isDailyLimitBody(body: string): boolean {
  try {
    const code = JSON.parse(body)?.code;
    return code === 'daily_limit' || code === 'daily_limit_reached';
  } catch {
    return false;
  }
}

export function notifyDailyLimit() {
  window.dispatchEvent(new CustomEvent(AI_DAILY_LIMIT_EVENT, { detail: 'daily_limit' }));
}

/** True when a 503 body means the site-wide daily AI cap was reached. */
export function isSystemBusyBody(body: string): boolean {
  try {
    return JSON.parse(body)?.code === 'ai_system_busy';
  } catch {
    return false;
  }
}

export class AISystemBusyError extends Error {
  status = 'ai_system_busy' as const;
  constructor() {
    super('AI tools are busy, try again tomorrow.');
    this.name = 'AISystemBusyError';
  }
}

export function notifySystemBusy() {
  window.dispatchEvent(new CustomEvent(AI_DAILY_LIMIT_EVENT, { detail: 'ai_system_busy' }));
}
