// Real PDF compression, 100% in the browser.
//
// - "low":    lossless rebuild (object streams, metadata stripped). Keeps text selectable.
// - "medium": re-renders each page as a JPEG at ~150 DPI, quality 0.72.
// - "high":   re-renders each page as a JPEG at ~100 DPI, quality 0.5.
//
// Image-based levels make the biggest difference on scanned / image-heavy PDFs.
// We always also build the lossless version and return whichever is smaller,
// so compressing never makes a file bigger than the lossless rebuild.

export type CompressionLevel = 'low' | 'medium' | 'high';

export interface CompressResult {
  data: Uint8Array;
  /** true when pages were turned into images (text is no longer selectable) */
  rasterized: boolean;
}

const LEVELS: Record<Exclude<CompressionLevel, 'low'>, { dpi: number; quality: number; maxSide: number }> = {
  medium: { dpi: 150, quality: 0.72, maxSide: 2200 },
  high: { dpi: 100, quality: 0.5, maxSide: 1500 },
};

async function losslessRebuild(buffer: ArrayBuffer): Promise<Uint8Array> {
  const { PDFDocument } = await import('pdf-lib');
  const src = await PDFDocument.load(buffer, { ignoreEncryption: true });
  const out = await PDFDocument.create();
  const pages = await out.copyPages(src, src.getPageIndices());
  pages.forEach((p) => out.addPage(p));
  out.setTitle('');
  out.setAuthor('');
  out.setSubject('');
  out.setKeywords([]);
  out.setProducer('MergesPDF');
  out.setCreator('MergesPDF');
  return out.save({ useObjectStreams: true });
}

function canvasToJpeg(canvas: HTMLCanvasElement, quality: number): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      async (blob) => {
        if (!blob) return reject(new Error('JPEG encoding failed'));
        resolve(new Uint8Array(await blob.arrayBuffer()));
      },
      'image/jpeg',
      quality,
    );
  });
}

async function rasterRebuild(
  buffer: ArrayBuffer,
  level: Exclude<CompressionLevel, 'low'>,
  onProgress?: (done: number, total: number) => void,
): Promise<Uint8Array> {
  const pdfjsLib = await import('pdfjs-dist');
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.mjs', import.meta.url).href;
  const { PDFDocument } = await import('pdf-lib');
  const { dpi, quality, maxSide } = LEVELS[level];

  // pdf.js may detach the buffer it is given, so hand it a copy.
  const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(buffer.slice(0)) }).promise;
  const out = await PDFDocument.create();
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas not available');

  try {
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const base = page.getViewport({ scale: 1 }); // PDF points (1/72 inch)
      let scale = dpi / 72;
      const longest = Math.max(base.width, base.height) * scale;
      if (longest > maxSide) scale *= maxSide / longest;
      const viewport = page.getViewport({ scale });

      canvas.width = Math.max(1, Math.round(viewport.width));
      canvas.height = Math.max(1, Math.round(viewport.height));
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport, canvas }).promise;

      const jpg = await out.embedJpg(await canvasToJpeg(canvas, quality));
      const outPage = out.addPage([base.width, base.height]);
      outPage.drawImage(jpg, { x: 0, y: 0, width: base.width, height: base.height });
      page.cleanup();
      onProgress?.(i, pdf.numPages);
    }
  } finally {
    canvas.width = canvas.height = 0;
    await pdf.destroy();
  }

  out.setProducer('MergesPDF');
  out.setCreator('MergesPDF');
  return out.save({ useObjectStreams: true });
}

export async function compressPdf(
  file: File,
  level: CompressionLevel,
  onProgress?: (done: number, total: number) => void,
): Promise<CompressResult> {
  const buffer = await file.arrayBuffer();
  const lossless = await losslessRebuild(buffer);
  if (level === 'low') return { data: lossless, rasterized: false };

  const raster = await rasterRebuild(buffer, level, onProgress);
  return raster.length < lossless.length ? { data: raster, rasterized: true } : { data: lossless, rasterized: false };
}
