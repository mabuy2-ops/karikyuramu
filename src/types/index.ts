export type Language = 'ja' | 'en' | 'zh' | 'ko';
export type Level = 'elementary' | 'middle' | 'high' | 'adult';

export interface Category {
  id: string;
  label: { ja: string; en: string; zh: string; ko: string };
  children?: Category[];
}

export interface WikipediaResult {
  title: string;
  extract: string;
  url: string;
  thumbnail?: string;
}

export interface CurriculumSection {
  id: string;
  title: string;
  content: string;
  timeMinutes?: number;
}

export interface Curriculum {
  id: string;
  title: string;
  level: Level;
  language: Language;
  categoryPath: string[];
  keywords: string[];
  sections: CurriculumSection[];
  wikiSources: WikipediaResult[];
  positiveHints: string[];
  createdAt: string;
  updatedAt: string;
}
