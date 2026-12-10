import { useEffect } from 'react';
import { isNoindexPath, CANONICAL_OVERRIDES } from '@/lib/seo-index';
import { allTools } from '@/lib/tools-data';
import { translations } from '@/lib/translations';

// Routes with real Arabic content — mirrors scripts/prerender.mjs
import arabicTools from '@/lib/i18n/arabic-tools.json';
import arabicStaticMeta from '@/lib/i18n/arabic-static-meta.json';

const AR_CAPABLE_STATIC = ['/', '/about', '/contact', '/privacy', '/terms', '/blog', '/ai-document-tools', '/batch'];

interface FAQItem {
  q: string;
  a: string;
}

interface SEOHeadProps {
  title: string;
  description: string;
  path: string;
  faqs?: FAQItem[];
  jsonLd?: Record<string, unknown>;
  /** Page exists in one language only (e.g. Arabic-only blog posts): use title/description as given, no hreflang twins. */
  singleLang?: 'ar';
}

const BASE_URL = 'https://mergespdf.com';

const OG_IMAGE_MAP: Record<string, string> = {
  '/': '/og/og-default.png',
  '/merge': '/og/og-merge.png',
  '/split': '/og/og-pdf-tools.png',
  '/compress': '/og/og-pdf-tools.png',
  '/rotate': '/og/og-pdf-tools.png',
  '/delete-pages': '/og/og-pdf-tools.png',
  '/extract-pages': '/og/og-pdf-tools.png',
  '/add-watermark': '/og/og-pdf-tools.png',
  '/encrypt': '/og/og-pdf-tools.png',
  '/convert': '/og/og-convert.png',
  '/pdf-to-word': '/og/og-convert.png',
  '/word-to-pdf': '/og/og-convert.png',
  '/bg-remover': '/og/og-convert.png',
  '/ai-summarize': '/og/og-ai.png',
  '/ai-translate': '/og/og-ai.png',
  '/ai-qa': '/og/og-ai.png',
  '/batch': '/og/og-default.png',
};

