/*
 * Shared helpers for tools that make a PDF through the browser's own
 * "Save as PDF" (Word, HTML and EPUB to PDF). The browser lays out and shapes
 * the text, so Arabic/RTL and every other script render correctly — drawing
 * text with a built-in PDF font could not do that and crashed on Arabic.
 */

export const PRINT_CSS = `
  @page { size: A4; margin: 18mm 16mm; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #fff; color: #111; }
  body {
    font-family: Calibri, Carlito, "Segoe UI", Tahoma, "Noto Sans Arabic", "Noto Naskh Arabic", Arial, sans-serif;
    font-size: 11pt; line-height: 1.5; padding: 18mm 16mm;
    unicode-bidi: plaintext; overflow-wrap: anywhere;
  }
  @media print { body { padding: 0; } }
  h1, h2, h3, h4, h5, h6 { line-height: 1.25; margin: 1em 0 .4em; page-break-after: avoid; }
  p { margin: 0 0 .6em; }
  ul, ol { margin: 0 0 .6em; padding-inline-start: 1.6em; }
  table { border-collapse: collapse; max-width: 100%; margin: .6em 0 1em; }
  tr { page-break-inside: avoid; }
  td, th { border: 1px solid #999; padding: 4pt 6pt; vertical-align: top; text-align: start; }
  img, svg, video { max-width: 100%; height: auto; }
  pre { white-space: pre-wrap; }
  .chapter + .chapter { page-break-before: always; }
`;

export const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BLOCKED_TAGS = 'script, iframe, frame, frameset, object, embed, applet, base, form, input, button, textarea, select, meta[http-equiv], link';

/**
 * Remove anything active from untrusted HTML (scripts, event handlers,
 * javascript: links, frames, forms). Optionally rewrite src/href values,
 * e.g. to point EPUB images at in-memory copies.
 */
export function sanitizeHtml(root: ParentNode, rewriteUrl?: (url: string, attr: string) => string | null) {
  root.querySelectorAll(BLOCKED_TAGS).forEach((el) => el.remove());
  root.querySelectorAll('*').forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase();
      const value = attr.value.trim();
      if (name.startsWith('on')) { el.removeAttribute(attr.name); continue; }
      if (['src', 'href', 'xlink:href', 'srcset', 'poster', 'action', 'formaction', 'background'].includes(name)) {
        if (/^\s*(javascript|vbscript|data:text\/html)/i.test(value)) { el.removeAttribute(attr.name); continue; }
        if (rewriteUrl) {
          const next = rewriteUrl(value, name);
          if (next === null) el.removeAttribute(attr.name);
          else if (next !== value) el.setAttribute(attr.name, next);
        }
      }
    }
  });
}

/** Give block elements dir="auto" so Arabic paragraphs flow right-to-left. */
export function addAutoDir(root: ParentNode) {
  root.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li, td, th, blockquote, div').forEach((el) => {
    if (!el.hasAttribute('dir')) el.setAttribute('dir', 'auto');
  });
}

export const buildPrintDocument = (bodyHtml: string, title: string, extraCss = '') => `<!doctype html>
<html><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><style>${PRINT_CSS}${extraCss}</style></head>
<body>${bodyHtml}</body></html>`;

/** Strip @import and url() so a document's own CSS can't load anything from the network. */
export const neutraliseCss = (css: string) =>
  css.replace(/@import[^;]+;/gi, '').replace(/url\(\s*(['"]?)(?!data:)[^)]*\1\s*\)/gi, 'none').replace(/<\/style/gi, '');

/** Open the browser print dialog for the document shown in the preview frame. */
export function printFromFrame(frame: HTMLIFrameElement | null, html: string): 'ok' | 'popup-blocked' {
  try {
    const win = frame?.contentWindow;
    if (!win) throw new Error('no frame');
    win.focus();
    win.print();
    return 'ok';
  } catch {
    const w = window.open('', '_blank');
    if (!w) return 'popup-blocked';
    w.document.open();
    w.document.write(html);
    w.document.close();
    w.onload = () => { w.focus(); w.print(); };
    return 'ok';
  }
}
