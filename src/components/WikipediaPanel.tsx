import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Language, WikipediaResult } from '../types';
import { useWikipedia } from '../hooks/useWikipedia';

interface Props {
  language: Language;
  addedUrls: string[];
  onAdd: (result: WikipediaResult) => void;
  onAddAll?: (results: WikipediaResult[]) => void;
}

export const WikipediaPanel: React.FC<Props> = ({ language, addedUrls, onAdd, onAddAll }) => {
  const { t } = useTranslation();
  const [keyword, setKeyword] = useState('');
  const { results, loading, error, search } = useWikipedia();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    search(keyword, language);
  };

  return (
    <div className="wiki-panel">
      <form onSubmit={handleSearch} className="search-form">
        <input
          className="text-input"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder={t('keywordPlaceholder')}
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? t('searching') : t('search')}
        </button>
      </form>

      {error && <p className="error-text">{error}</p>}

      {results.length > 0 && (
        <div className="wiki-results">
          <div className="wiki-results-header">
            <h4 className="section-subtitle">{t('wikiResults')}（{results.length}件）</h4>
            {results.some((r) => !addedUrls.includes(r.url)) && (
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => onAddAll?.(results.filter((r) => !addedUrls.includes(r.url)))}
              >
                ✚ すべて追加
              </button>
            )}
          </div>
          {results.map((r) => {
            const isAdded = addedUrls.includes(r.url);
            return (
              <div key={r.url} className="wiki-card">
                <div className="wiki-card-header">
                  {r.thumbnail && (
                    <img src={r.thumbnail} alt={r.title} className="wiki-thumb" />
                  )}
                  <div className="wiki-card-info">
                    <a href={r.url} target="_blank" rel="noreferrer" className="wiki-title">
                      {r.title}
                    </a>
                    <p className="wiki-extract">{r.extract.slice(0, 200)}...</p>
                  </div>
                </div>
                <button
                  className={`btn ${isAdded ? 'btn-success' : 'btn-secondary'}`}
                  onClick={() => !isAdded && onAdd(r)}
                  disabled={isAdded}
                >
                  {isAdded ? t('added') : t('addToSource')}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
