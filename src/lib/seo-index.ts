// Which pages Google should index.
// Thin or low-demand pages stay usable for visitors but get
// <meta name="robots" content="noindex, follow"> and are left out of the sitemap,
// so Google judges the site by its strongest pages.

const NOINDEX_EXACT = new Set<string>([
  '/batch',
  '/bg-remover',
  '/compare-documents-ai',
  '/epub-to-pdf',
  '/html-to-pdf',
  '/markdown-to-pdf',
  '/page-size',
  '/pdf-a',
  '/pdf-metadata',
  '/pdf-to-dxf',
  '/pdf-to-html',
  '/pdf-to-json',
  '/pdf-to-markdown',
]);

/** True for an English path (no /ar prefix) that should not be indexed. */
export function isNoindexPath(path: string): boolean {
  const p = path.replace(/^\/ar(?=\/|$)/, '') || '/';
  // All AI tool pages (and the AI hub) are thin wrappers around a quota-limited API.
  return NOINDEX_EXACT.has(p) || p.startsWith('/ai-');
}

/** Pages that compete with a stronger page for the same search: canonical points there instead. */
export const CANONICAL_OVERRIDES: Record<string, string> = {
  '/tools/merge-pdf-online-free': '/merge',
};
