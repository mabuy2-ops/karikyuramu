import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './i18n';
import type { Language, Level, Curriculum, WikipediaResult } from './types';
import type { TokenUsage } from './utils/claude';
import { calcCost } from './utils/claude';
import { CategorySelector } from './components/CategorySelector';
import { WikipediaPanel } from './components/WikipediaPanel';
import { CurriculumEditor } from './components/CurriculumEditor';
import { saveCurriculumAsJSON, loadCurriculumFromJSON } from './utils/storage';
import './App.css';

const DEFAULT_SECTIONS = [
  { id: 'toc', title: '目次', content: '', timeMinutes: 2 },
  { id: 'objectives', title: '学習目標', content: '', timeMinutes: 5 },
  { id: 'overview', title: '概要', content: '', timeMinutes: 8 },
  { id: 'content', title: '詳細内容', content: '', timeMinutes: 30 },
  { id: 'outlook', title: '今後の展望・将来への活用', content: '', timeMinutes: 10 },
  { id: 'positive', title: 'ワクワクポイント・現代への繋がり', content: '', timeMinutes: 5 },
];

function createNewCurriculum(language: Language, level: Level): Curriculum {
  const now = new Date().toISOString();
  return {
    id: `curriculum-${Date.now()}`,
    title: '',
    level,
    language,
    categoryPath: [],
    keywords: [],
    sections: DEFAULT_SECTIONS.map((s) => ({ ...s })),
    wikiSources: [],
    positiveHints: [],
    createdAt: now,
    updatedAt: now,
  };
}

export default function App() {
  const { t, i18n } = useTranslation();
  const [language, setLanguage] = useState<Language>('ja');
  const [level, setLevel] = useState<Level>('high');
  const [categoryPath, setCategoryPath] = useState<string[]>([]);
  const [curriculum, setCurriculum] = useState<Curriculum>(() =>
    createNewCurriculum('ja', 'high')
  );
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved'>('idle');
  const [sessionUsage, setSessionUsage] = useState<TokenUsage>({ inputTokens: 0, outputTokens: 0 });

  const addUsage = (usage: TokenUsage) => {
    setSessionUsage((prev) => ({
      inputTokens: prev.inputTokens + usage.inputTokens,
      outputTokens: prev.outputTokens + usage.outputTokens,
    }));
  };

  const totalCostUSD = calcCost(sessionUsage);
  const totalTokens = sessionUsage.inputTokens + sessionUsage.outputTokens;

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    i18n.changeLanguage(lang);
    setCurriculum((prev) => ({ ...prev, language: lang }));
  };

  const handleCategoryChange = (path: string[]) => {
    setCategoryPath(path);
    setCurriculum((prev) => ({ ...prev, categoryPath: path }));
  };

  const handleLevelChange = (l: Level) => {
    setLevel(l);
    setCurriculum((prev) => ({ ...prev, level: l }));
  };

  const handleAddSource = (result: WikipediaResult) => {
    setCurriculum((prev) => ({
      ...prev,
      wikiSources: [...prev.wikiSources, result],
      keywords: prev.keywords.includes(result.title)
        ? prev.keywords
        : [...prev.keywords, result.title],
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleSave = () => {
    saveCurriculumAsJSON(curriculum);
    setSaveStatus('saved');
    setTimeout(() => setSaveStatus('idle'), 2000);
  };

  const handleLoad = async () => {
    try {
      const loaded = await loadCurriculumFromJSON();
      setCurriculum(loaded);
      setLanguage(loaded.language);
      i18n.changeLanguage(loaded.language);
      setLevel(loaded.level);
      setCategoryPath(loaded.categoryPath);
    } catch {
      alert('読み込みに失敗しました');
    }
  };

  const handleNew = () => {
    if (window.confirm('現在の内容を破棄して新規作成しますか？')) {
      setCurriculum(createNewCurriculum(language, level));
      setCategoryPath([]);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">📜 {t('appTitle')}</h1>

        {/* Token usage display */}
        <div className="token-usage">
          <span className="token-label">🤖 AI使用量</span>
          <span className="token-count">{totalTokens.toLocaleString()} tokens</span>
          <span className="token-cost">${totalCostUSD.toFixed(4)}</span>
          <a
            href="https://console.anthropic.com/settings/cost"
            target="_blank"
            rel="noreferrer"
            className="btn btn-console"
          >
            Console →
          </a>
        </div>

        <div className="header-actions">
          <select
            className="select-box select-lang"
            value={language}
            onChange={(e) => changeLanguage(e.target.value as Language)}
          >
            {(['ja', 'en', 'zh', 'ko'] as Language[]).map((lang) => (
              <option key={lang} value={lang}>
                {t(`languages.${lang}`)}
              </option>
            ))}
          </select>
          <button className="btn btn-secondary" onClick={handleNew}>
            ＋ {t('newCurriculum')}
          </button>
          <button className="btn btn-secondary" onClick={handleLoad}>
            📂 {t('loadJSON')}
          </button>
          <button className="btn btn-primary" onClick={handleSave}>
            💾 {t('saveJSON')}
            {saveStatus === 'saved' && <span className="saved-badge"> ✅</span>}
          </button>
        </div>
      </header>

      <div className="app-body">
        <aside className="left-panel">
          <div className="field-group">
            <label className="field-label">{t('selectLevel')}</label>
            <div className="level-buttons">
              {(['elementary', 'middle', 'high', 'adult'] as Level[]).map((l) => (
                <button
                  key={l}
                  className={`btn level-btn ${level === l ? 'active' : ''}`}
                  onClick={() => handleLevelChange(l)}
                >
                  {t(`levels.${l}`)}
                </button>
              ))}
            </div>
          </div>

          <CategorySelector
            language={language}
            selected={categoryPath}
            onChange={handleCategoryChange}
          />

          <div className="field-group">
            <label className="field-label">🔍 Wikipedia {t('search')}</label>
            <WikipediaPanel
              language={language}
              addedUrls={curriculum.wikiSources.map((s) => s.url)}
              onAdd={handleAddSource}
              onAddAll={(results) => results.forEach(handleAddSource)}
            />
          </div>
        </aside>

        <main className="main-panel">
          <CurriculumEditor
            curriculum={curriculum}
            onChange={setCurriculum}
            onUsage={addUsage}
          />
        </main>
      </div>
    </div>
  );
}
