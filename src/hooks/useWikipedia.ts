import { useState, useCallback } from 'react';
import type { Language, WikipediaResult } from '../types';
import { searchWikipedia } from '../utils/wikipedia';

export function useWikipedia() {
  const [results, setResults] = useState<WikipediaResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(async (keyword: string, language: Language) => {
    if (!keyword.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await searchWikipedia(keyword, language);
      setResults(data);
    } catch (e) {
      setError('検索に失敗しました。');
    } finally {
      setLoading(false);
    }
  }, []);

  const clear = useCallback(() => setResults([]), []);

  return { results, loading, error, search, clear };
}
