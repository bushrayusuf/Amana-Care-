import { useEffect } from 'react';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SeoHead({ title, description, path, noindex = false }: SeoHeadProps) {
  useEffect(() => {
    const deployEnv =
      typeof __DEPLOY_ENV__ !== 'undefined' ? __DEPLOY_ENV__ : 'preview';
    const rawSiteUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim();
    const baseUrl =
      rawSiteUrl && rawSiteUrl.length > 0
        ? rawSiteUrl.replace(/\/+$/, '')
        : window.location.origin;

    const cleanPath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`;
    const canonicalUrl = `${baseUrl}${cleanPath}`;
    const ogImageUrl = `${baseUrl}/og-image.png`;
    const shouldNoIndex = noindex || deployEnv !== 'production';

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta(
      'name',
      'robots',
      shouldNoIndex ? 'noindex, nofollow' : 'index, follow',
    );
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImageUrl);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImageUrl);
  }, [title, description, path, noindex]);

  return null;
}
