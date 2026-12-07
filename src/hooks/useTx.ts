import { useCallback } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { uiAr } from '@/lib/i18n/ui-ar';

/**
 * tx('English text', { var: value }) → Arabic when the UI language is Arabic,
 * otherwise the English text. Unknown strings fall back to English.
 */
export function useTx() {
  const { lang } = useI18n();
  return useCallback(
    (text: string, vars?: Record<string, string | number>) => {
      let out = lang === 'ar' ? uiAr[text] ?? text : text;
      if (vars) for (const [k, v] of Object.entries(vars)) out = out.split(`{${k}}`).join(String(v));
      return out;
    },
    [lang],
  );
}
