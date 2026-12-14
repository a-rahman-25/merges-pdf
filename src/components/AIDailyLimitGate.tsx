import { lazy, Suspense, useEffect, useState } from 'react';
import { AI_DAILY_LIMIT_EVENT } from '@/lib/ai-quota';

// The dialog (and the Radix Dialog library) is only downloaded the first time
// an AI tool reports the daily limit, instead of on every page load.
const AIDailyLimitNotice = lazy(() => import('./AIDailyLimitNotice'));

type Kind = 'daily_limit' | 'ai_system_busy';

export default function AIDailyLimitGate() {
  const [firstKind, setFirstKind] = useState<Kind | null>(null);
  useEffect(() => {
    if (firstKind) return;
    const show = (e: Event) => setFirstKind((e as CustomEvent).detail === 'ai_system_busy' ? 'ai_system_busy' : 'daily_limit');
    window.addEventListener(AI_DAILY_LIMIT_EVENT, show);
    return () => window.removeEventListener(AI_DAILY_LIMIT_EVENT, show);
  }, [firstKind]);
  if (!firstKind) return null;
  return (
    <Suspense fallback={null}>
      <AIDailyLimitNotice initialKind={firstKind} />
    </Suspense>
  );
}
