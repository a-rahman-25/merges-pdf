import { useState } from 'react';
import { Loader2, RotateCcw, Globe } from 'lucide-react';
import { toast } from 'sonner';
import { logToolUsage } from '@/lib/analytics';
import { Button } from '@/components/ui/button';
import PrintPdfPreview from '@/components/PrintPdfPreview';
import { addAutoDir, buildPrintDocument, neutraliseCss, sanitizeHtml } from '@/lib/print-document';

/*
 * HTML -> PDF in the browser. The HTML is cleaned (no scripts, forms or
 * external loads), laid out as an A4 document and saved with the browser's
 * "Save as PDF". The old version drew plain text with a built-in PDF font,
 * which dropped all formatting and crashed on Arabic.
 */
function htmlToPrintDocument(source: string, title: string): string {
  const doc = new DOMParser().parseFromString(source, 'text/html');
  // Keep the page's own inline <style> rules, minus anything that loads from the network
  const css = Array.from(doc.querySelectorAll('style')).map((s) => neutraliseCss(s.textContent || '')).join('\n');
  doc.querySelectorAll('style').forEach((s) => s.remove());
  // Relative links/images can't be resolved from an uploaded file, so drop them; keep absolute https and data: images
  sanitizeHtml(doc.body, (url, attr) => {
    if (attr === 'href') return url.startsWith('#') ? url : null;
    return /^(https:|data:image\/)/i.test(url) ? url : null;
  });
  addAutoDir(doc.body);
  const pageTitle = doc.title || title;
  const htmlDir = doc.documentElement.getAttribute('dir');
  const body = htmlDir ? `<div dir="${htmlDir === 'rtl' ? 'rtl' : 'ltr'}">${doc.body.innerHTML}</div>` : doc.body.innerHTML;
  return buildPrintDocument(body, pageTitle, css);
}

const WebpageToPDF = () => {
  const [html, setHtml] = useState('');
  const [processing, setProcessing] = useState(false);
  const [mode, setMode] = useState<'paste' | 'file'>('paste');
  const [fileName, setFileName] = useState('');
  const [docHtml, setDocHtml] = useState<string | null>(null);

  const convert = () => {
    if (!html.trim()) return;
    setProcessing(true);
    try {
      const doc = htmlToPrintDocument(html, fileName.replace(/\.html?$/i, '') || 'document');
      setDocHtml(doc);
      logToolUsage('Webpage to PDF', '/webpage-to-pdf');
    } catch (err) {
      console.error(err);
      toast.error('Conversion failed.');
    } finally {
      setProcessing(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    if (!/\.(html?|htm)$/i.test(f.name)) {
      toast.error('Please select an HTML file.');
      return;
    }
    setFileName(f.name);
    const reader = new FileReader();
    reader.onload = () => setHtml(reader.result as string);
    reader.readAsText(f);
  };

  const reset = () => { setHtml(''); setFileName(''); setDocHtml(null); };

  if (docHtml) {
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <PrintPdfPreview html={docHtml} />
        <Button variant="outline" size="lg" className="w-full gap-2 rounded-xl" onClick={reset}>
          <RotateCcw className="h-4 w-4" /> Convert Another
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex justify-center gap-2">
        <Button variant={mode === 'paste' ? 'default' : 'outline'} size="sm" onClick={() => { setMode('paste'); reset(); }}>
          Paste HTML
        </Button>
        <Button variant={mode === 'file' ? 'default' : 'outline'} size="sm" onClick={() => { setMode('file'); reset(); }}>
          Upload HTML File
        </Button>
      </div>

      {mode === 'paste' ? (
        <div className="space-y-4">
          <textarea
            className="w-full rounded-xl border border-border bg-card p-4 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            rows={12}
            placeholder="Paste your HTML code here..."
            value={html}
            onChange={(e) => setHtml(e.target.value)}
          />
          <div className="flex justify-center gap-3">
            <Button onClick={convert} disabled={!html || processing}>
              {processing ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Converting…</> : 'Convert to PDF'}
            </Button>
            {html && <Button variant="outline" onClick={reset}><RotateCcw className="mr-2 h-4 w-4" /> Clear</Button>}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {!html ? (
            <label className="block cursor-pointer rounded-2xl border-2 border-dashed border-border bg-card p-12 text-center transition hover:border-primary">
              <Globe className="mx-auto h-12 w-12 text-muted-foreground" />
              <p className="mt-4 font-display text-lg font-semibold text-foreground">Drop HTML file here</p>
              <p className="mt-1 text-sm text-muted-foreground">Supports .html, .htm files</p>
              <input type="file" accept=".html,.htm" className="hidden" onChange={handleFileUpload} />
            </label>
          ) : (
            <div className="rounded-2xl border border-border bg-card p-8 text-center space-y-4">
              <p className="font-semibold text-foreground">{fileName}</p>
              <div className="flex justify-center gap-3">
                <Button onClick={convert} disabled={processing}>
                  {processing ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Converting…</> : 'Convert to PDF'}
                </Button>
                <Button variant="outline" onClick={reset}><RotateCcw className="mr-2 h-4 w-4" /> Reset</Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default WebpageToPDF;
