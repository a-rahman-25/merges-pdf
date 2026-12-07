import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Combine, Loader2, RotateCcw } from 'lucide-react';
import { toast } from 'sonner';
import { trackToolUsage, trackFileProcess, logToolUsage } from '@/lib/analytics';
import { addHistory } from '@/lib/processing-history';
import DropZone from '@/components/DropZone';
import FileListItem from '@/components/FileListItem';
import PDFPreviewDownload from '@/components/PDFPreviewDownload';
import ReviewDialog from '@/components/ReviewDialog';
import { useReviewBeforeDownload } from '@/hooks/useReviewBeforeDownload';
import { Button } from '@/components/ui/button';
import { PDFFileItem, getPageCount, mergePDFs, downloadBlob, formatFileSize, SUPPORT_EMAIL } from '@/lib/pdf-utils';
import { useTx } from '@/hooks/useTx';

const PDFMerger = () => {
  const tx = useTx();
  const [files, setFiles] = useState<PDFFileItem[]>([]);
  const [merging, setMerging] = useState(false);
  const [mergedBlob, setMergedBlob] = useState<Uint8Array | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const doDownload = useCallback((filename?: string) => {
    if (mergedBlob) {
      downloadBlob(mergedBlob, filename || 'merged.pdf');
      toast.success(tx('Downloaded!'));
    }
  }, [mergedBlob]);

  const { showReview, triggerDownload, handleSubmit, handleSkip } = useReviewBeforeDownload(doDownload, 'PDF Merger');

  const addFiles = useCallback(async (newFiles: File[]) => {
    const items: PDFFileItem[] = [];
    for (const file of newFiles) {
      let pageCount: number | null = null;
      try { pageCount = await getPageCount(file); } catch { /* ignore */ }
      items.push({ id: crypto.randomUUID(), file, name: file.name, size: file.size, pageCount });
    }
    setFiles((prev) => [...prev, ...items]);
    setMergedBlob(null);
    toast.success(tx('Added {n} file(s)', { n: items.length }));
  }, []);

  const removeFile = useCallback((id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
    setMergedBlob(null);
  }, []);

  const handleDragStart = (index: number) => setDragIndex(index);
  const handleDragOver = (index: number) => {
    if (dragIndex === null || dragIndex === index) return;
    setFiles((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(dragIndex, 1);
      copy.splice(index, 0, item);
      return copy;
    });
    setDragIndex(index);
  };
  const handleDragEnd = () => setDragIndex(null);

  const handleMerge = async () => {
    if (files.length < 2) { toast.error(tx('Add at least 2 PDFs to merge')); return; }
    setMerging(true);
    try {
      const result = await mergePDFs(files.map((f) => f.file));
      setMergedBlob(result);
      const totalSizeMB = files.reduce((sum, f) => sum + f.size, 0) / (1024 * 1024);
      trackToolUsage('pdf_merger', 'merge_complete', { file_count: files.length });
      trackFileProcess('pdf_merger', files.length, Math.round(totalSizeMB * 100) / 100);
      toast.success(tx('PDFs merged! Review the preview below.'));
      addHistory({ toolName: 'PDF Merger', toolPath: '/merge', fileName: files.map(f => f.name).join(', '), outputName: 'merged.pdf', fileSize: result.byteLength });
      logToolUsage('PDF Merger', '/merge', files.length);
    } catch (err) {
      toast.error(tx('Failed to merge PDFs. Contact {email} for help.', { email: SUPPORT_EMAIL }));
      console.error(err);
    } finally {
      setMerging(false);
    }
  };

  const reset = () => { setFiles([]); setMergedBlob(null); };

  const totalPages = files.reduce((sum, f) => sum + (f.pageCount ?? 0), 0);

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      <DropZone onFiles={addFiles} disabled={merging} />

      <AnimatePresence>
        {files.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <p className="text-sm font-medium text-muted-foreground">
                {tx('{n} file(s)', { n: files.length })}
                {totalPages > 0 && ` · ${tx('{n} pages total', { n: totalPages })}`}
              </p>
              <button onClick={reset} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
                <RotateCcw className="h-3.5 w-3.5" /> {tx('Clear all')}
              </button>
            </div>

            <div className="space-y-2">
              <AnimatePresence>
                {files.map((item, i) => (
                  <FileListItem
                    key={item.id}
                    item={item}
                    index={i}
                    onRemove={removeFile}
                    onDragStart={handleDragStart}
                    onDragOver={handleDragOver}
                    onDragEnd={handleDragEnd}
                  />
                ))}
              </AnimatePresence>
            </div>

            {!mergedBlob && (
              <motion.div layout className="pt-2">
                <Button
                  onClick={handleMerge}
                  disabled={merging || files.length < 2}
                  size="lg"
                  className="w-full gap-2 text-base font-display font-semibold h-14 rounded-xl"
                >
                  {merging ? (
                    <><Loader2 className="h-5 w-5 animate-spin" /> {tx('Merging…')}</>
                  ) : (
                    <><Combine className="h-5 w-5" /> {tx('Merge PDFs')}</>
                  )}
                </Button>
              </motion.div>
            )}

            {mergedBlob && (
              <div className="space-y-4">
                <PDFPreviewDownload
                  pdfData={mergedBlob}
                  defaultFilename="merged.pdf"
                  onDownload={(filename) => triggerDownload(filename)}
                  summaryItems={[
                    { label: tx('Files merged'), value: `${files.length}` },
                    { label: tx('Total pages'), value: `${totalPages}` },
                    { label: tx('Output size'), value: formatFileSize(mergedBlob.byteLength) },
                  ]}
                />
                <div className="flex justify-center">
                  <Button onClick={reset} variant="outline" className="rounded-xl"><RotateCcw className="mr-2 h-4 w-4" /> {tx('Start Over')}</Button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <ReviewDialog
        open={showReview}
        toolName="PDF Merger"
        onSubmit={handleSubmit}
        onSkip={handleSkip}
      />
    </div>
  );
};

export default PDFMerger;
