import type { Language, WikipediaResult } from '../types';

const WIKI_LANG_MAP: Record<Language, string> = {
  ja: 'ja',
  en: 'en',
  zh: 'zh',
  ko: 'ko',
};

export async function searchWikipedia(
  keyword: string,
  language: Language
): Promise<WikipediaResult[]> {
  const lang = WIKI_LANG_MAP[language];
  const searchUrl = `https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(keyword)}&srlimit=8&format=json&origin=*`;

  const searchRes = await fetch(searchUrl);
  const searchData = await searchRes.json();
  const hits: { pageid: number; title: string }[] = searchData?.query?.search ?? [];

  if (hits.length === 0) return [];

  const pageIds = hits.map((h) => h.pageid).join('|');
  const summaryUrl = `https://${lang}.wikipedia.org/w/api.php?action=query&pageids=${pageIds}&prop=extracts|pageimages&exintro=true&exchars=600&piprop=thumbnail&pithumbsize=200&format=json&origin=*`;

  const summaryRes = await fetch(summaryUrl);
  const summaryData = await summaryRes.json();
  const pages = summaryData?.query?.pages ?? {};

  return Object.values(pages).map((page: any) => ({
    title: page.title,
    extract: page.extract?.replace(/<[^>]*>/g, '').trim() ?? '',
    url: `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(page.title)}`,
    thumbnail: page.thumbnail?.source,
  }));
}
