import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Presentation, Loader2, RotateCcw, FileText, Download } from 'lucide-react';
import { toast } from 'sonner';
import DropZone from '@/components/DropZone';
import { Button } from '@/components/ui/button';
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist';
import { formatFileSize, getPageCount } from '@/lib/pdf-utils';
import { useReviewBeforeDownload } from '@/hooks/useReviewBeforeDownload';
import ReviewDialog from '@/components/ReviewDialog';
import { logToolUsage } from '@/lib/analytics';

GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.mjs', import.meta.url).toString();

interface Slide { page: number; text: string; width: number; height: number; image: string }

const PDFToPowerPoint = () => {
  const [file, setFile] = useState<{ file: File; name: string; size: number; pageCount: number } | null>(null);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<{ slides: Slide[] } | null>(null);
  const [progress, setProgress] = useState(0);

  const doDownload = useCallback(async (_filename?: string) => {
    if (!result || !file) return;
    try {
      // Real .pptx: every PDF page becomes a full-slide picture, its text goes into the speaker notes
      const { default: PptxGenJS } = await import('pptxgenjs');
      const pptx = new PptxGenJS();
      const first = result.slides[0];
      const W = 10;
      const H = +(W * (first.height / first.width)).toFixed(3);
      pptx.defineLayout({ name: 'PDF', width: W, height: H });
      pptx.layout = 'PDF';
      for (const sl of result.slides) {
        const slide = pptx.addSlide();
        slide.addImage({ data: sl.image, x: 0, y: 0, w: W, h: H });
        if (sl.text.trim()) slide.addNotes(sl.text);
      }
      const name = (_filename || file.name.replace(/\.pdf$/i, '')).replace(/\.(pptx|pdf)$/i, '') + '.pptx';
      await pptx.writeFile({ fileName: name });
      toast.success('Downloaded!');
    } catch (err) {
      console.error(err);
      toast.error('Failed to create the PowerPoint file.');
    }
  }, [result, file]);

  const { showReview, triggerDownload, handleSubmit, handleSkip } = useReviewBeforeDownload(doDownload, 'PDF to PowerPoint');

  const addFile = useCallback(async (files: File[]) => {
    const f = files[0]; if (!f) return;
    let pc = 1; try { pc = await getPageCount(f); } catch {}
    setFile({ file: f, name: f.name, size: f.size, pageCount: pc });
    setResult(null);
    toast.success(`Selected: ${f.name}`);
  }, []);

  const handleConvert = async () => {
    if (!file) return;
    setProcessing(true);
    setProgress(0);
    try {
      const buffer = await file.file.arrayBuffer();
      const pdf = await getDocument({ data: buffer }).promise;
      const slides: Slide[] = [];

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const base = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale: Math.min(3, 1600 / base.width) });
        const canvas = document.createElement('canvas');
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        const ctx = canvas.getContext('2d')!;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport, canvas } as any).promise;
        const text = content.items.map((item: any) => item.str).join(' ');
        slides.push({ page: i, text, width: base.width, height: base.height, image: canvas.toDataURL('image/jpeg', 0.88) });
        canvas.width = 0;
        setProgress(Math.round((i / pdf.numPages) * 100));
      }

      setResult({ slides });
      toast.success(`Extracted ${slides.length} slide(s)!`);
      logToolUsage('PDF to PowerPoint', '/pdf-to-powerpoint');
    } catch (err) {
      console.error(err);
      toast.error('Failed to convert PDF to presentation.');
    } finally {
      setProcessing(false);
    }
  };

  const reset = () => { setFile(null); setResult(null); };

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      <AnimatePresence mode="wait">
        {!file ? (
          <motion.div key="drop" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <DropZone onFiles={addFile} />
          </motion.div>
        ) : !result ? (
          <motion.div key="process" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <p className="text-sm font-medium text-muted-foreground truncate">{file.name} · {file.pageCount} pages</p>
              <button onClick={reset} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
                <RotateCcw className="h-3.5 w-3.5" /> Clear
              </button>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-card p-3 border border-border">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{file.name}</p>
                <p className="text-xs text-muted-foreground">{formatFileSize(file.size)} · {file.pageCount} pages</p>
              </div>
            </div>
            <Button onClick={handleConvert} disabled={processing} size="lg" className="w-full gap-2 text-base font-semibold h-14 rounded-xl">
              {processing ? <><Loader2 className="h-5 w-5 animate-spin" /> Converting… {progress}%</> : <><Presentation className="h-5 w-5" /> Convert to PowerPoint</>}
            </Button>
          </motion.div>
        ) : (
          <motion.div key="result" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="flex items-center gap-2">
                <Presentation className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-foreground">Presentation Ready</h3>
              </div>
              <p className="text-sm text-muted-foreground">{result.slides.length} slide(s). Each page becomes a slide in a .pptx file, with the page text in the speaker notes.</p>
              <div className="grid grid-cols-4 gap-2 mt-3">
                {result.slides.slice(0, 8).map((s) => (
                  <img key={s.page} src={s.image} alt={`Slide ${s.page}`} className="w-full rounded-lg border border-border bg-white object-contain" />
                ))}
                {result.slides.length > 8 && (
                  <div className="aspect-[4/3] rounded-lg border border-border bg-muted/50 flex items-center justify-center text-xs text-muted-foreground">
                    +{result.slides.length - 8} more
                  </div>
                )}
              </div>
            </div>
            <Button onClick={() => triggerDownload()} size="lg" className="w-full gap-2 text-base font-semibold h-14 rounded-xl">
              <Download className="h-5 w-5" /> Download PowerPoint (.pptx)
            </Button>
            <Button onClick={reset} variant="outline" size="lg" className="w-full gap-2 rounded-xl">
              <RotateCcw className="h-4 w-4" /> Convert Another
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
      <ReviewDialog open={showReview} onSubmit={handleSubmit} onSkip={handleSkip} toolName="PDF to PowerPoint" />
    </div>
  );
};

export default PDFToPowerPoint;
