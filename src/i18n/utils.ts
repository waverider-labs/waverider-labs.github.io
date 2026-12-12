import { BASE_PATH, href } from '../config/site';
import { ui, defaultLang, type Lang, type UIKey } from './ui';

export function stripBase(pathname: string): string {
  if (BASE_PATH === '/') return pathname;
  const stripped = pathname.startsWith(BASE_PATH) ? pathname.slice(BASE_PATH.length) : pathname;
  return stripped.startsWith('/') ? stripped : `/${stripped}`;
}

export function getLangFromUrl(url: URL): Lang {
  const [, first] = stripBase(url.pathname).split('/');
  if (first && first in ui) return first as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return (ui[lang] as Record<string, string>)?.[key] ?? ui[defaultLang][key];
  };
}

export function localizedHref(lang: Lang, path = '/'): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return href(p);
  return href(p === '/' ? '/es' : `/es${p}`);
}

export function currentPathWithoutLocale(url: URL): string {
  const path = stripBase(url.pathname).replace(/^\/(es)(?=\/|$)/, '');
  return path === '' ? '/' : path;
}

export function alternatesFor(url: URL): { lang: Lang; href: string }[] {
  const path = currentPathWithoutLocale(url);
  return (Object.keys(ui) as Lang[]).map((lang) => ({
    lang,
    href: localizedHref(lang, path),
  }));
}

export function hreflangCode(lang: Lang): string {
  return lang === 'es' ? 'es-ES' : 'en-US';
}
