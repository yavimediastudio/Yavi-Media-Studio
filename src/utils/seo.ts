export interface DocumentSeoOptions {
  keywords?: string;
  ogType?: 'website' | 'article';
  canonicalUrl?: string;
  jsonLd?: Record<string, unknown>;
  jsonLdId?: string;
}

const DEFAULT_JSON_LD_ID = 'yavi-dynamic-seo-jsonld';

/**
 * Dynamically updates the document head: title, meta description, keywords,
 * canonical URL, OpenGraph & Twitter cards, and optional Schema.org JSON-LD.
 */
export function updateDocumentHead(
  title: string,
  description: string,
  options?: DocumentSeoOptions
): void {
  if (typeof document === 'undefined') return;

  // 1. Update Document Title
  document.title = title;

  // 2. Helper to set or create meta tags
  const setOrCreateMeta = (
    selector: string,
    attrName: string,
    attrVal: string,
    content: string
  ) => {
    let el = document.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrVal);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  // 3. Standard meta description & optional keywords
  setOrCreateMeta('meta[name="description"]', 'name', 'description', description);
  if (options?.keywords) {
    setOrCreateMeta('meta[name="keywords"]', 'name', 'keywords', options.keywords);
  }

  // 4. Canonical URL resolution
  const resolvedUrl =
    options?.canonicalUrl ??
    (typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}${window.location.hash}`
      : '');

  if (resolvedUrl) {
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', resolvedUrl);
    setOrCreateMeta('meta[property="og:url"]', 'property', 'og:url', resolvedUrl);
  }

  // 5. OpenGraph social cards
  setOrCreateMeta(
    'meta[property="og:type"]',
    'property',
    'og:type',
    options?.ogType ?? 'website'
  );
  setOrCreateMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'Yavi Media Studio');
  setOrCreateMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setOrCreateMeta('meta[property="og:description"]', 'property', 'og:description', description);

  // 6. Twitter / X social cards
  setOrCreateMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  setOrCreateMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setOrCreateMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  // 7. Optional Schema.org JSON-LD structured data
  if (options?.jsonLd) {
    const scriptId = options.jsonLdId ?? DEFAULT_JSON_LD_ID;
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(options.jsonLd);
  }
}

export function removeSeoJsonLd(scriptId: string = DEFAULT_JSON_LD_ID): void {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById(scriptId);
  if (existing) {
    existing.remove();
  }
}
