import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST_DIR = resolve(__dirname, '../dist');

interface RouteMeta {
  routePath: string;
  outFile: string;
  title: string;
  description: string;
  noindex?: boolean;
}

const ROUTES: RouteMeta[] = [
  {
    routePath: '/',
    outFile: resolve(DIST_DIR, 'index.html'),
    title: 'Amana Care | Non-Medical Elder Support in Aligarh',
    description:
      'Local, non-medical elder support in Aligarh for families living far away. Regular home visits, basic BP checking, free doctor-prescribed home sample collection, doctor coordination and 24×7 helpline coordination.',
  },
  {
    routePath: '/about',
    outFile: resolve(DIST_DIR, 'about/index.html'),
    title: 'About Amana Care | Non-Medical Elder Support in Aligarh',
    description:
      'Learn why Amana Care exists: a local, non-medical elder support service bridging the distance for families whose parents live in Aligarh.',
  },
  {
    routePath: '/contact',
    outFile: resolve(DIST_DIR, 'contact/index.html'),
    title: 'Contact Amana Care | Talk to Our Team',
    description:
      'Send an enquiry to Amana Care about non-medical elder support for your parents in Aligarh. Our team will review your enquiry and reply by email.',
  },
  {
    routePath: '/404',
    outFile: resolve(DIST_DIR, '404.html'),
    title: 'Page Not Found | Amana Care',
    description: 'The requested page could not be found.',
    noindex: true,
  },
];

function escapeHtmlAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function getSiteUrl(isProd: boolean): string {
  const configured =
    process.env.VITE_SITE_URL?.trim() ||
    process.env.DEPLOY_PRIME_URL?.trim() ||
    process.env.URL?.trim();

  if (configured && /^https?:\/\//i.test(configured)) {
    return configured.replace(/\/+$/, '');
  }
  if (isProd) {
    throw new Error('VITE_SITE_URL is required for production SEO metadata generation.');
  }
  return 'https://preview.invalid';
}

function injectHeadMetadata(
  baseHtml: string,
  meta: RouteMeta,
  siteUrl: string,
  isProd: boolean,
): string {
  const canonicalUrl = `${siteUrl}${meta.routePath === '/' ? '/' : meta.routePath}`;
  const ogImageUrl = `${siteUrl}/og-image.png`;
  const robotsValue = !isProd || meta.noindex ? 'noindex, nofollow' : 'index, follow';

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlAttr(meta.title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?>/i,
      `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`,
    )
    .replace(
      /<meta\s+name="robots"[\s\S]*?>/i,
      `<meta name="robots" content="${robotsValue}" />`,
    );

  const extraTags = [
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
  ].join('\n    ');

  html = html.replace('</head>', `    ${extraTags}\n  </head>`);
  return html;
}

const deployEnv = process.env.DEPLOY_ENV?.trim() === 'production' ? 'production' : 'preview';
const isProd = deployEnv === 'production';
const siteUrl = getSiteUrl(isProd);
const baseHtml = readFileSync(resolve(DIST_DIR, 'index.html'), 'utf8');

for (const route of ROUTES) {
  mkdirSync(dirname(route.outFile), { recursive: true });
  const updated = injectHeadMetadata(baseHtml, route, siteUrl, isProd);
  writeFileSync(route.outFile, updated, 'utf8');
}

const robotsTxt = isProd
  ? `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
  : `User-agent: *\nDisallow: /\n`;

writeFileSync(resolve(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');

const indexableRoutes = ROUTES.filter((r) => !r.noindex);
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexableRoutes
  .map((r) => `  <url>\n    <loc>${escapeHtmlAttr(`${siteUrl}${r.routePath}`)}</loc>\n  </url>`)
  .join('\n')}
</urlset>
`;

writeFileSync(resolve(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
console.log(
  `[postbuild-seo] Generated static HTML metadata for ${ROUTES.length} routes, robots.txt, and sitemap.xml (DEPLOY_ENV=${deployEnv}).`,
);
