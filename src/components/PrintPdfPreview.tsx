import { useRef } from 'react';
import { Info, Printer } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/hooks/useI18n';
import { printFromFrame } from '@/lib/print-document';

/** Preview of a print-ready document plus the "Save as PDF" button and help text. */
const PrintPdfPreview = ({ html }: { html: string }) => {
  const { t } = useI18n();
  const frameRef = useRef<HTMLIFrameElement>(null);
  const save = () => {
    if (printFromFrame(frameRef.current, html) === 'popup-blocked') {
      toast.error('Please allow pop-ups for this site, then try again.');
    }
  };
  return (
    <div className="space-y-3">
      <iframe
        ref={frameRef}
        title={t('w2p.preview')}
        srcDoc={html}
        // No scripts in the preview: the content came from an uploaded file
        sandbox="allow-same-origin allow-modals"
        className="h-[480px] w-full rounded-xl border border-border bg-white"
      />
      <Button onClick={save} size="lg" className="w-full gap-2 text-base font-display font-semibold h-14 rounded-xl">
        <Printer className="h-5 w-5" /> {t('w2p.save')}
      </Button>
      <div className="flex gap-2 rounded-xl bg-secondary p-3 text-xs text-muted-foreground">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>{t('w2p.help')}</p>
      </div>
    </div>
  );
};

export default PrintPdfPreview;
