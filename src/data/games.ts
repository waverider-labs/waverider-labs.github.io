import siteData from './site-data.json';
import type { Lang } from '../i18n/ui';

export interface FaqItem {
  q: string;
  a: string;
}

export interface GameEntry {
  slug: string;
  name: string;
  category: string;
  source_url: string;
  game_embed_url: string;
  thumbnail_url: string;
  title_en: string;
  description_en: string;
  controls_en: string[][];
  faq_en: FaqItem[];
  title_es: string;
  description_es: string;
  controls_es: string[][];
  faq_es: FaqItem[];
}

const CATEGORY_ES: Record<string, string> = {
  'Racing & Road': 'Carreras y Conducción',
  'Slope & Runner': 'Pendientes y Runner',
  'Clicker & Idle': 'Clicker e Idle',
  'Physics & Ragdoll': 'Física y Ragdoll',
  Sports: 'Deportes',
  'Action & Horror': 'Acción y Terror',
  'Puzzle & Arcade': 'Puzles y Arcade',
};

export function localizeCategory(category: string, lang: Lang): string {
  if (lang === 'es') return CATEGORY_ES[category] || category;
  return category;
}

export const MAIN_GAME: GameEntry = {
  slug: siteData.slug,
  name: siteData.name,
  category: siteData.category,
  source_url: siteData.source_url,
  game_embed_url: siteData.game_embed_url,
  thumbnail_url: siteData.thumbnail_url,
  title_en: siteData.title_en,
  description_en: siteData.description_en,
  controls_en: siteData.controls_en,
  faq_en: siteData.faq_en as FaqItem[],
  title_es: siteData.title_es,
  description_es: siteData.description_es,
  controls_es: siteData.controls_es,
  faq_es: siteData.faq_es as FaqItem[],
};

export const SIMILAR_GAMES: GameEntry[] = (siteData.similar_games || []) as unknown as GameEntry[];

export function getLocalizedGame(game: GameEntry, lang: Lang) {
  return {
    title: lang === 'es' ? game.title_es : game.title_en,
    description: lang === 'es' ? game.description_es : game.description_en,
    controls: lang === 'es' ? game.controls_es : game.controls_en,
    faq: lang === 'es' ? game.faq_es : game.faq_en,
    badge: localizeCategory(game.category, lang),
  };
}