const SEOHead = ({ title, description, path, faqs, jsonLd, singleLang }: SEOHeadProps) => {
  useEffect(() => {
    // Arabic pages live under /ar/... but render the same components with English
    // props. Point canonical/og:url at the Arabic URL and use the Arabic metadata,
    // otherwise every /ar page would canonicalise to its English twin.
    const pathname = window.location.pathname.replace(/\/$/, '') || '/';
    const isAr = pathname === '/ar' || pathname.startsWith('/ar/');
    const pagePath = isAr ? `/ar${path === '/' ? '' : path}` : path;
    const arTr = translations.ar as Record<string, string> | undefined;
    const pageTool = allTools.find(t => t.path === path);
    let pageTitle = title;
    let pageDescription = description;
    if (isAr && !singleLang) {
      const arTool = (arabicTools as Record<string, { title: string; description: string }>)[path];
      const arStatic = (arabicStaticMeta as Record<string, string[]>)[path];
      if (arTool) {
        pageTitle = arTool.title;
        pageDescription = arTool.description;
      } else if (arStatic) {
        pageTitle = arStatic[0];
        pageDescription = arStatic[1];
      } else if (pageTool && arTr?.[pageTool.titleKey]) {
        pageTitle = `${arTr[pageTool.titleKey]} | MergesPDF`;
        pageDescription = arTr[pageTool.descKey] || description;
      }
    }
    document.title = pageTitle;
    
    const setMeta = (name: string, content: string, attr = 'name') => {
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const ogImage = `${BASE_URL}${OG_IMAGE_MAP[path] || '/og/og-default.png'}`;

    setMeta('description', pageDescription);
    setMeta('og:title', pageTitle, 'property');
    setMeta('og:description', pageDescription, 'property');
    setMeta('og:url', `${BASE_URL}${pagePath}`, 'property');
    setMeta('og:type', 'website', 'property');
    setMeta('og:image', ogImage, 'property');
    setMeta('og:image:width', '1920', 'property');
    setMeta('og:image:height', '1080', 'property');
    setMeta('twitter:card', 'summary_large_image', 'name');
    setMeta('twitter:title', pageTitle, 'name');
    setMeta('twitter:description', pageDescription, 'name');
    setMeta('twitter:image', ogImage, 'name');

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    const canonicalPath = CANONICAL_OVERRIDES[path] ? (isAr ? `/ar${CANONICAL_OVERRIDES[path]}` : CANONICAL_OVERRIDES[path]) : pagePath;
    canonical.href = `${BASE_URL}${canonicalPath}`;

    // Thin pages: keep them usable but out of Google's index
    const noindex = isNoindexPath(path);
    let robots = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (noindex) {
      if (!robots) {
        robots = document.createElement('meta');
        robots.name = 'robots';
        document.head.appendChild(robots);
      }
      robots.content = 'noindex, follow';
    } else if (robots && robots.content.startsWith('noindex')) {
      robots.remove();
    }

    // hreflang alternates (en / ar / x-default) for the two indexable locales
    const tool = pageTool;
    const arCapable =
      AR_CAPABLE_STATIC.includes(path) ||
      path in arabicTools ||
      Boolean(tool && (translations.ar as Record<string, string>)?.[tool.titleKey] && (translations.ar as Record<string, string>)?.[tool.descKey]);
    const setAlternate = (hreflang: string, href: string) => {
      let el = document.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`) as HTMLLinkElement;
      if (!el) {
        el = document.createElement('link');
        el.rel = 'alternate';
        el.setAttribute('hreflang', hreflang);
        el.dataset.seoAlternate = 'true';
        document.head.appendChild(el);
      }
      el.href = href;
    };
    if (singleLang) {
      document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(el => el.remove());
    } else {
    setAlternate('en', `${BASE_URL}${path}`);
    setAlternate('x-default', `${BASE_URL}${path}`);
    }
    if (singleLang) { /* no twins */ }
    else if (arCapable) setAlternate('ar', `${BASE_URL}/ar${path === '/' ? '' : path}`);
    else document.querySelector('link[rel="alternate"][hreflang="ar"]')?.remove();

    // WebApplication JSON-LD
    const appLdId = 'seo-jsonld-app';
    let appScript = document.getElementById(appLdId) as HTMLScriptElement;
    const appLd = jsonLd || {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: pageTitle.split('|')[0]?.trim() || pageTitle,
      url: `${BASE_URL}${pagePath}`,
      description: pageDescription,
      inLanguage: isAr ? 'ar' : 'en',
      applicationCategory: 'UtilityApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      provider: { '@type': 'Organization', name: 'MergesPDF', url: BASE_URL },
    };
    if (!appScript) {
      appScript = document.createElement('script');
      appScript.id = appLdId;
      appScript.type = 'application/ld+json';
      document.head.appendChild(appScript);
    }
    appScript.textContent = JSON.stringify(appLd);

    // FAQPage JSON-LD
    const faqLdId = 'seo-jsonld-faq';
    let faqScript = document.getElementById(faqLdId) as HTMLScriptElement;
    if (faqs && faqs.length > 0) {
      const faqLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      };
      if (!faqScript) {
        faqScript = document.createElement('script');
        faqScript.id = faqLdId;
        faqScript.type = 'application/ld+json';
        document.head.appendChild(faqScript);
      }
      faqScript.textContent = JSON.stringify(faqLd);
    } else if (faqScript) {
      faqScript.remove();
    }

    return () => {
      document.getElementById(appLdId)?.remove();
      document.getElementById(faqLdId)?.remove();
      document.querySelectorAll('link[data-seo-alternate]').forEach(el => el.remove());
    };
  }, [title, description, path, faqs, jsonLd, singleLang]);

  return null;
};

export default SEOHead;
