import { useState, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { FileText, Loader2, Printer, RotateCcw, Info } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { formatFileSize } from '@/lib/pdf-utils';
import { logToolUsage } from '@/lib/analytics';

/*
 * Word -> PDF, fully in the browser.
 *
 * The old version drew raw text with a built-in PDF font. That lost all
 * formatting and crashed on any Arabic (or other non-Latin) character.
 *
 * Now: mammoth converts the .docx to HTML (headings, bold/italic, lists,
 * tables, images), we lay it out as an A4 document and the browser's own
 * "Save as PDF" produces the file. The browser does the text shaping, so
 * Arabic/RTL renders correctly and text in the PDF stays selectable.
 */

const PRINT_CSS = `
  @page { size: A4; margin: 18mm 16mm; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #fff; color: #111; }
  body {
    font-family: Calibri, Carlito, "Segoe UI", Tahoma, "Noto Sans Arabic", "Noto Naskh Arabic", Arial, sans-serif;
    font-size: 11pt; line-height: 1.45; padding: 18mm 16mm;
    unicode-bidi: plaintext; overflow-wrap: anywhere;
  }
  @media print { body { padding: 0; } }
  h1, h2, h3, h4, h5, h6 { line-height: 1.25; margin: 1em 0 .4em; page-break-after: avoid; }
  h1 { font-size: 20pt; } h1.doc-title { font-size: 26pt; margin-top: 0; } h2 { font-size: 16pt; } h3 { font-size: 13pt; }
  p { margin: 0 0 .6em; }
  ul, ol { margin: 0 0 .6em; padding-inline-start: 1.6em; }
  table { border-collapse: collapse; width: 100%; margin: .6em 0 1em; page-break-inside: auto; }
  tr { page-break-inside: avoid; }
  td, th { border: 1px solid #999; padding: 4pt 6pt; vertical-align: top; text-align: start; }
  img { max-width: 100%; height: auto; }
  [dir="rtl"] { text-align: right; }
`;

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Give every block element dir="auto" so Arabic paragraphs flow right-to-left. */
const addAutoDir = (html: string) => html.replace(/<(p|h[1-6]|li|td|th)(\s|>)/g, '<$1 dir="auto"$2');

const buildDocument = (bodyHtml: string, title: string) => `<!doctype html>
<html><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><style>${PRINT_CSS}</style></head>
<body>${addAutoDir(bodyHtml)}</body></html>`;

const WordToPDF = () => {
  const [file, setFile] = useState<{ file: File; name: string; size: number } | null>(null);
  const [processing, setProcessing] = useState(false);
  const [docHtml, setDocHtml] = useState<string | null>(null);
  const [warnings, setWarnings] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);

  const handleFile = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    const ext = f.name.split('.').pop()?.toLowerCase();
    if (ext === 'doc') {
      toast.error('Old .doc files aren’t supported. Open it in Word and use “Save As” → .docx, then try again.');
      return;
    }
    if (ext !== 'docx') { toast.error('Please select a Word document (.docx).'); return; }
    setFile({ file: f, name: f.name, size: f.size });
    setDocHtml(null);
    toast.success(`Selected: ${f.name}`);
  }, []);

  const baseName = file ? file.name.replace(/\.docx$/i, '') : 'document';

  const handleConvert = async () => {
    if (!file) return;
    setProcessing(true);
    try {
      const mammoth = (await import('mammoth')).default;
      const result = await mammoth.convertToHtml(
        { arrayBuffer: await file.file.arrayBuffer() },
        { styleMap: ["p[style-name='Title'] => h1.doc-title:fresh", "p[style-name='Subtitle'] => h2:fresh"] },
      );
      if (!result.value.trim()) throw new Error('empty document');
      setWarnings(result.messages.filter((m) => m.type === 'warning').length);
      setDocHtml(buildDocument(result.value, baseName));
      logToolUsage('Word to PDF', '/word-to-pdf');
    } catch (err) {
      console.error(err);
      toast.error('Could not read this Word file. Make sure it’s a valid .docx document.');
    } finally {
      setProcessing(false);
    }
  };

  const handleSavePdf = () => {
    if (!docHtml) return;
    const frameWin = frameRef.current?.contentWindow;
    try {
      if (!frameWin) throw new Error('no frame');
      frameWin.focus();
      frameWin.print();
    } catch {
      // Fallback for browsers that can't print an iframe: open the document in a new tab.
      const w = window.open('', '_blank');
      if (!w) { toast.error('Please allow pop-ups for this site, then try again.'); return; }
      w.document.open();
      w.document.write(docHtml);
      w.document.close();
      w.onload = () => { w.focus(); w.print(); };
    }
  };

  const reset = () => { setFile(null); setDocHtml(null); setWarnings(0); };

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      {!file ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => inputRef.current?.click()}
          className="cursor-pointer rounded-2xl border-2 border-dashed border-border p-12 text-center hover:border-primary/50 hover:bg-accent/50 transition-all"
        >
          <input ref={inputRef} type="file" accept=".docx,.doc" onChange={handleFile} className="hidden" />
          <div className="flex flex-col items-center gap-4">
            <div className="rounded-xl bg-primary/10 p-4">
              <FileText className="h-8 w-8 text-primary" />
            </div>
            <div>
              <p className="text-lg font-display font-semibold text-foreground">Select a Word document</p>
              <p className="mt-1 text-sm text-muted-foreground">Convert .docx to PDF — keeps headings, tables, images and Arabic text</p>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <p className="text-sm font-medium text-muted-foreground">{file.name}</p>
            <button onClick={reset} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
              <RotateCcw className="h-3.5 w-3.5" /> Clear
            </button>
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-card p-3 pr-4 border border-border">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{file.name}</p>
              <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
            </div>
          </div>

          {!docHtml ? (
            <Button onClick={handleConvert} disabled={processing} size="lg" className="w-full gap-2 text-base font-display font-semibold h-14 rounded-xl">
              {processing ? (<><Loader2 className="h-5 w-5 animate-spin" />Converting…</>) : (<><FileText className="h-5 w-5" />Convert to PDF</>)}
            </Button>
          ) : (
            <div className="space-y-3">
              <iframe
                ref={frameRef}
                title="Document preview"
                srcDoc={docHtml}
                className="h-[480px] w-full rounded-xl border border-border bg-white"
              />
              {warnings > 0 && (
                <p className="px-1 text-xs text-muted-foreground">Some advanced Word formatting (like text boxes or custom fonts) may look slightly different.</p>
              )}
              <Button onClick={handleSavePdf} size="lg" className="w-full gap-2 text-base font-display font-semibold h-14 rounded-xl">
                <Printer className="h-5 w-5" /> Save as PDF
              </Button>
              <div className="flex gap-2 rounded-xl bg-secondary p-3 text-xs text-muted-foreground">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  In the window that opens, choose <strong>“Save as PDF”</strong> as the printer/destination, then click Save.
                  On iPhone, tap <strong>Share → Save to Files</strong>. Your file never leaves your device.
                </p>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default WordToPDF;
