import { useEffect, useState } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { AI_DAILY_LIMIT_EVENT } from '@/lib/ai-quota';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

export default function AIDailyLimitNotice({ initialKind }: { initialKind?: 'daily_limit' | 'ai_system_busy' }) {
  const [open, setOpen] = useState(Boolean(initialKind));
  const [kind, setKind] = useState<'daily_limit' | 'ai_system_busy'>(initialKind ?? 'daily_limit');
  const { t } = useI18n();
  useEffect(() => {
    const show = (e: Event) => {
      setKind((e as CustomEvent).detail === 'ai_system_busy' ? 'ai_system_busy' : 'daily_limit');
      setOpen(true);
    };
    window.addEventListener(AI_DAILY_LIMIT_EVENT, show);
    return () => window.removeEventListener(AI_DAILY_LIMIT_EVENT, show);
  }, []);
  return <Dialog open={open} onOpenChange={setOpen}><DialogContent>
    <DialogHeader><DialogTitle>{t(kind === 'ai_system_busy' ? 'ai.busy.title' : 'ai.limit.title')}</DialogTitle>
      <DialogDescription>{t(kind === 'ai_system_busy' ? 'ai.busy.body' : 'ai.limit.body')}</DialogDescription></DialogHeader>
  </DialogContent></Dialog>;
}