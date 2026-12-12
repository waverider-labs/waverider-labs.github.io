import siteData from '../data/site-data.json';

export const BASE_PATH: string = siteData.base_path || '/';
export const SITE_ORIGIN: string = siteData.site_origin || 'https://example.github.io';

export const SITE = {
  name: siteData.name,
  slug: siteData.slug,
  category: siteData.category,
  tagline: siteData.title_en,
  description: siteData.description_en,
  locale: 'en_US',
  localeEs: 'es_ES',
  sourceUrl: siteData.source_url,
  thumbnailUrl: siteData.thumbnail_url,
  themeColor: '#0b1020',
} as const;

export const GAME_SRC: string = siteData.game_embed_url;

export const ADS = {
  client: siteData.ad_client || '',
  bannerSlot: siteData.ad_slot_banner || '',
  sidebarSlot: siteData.ad_slot_sidebar || '',
} as const;

export const GOOGLE_SITE_VERIFICATION: string =
  (siteData as { google_site_verification?: string }).google_site_verification || '';

export const TRACKING = {
  src: (siteData as { tracking_src?: string }).tracking_src || '',
  websiteId: (siteData as { tracking_website_id?: string }).tracking_website_id || '',
} as const;

export function href(path = '/'): string {
  const [pathname, ...rest] = path.split(/(?=[?#])/);
  let p = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (!p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p)) p = `${p}/`;
  const withBase = BASE_PATH === '/' ? p : p === '/' ? `${BASE_PATH}/` : `${BASE_PATH}${p}`;
  return rest.length ? `${withBase}${rest.join('')}` : withBase;
}

export function asset(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  return BASE_PATH === '/' ? p : `${BASE_PATH}${p}`;
}

export function absolute(path = '/'): string {
  return new URL(href(path), SITE_ORIGIN).toString();
}

export function absoluteAsset(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return new URL(asset(path), SITE_ORIGIN).toString();
}
