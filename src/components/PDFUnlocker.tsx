import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Unlock, Loader2, RotateCcw, FileText } from 'lucide-react';
import { toast } from 'sonner';
import DropZone from '@/components/DropZone';
import { Button } from '@/components/ui/button';
import { getPageCount, downloadBlob, formatFileSize, SUPPORT_EMAIL } from '@/lib/pdf-utils';
import { useReviewBeforeDownload } from '@/hooks/useReviewBeforeDownload';
import ReviewDialog from '@/components/ReviewDialog';
import PDFPreviewDownload from '@/components/PDFPreviewDownload';
import { logToolUsage } from '@/lib/analytics';
import { Input } from '@/components/ui/input';
import { useTx } from '@/hooks/useTx';

const PDFUnlocker = () => {
  const [file, setFile] = useState<{ file: File; name: string; size: number; pageCount: number | null } | null>(null);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<Uint8Array | null>(null);
  const [password, setPassword] = useState('');
  const [needsPassword, setNeedsPassword] = useState(false);
  const tx = useTx();

  const doDownload = useCallback((filename?: string) => {
    if (!result || !file) return;
    downloadBlob(result, filename || file.name.replace(/\.pdf$/i, '_unlocked.pdf'));
    toast.success(tx('Downloaded!'));
  }, [result, file]);

  const { showReview, triggerDownload, handleSubmit, handleSkip } = useReviewBeforeDownload(doDownload, 'PDF Unlocker');

  const addFile = useCallback(async (newFiles: File[]) => {
    const f = newFiles[0];
    if (!f) return;
    let pageCount: number | null = null;
    try { pageCount = await getPageCount(f); } catch {}
    setFile({ file: f, name: f.name, size: f.size, pageCount });
    setResult(null);
    setPassword('');
    setNeedsPassword(false);
    toast.success(tx('Selected: {name}', { name: f.name }));
  }, []);

  const handleUnlock = async () => {
    if (!file) return;
    setProcessing(true);
    try {
      // @cantoo/pdf-lib is a pdf-lib fork that can decrypt (RC4 + AES-128/256).
      // Plain pdf-lib only ignored the encryption, which produced blank pages.
      const { PDFDocument } = await import('@cantoo/pdf-lib');
      const buffer = await file.file.arrayBuffer();
      const doc = await PDFDocument.load(buffer, { password });
      doc.setProducer('MergesPDF');
      const data = await doc.save();
      setResult(data);
      setNeedsPassword(false);
      toast.success(tx('PDF unlocked! Restrictions removed.'));
      logToolUsage('PDF Unlocker', '/unlock-pdf');
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (/PASSWORD/i.test(msg)) {
        setNeedsPassword(true);
        toast.error(password ? tx('Wrong password. Please try again.') : tx('This PDF needs a password to open. Enter it below.'));
      } else {
        toast.error(tx('Failed to unlock PDF. Contact {email} for help.', { email: SUPPORT_EMAIL }));
      }
      console.error(err);
    } finally {
      setProcessing(false);
    }
  };

  const reset = () => { setFile(null); setResult(null); setPassword(''); setNeedsPassword(false); };

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      {!file && <DropZone onFiles={addFile} disabled={processing} />}
      <AnimatePresence>
        {file && !result && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <p className="text-sm font-medium text-muted-foreground">{tx('Selected file')}</p>
              <button onClick={reset} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
                <RotateCcw className="h-3.5 w-3.5" /> {tx('Change file')}
              </button>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-card p-3 pr-4 border border-border">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{file.name}</p>
                <p className="text-xs text-muted-foreground">
                  {formatFileSize(file.size)}
                  {file.pageCount !== null && ` · ${file.pageCount} page${file.pageCount !== 1 ? 's' : ''}`}
                </p>
              </div>
            </div>
            {needsPassword && (
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && password) handleUnlock(); }}
                placeholder={tx('Enter the PDF password')}
                autoComplete="off"
                className="h-12 rounded-xl"
              />
            )}
            <p className="text-xs text-center text-muted-foreground">{tx('Removes print, copy and edit restrictions. For a PDF that asks for a password to open, you need to know that password.')}</p>
            <Button onClick={handleUnlock} disabled={processing} size="lg" className="w-full gap-2 text-base font-display font-semibold h-14 rounded-xl">
              {processing ? (<><Loader2 className="h-5 w-5 animate-spin" />{tx('Unlocking…')}</>) : (<><Unlock className="h-5 w-5" />{tx('Unlock PDF')}</>)}
            </Button>
          </motion.div>
        )}
        {file && result && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <PDFPreviewDownload
              pdfData={result}
              defaultFilename={file.name.replace(/\.pdf$/i, '_unlocked.pdf')}
              onDownload={(filename) => triggerDownload(filename)}
              summaryItems={[
                { label: tx('Pages'), value: file.pageCount ? `${file.pageCount}` : tx('Unknown') },
                { label: tx('Output Size'), value: formatFileSize(result.length) },
              ]}
            />
            <div className="flex justify-center">
              <Button onClick={reset} variant="outline" className="rounded-xl"><RotateCcw className="mr-2 h-4 w-4" /> {tx('Start Over')}</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <ReviewDialog open={showReview} toolName="PDF Unlocker" onSubmit={handleSubmit} onSkip={handleSkip} />
    </div>
  );
};

export default PDFUnlocker;
