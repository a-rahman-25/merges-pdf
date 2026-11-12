import { ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useI18n } from '@/hooks/useI18n';

export default function AIPrivacyNotice() {
  const { lang, t } = useI18n();
  return <aside className="mb-6 border-s-4 border-primary bg-accent p-4 text-sm text-foreground" aria-label={t('ai.notice.title')}>
    <p className="mb-2 flex items-center gap-2 font-semibold"><ShieldAlert className="h-5 w-5 shrink-0" />{t('ai.notice.title')}</p>
    <p>{t('ai.notice.body')}</p>
    <p className="mt-2 text-muted-foreground">{t('ai.notice.limits')} <Link className="text-primary underline" to={lang === 'ar' ? '/ar/privacy' : '/privacy'}>{t('footer.privacy')}</Link></p>
  </aside>;
}