import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Loader2, RotateCcw } from 'lucide-react';
import { toast } from 'sonner';
import DropZone from '@/components/DropZone';
import { Button } from '@/components/ui/button';
import JSZip from 'jszip';
import { formatFileSize } from '@/lib/pdf-utils';
import PrintPdfPreview from '@/components/PrintPdfPreview';
import { logToolUsage } from '@/lib/analytics';
import { addAutoDir, buildPrintDocument, neutraliseCss, sanitizeHtml } from '@/lib/print-document';

/*
 * EPUB -> PDF in the browser. Chapters are read in spine order with their
 * images and styles, combined into one A4 document and saved with the
 * browser's "Save as PDF". The old version drew plain text with a built-in
 * PDF font, which lost images/formatting and crashed on Arabic.
 */

const resolvePath = (base: string, rel: string) => {
  const clean = decodeURIComponent(rel.split('#')[0].split('?')[0]);
  if (!clean) return '';
  const parts = (clean.startsWith('/') ? [] : base.split('/').slice(0, -1));
  for (const seg of clean.replace(/^\//, '').split('/')) {
    if (seg === '..') parts.pop();
    else if (seg && seg !== '.') parts.push(seg);
  }
  return parts.join('/');
};

const MIME: Record<string, string> = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', svg: 'image/svg+xml', webp: 'image/webp' };

async function epubToPrintDocument(file: File, objectUrls: string[]): Promise<{ html: string; chapters: number }> {
  const zip = await JSZip.loadAsync(await file.arrayBuffer());
  const xml = (text: string) => new DOMParser().parseFromString(text, 'application/xml');

  const containerXml = await zip.file('META-INF/container.xml')?.async('string');
  let opfPath = containerXml ? xml(containerXml).querySelector('rootfile')?.getAttribute('full-path') || '' : '';
  if (!opfPath) opfPath = Object.keys(zip.files).find((f) => f.endsWith('.opf')) || '';
  if (!opfPath) throw new Error('no opf');
  const opf = xml(await zip.file(opfPath)!.async('string'));

  const manifest = new Map<string, { href: string; type: string }>();
  opf.querySelectorAll('manifest > item').forEach((item) => {
    const id = item.getAttribute('id');
    const href = item.getAttribute('href');
    if (id && href) manifest.set(id, { href: resolvePath(opfPath, href), type: item.getAttribute('media-type') || '' });
  });

  const spine = opf.querySelector('spine');
  const lang = opf.getElementsByTagName('dc:language')[0]?.textContent?.trim().toLowerCase() || '';
  const rtl = spine?.getAttribute('page-progression-direction') === 'rtl' || /^(ar|fa|he|ur)\b/.test(lang);
  const title = opf.getElementsByTagName('dc:title')[0]?.textContent?.trim() || file.name.replace(/\.epub$/i, '');

  let order = Array.from(spine?.querySelectorAll('itemref') || [])
    .map((ref) => manifest.get(ref.getAttribute('idref') || ''))
    .filter((m): m is { href: string; type: string } => Boolean(m && /html/.test(m.type || m.href)))
    .map((m) => m.href);
  if (order.length === 0) order = Object.keys(zip.files).filter((f) => /\.(xhtml|html?)$/i.test(f)).sort();

  // Stylesheets (fonts and other url() loads are dropped)
  let css = '';
  for (const { href, type } of manifest.values()) {
    if (type === 'text/css' || href.endsWith('.css')) css += neutraliseCss((await zip.file(href)?.async('string')) || '') + '\n';
  }

  // Images become in-memory blob URLs
  const blobUrls = new Map<string, string>();
  const imageUrl = async (path: string) => {
    if (blobUrls.has(path)) return blobUrls.get(path)!;
    const entry = zip.file(path);
    if (!entry) return null;
    const ext = path.split('.').pop()?.toLowerCase() || '';
    const url = URL.createObjectURL(new Blob([await entry.async('uint8array')], { type: MIME[ext] || 'application/octet-stream' }));
    objectUrls.push(url);
    blobUrls.set(path, url);
    return url;
  };

  const sections: string[] = [];
  for (const chapterPath of order) {
    const text = await zip.file(chapterPath)?.async('string');
    if (!text) continue;
    let doc = new DOMParser().parseFromString(text, 'application/xhtml+xml');
    if (doc.querySelector('parsererror')) doc = new DOMParser().parseFromString(text, 'text/html');
    const body = doc.querySelector('body');
    if (!body) continue;

    // Pre-load images referenced by this chapter so the rewrite below is synchronous
    const refs = new Map<string, string | null>();
    for (const el of Array.from(body.querySelectorAll('img[src], image'))) {
      const raw = el.getAttribute('src') || el.getAttribute('xlink:href') || el.getAttribute('href') || '';
      if (raw && !/^(https?:|data:)/i.test(raw)) refs.set(raw, await imageUrl(resolvePath(chapterPath, raw)));
    }
    sanitizeHtml(body, (url, attr) => {
      if (refs.has(url)) return refs.get(url)!;
      if (attr === 'href') return null; // internal links between chapters don't survive in one document
      return /^data:image\//i.test(url) ? url : null;
    });
    addAutoDir(body);
    if (body.textContent?.trim() || body.querySelector('img, image, svg')) {
      sections.push(`<section class="chapter">${body.innerHTML}</section>`);
    }
  }
  if (sections.length === 0) throw new Error('empty');
  const inner = rtl ? `<div dir="rtl">${sections.join('')}</div>` : sections.join('');
  return { html: buildPrintDocument(inner, title, css), chapters: sections.length };
}

const EPUBToPDF = () => {
  const [file, setFile] = useState<{ file: File; name: string; size: number } | null>(null);
  const [processing, setProcessing] = useState(false);
  const [docHtml, setDocHtml] = useState<string | null>(null);
  const objectUrls = useRef<string[]>([]);

  const releaseUrls = () => { objectUrls.current.forEach((u) => URL.revokeObjectURL(u)); objectUrls.current = []; };
  useEffect(() => releaseUrls, []);

  const addFile = useCallback(async (newFiles: File[]) => {
    const f = newFiles[0];
    if (!f) return;
    if (!f.name.toLowerCase().endsWith('.epub')) { toast.error('Please select an EPUB file.'); return; }
    setFile({ file: f, name: f.name, size: f.size });
    setDocHtml(null);
    toast.success(`Selected: ${f.name}`);
  }, []);

  const handleConvert = async () => {
    if (!file) return;
    setProcessing(true);
    releaseUrls();
    try {
      const { html, chapters } = await epubToPrintDocument(file.file, objectUrls.current);
      setDocHtml(html);
      toast.success(`Converted ${chapters} chapter(s)!`);
      logToolUsage('EPUB to PDF', '/epub-to-pdf');
    } catch (err) {
      console.error(err);
      toast.error('Could not read this EPUB. DRM-protected books can\'t be converted.');
    } finally {
      setProcessing(false);
    }
  };

  const reset = () => { releaseUrls(); setFile(null); setDocHtml(null); };

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      <AnimatePresence mode="wait">
        {!file ? (
          <motion.div key="drop" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <DropZone onFiles={addFile} accept=".epub" label="Drag & drop EPUB files here" sublabel="or click to browse · .epub files supported" />
          </motion.div>
        ) : !docHtml ? (
          <motion.div key="process" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <p className="text-sm font-medium text-muted-foreground truncate">{file.name}</p>
              <button onClick={reset} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
                <RotateCcw className="h-3.5 w-3.5" /> Clear
              </button>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-card p-3 border border-border">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{file.name}</p>
                <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
              </div>
            </div>
            <Button onClick={handleConvert} disabled={processing} size="lg" className="w-full gap-2 text-base font-semibold h-14 rounded-xl">
              {processing ? <><Loader2 className="h-5 w-5 animate-spin" /> Converting…</> : <><BookOpen className="h-5 w-5" /> Convert to PDF</>}
            </Button>
          </motion.div>
        ) : (
          <motion.div key="result" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
            <PrintPdfPreview html={docHtml} />
            <Button onClick={reset} variant="outline" size="lg" className="w-full gap-2 rounded-xl">
              <RotateCcw className="h-4 w-4" /> Convert Another
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EPUBToPDF;
