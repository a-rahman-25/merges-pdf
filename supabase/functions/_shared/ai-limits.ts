// Single place to tune AI usage limits (per UTC day).
// Device id is the primary per-user limit; the IP limit is only an abuse
// backstop because mobile carriers (CGNAT) put many users behind one IP.
export const AI_LIMITS = {
  perDevice: { free: 5, pro: 500 },
  perIp: 50,
  globalDailyCap: 500,
} as const;
