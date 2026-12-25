import { useEffect } from 'react';

export const SITE_NAME = 'Shroomify India';
export const SITE_URL = 'https://shroomify-rho.vercel.app/';
export const DEFAULT_DESCRIPTION =
  'Shroomify India delivers farm-fresh, pesticide-free oyster mushrooms, DIY grow kits and pantry staples across Pune. Harvested daily at 5 AM at our Hinjewadi vertical farm.';
export const DEFAULT_OG_IMAGE =
  'https://images.unsplash.com/photo-1504545102780-26774c1bb073?auto=format&fit=crop&q=80&w=1200';

export interface PageMetaOptions {
  /** Page-specific title; the site name is appended automatically. */
  title?: string;
  description?: string;
  image?: string;
  type?: 'website' | 'product' | 'article';
  /** Keep transactional / account pages out of search indexes. */
  noIndex?: boolean;
  /** Structured data injected as JSON-LD for this page only. */
  jsonLd?: Record<string, unknown> | null;
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    element.setAttribute('data-seo', 'true');
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function currentUrl(): string {
  return `${SITE_URL}#${window.location.pathname}${window.location.search}`;
}

/**
 * Keeps document title, meta description, Open Graph / Twitter cards and an
 * optional JSON-LD block in sync with the active page. Call once per page.
 */
export function usePageMeta({
  title,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  noIndex = false,
  jsonLd = null,
}: PageMetaOptions = {}) {
  const fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : `${SITE_NAME} — Premium Oyster Mushrooms & Grow Kits`;
  const jsonLdKey = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    document.title = fullTitle;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:image', image);
    upsertMeta('property', 'og:url', currentUrl());

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', image);

    let script: HTMLScriptElement | null = null;
    if (jsonLdKey) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'shroomify-page-jsonld';
      script.textContent = jsonLdKey;
      document.head.appendChild(script);
    }

    return () => {
      script?.remove();
    };
  }, [fullTitle, description, image, type, noIndex, jsonLdKey]);
}
