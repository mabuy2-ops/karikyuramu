import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import type { Curriculum, CurriculumSection } from '../types';
import { useReactToPrint } from 'react-to-print';
import { PrintableView } from './PrintableView';

interface Props {
  curriculum: Curriculum;
  onChange: (updated: Curriculum) => void;
}

export const CurriculumEditor: React.FC<Props> = ({ curriculum, onChange }) => {
  const { t } = useTranslation();
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: curriculum.title || 'curriculum',
    pageStyle: `
      @page { size: A4; margin: 20mm; }
      body { font-family: 'Noto Sans JP', sans-serif; font-size: 11pt; }
    `,
  });

  const updateSection = (id: string, field: keyof CurriculumSection, value: string | number) => {
    onChange({
      ...curriculum,
      sections: curriculum.sections.map((s) =>
        s.id === id ? { ...s, [field]: value } : s
      ),
      updatedAt: new Date().toISOString(),
    });
  };

  const deleteSection = (id: string) => {
    onChange({
      ...curriculum,
      sections: curriculum.sections.filter((s) => s.id !== id),
      updatedAt: new Date().toISOString(),
    });
  };

  const addSection = () => {
    const newSection: CurriculumSection = {
      id: `section-${Date.now()}`,
      title: '新しいセクション',
      content: '',
      timeMinutes: 5,
    };
    onChange({
      ...curriculum,
      sections: [...curriculum.sections, newSection],
      updatedAt: new Date().toISOString(),
    });
  };

  const addHint = () => {
    onChange({
      ...curriculum,
      positiveHints: [...curriculum.positiveHints, ''],
      updatedAt: new Date().toISOString(),
    });
  };

  const updateHint = (index: number, value: string) => {
    const hints = [...curriculum.positiveHints];
    hints[index] = value;
    onChange({ ...curriculum, positiveHints: hints, updatedAt: new Date().toISOString() });
  };

  const removeHint = (index: number) => {
    onChange({
      ...curriculum,
      positiveHints: curriculum.positiveHints.filter((_, i) => i !== index),
      updatedAt: new Date().toISOString(),
    });
  };

  const totalTime = curriculum.sections.reduce((sum, s) => sum + (s.timeMinutes ?? 0), 0);

  return (
    <div className="curriculum-editor">
      {/* Title */}
      <div className="field-group">
        <label className="field-label">{t('curriculumTitle')}</label>
        <input
          className="text-input title-input"
          value={curriculum.title}
          onChange={(e) =>
            onChange({ ...curriculum, title: e.target.value, updatedAt: new Date().toISOString() })
          }
          placeholder={t('curriculumTitle')}
        />
      </div>

      {/* Total time */}
      <div className="time-summary">
        <span className="badge">{t('lesson60')}</span>
        <span className={`total-time ${totalTime > 60 ? 'over-time' : totalTime === 60 ? 'exact-time' : ''}`}>
          {t('totalTime')}: {totalTime}{t('minutes')} {totalTime > 60 ? '⚠️ 60分超過' : totalTime === 60 ? '✅' : ''}
        </span>
      </div>

      {/* Sections */}
      <div className="sections-list">
        {curriculum.sections.map((section, idx) => (
          <div key={section.id} className="section-block">
            <div className="section-header">
              <span className="section-num">{idx + 1}</span>
              <input
                className="text-input section-title-input"
                value={section.title}
                onChange={(e) => updateSection(section.id, 'title', e.target.value)}
              />
              <div className="time-field">
                <input
                  type="number"
                  className="time-input"
                  value={section.timeMinutes ?? 0}
                  min={0}
                  max={60}
                  onChange={(e) => updateSection(section.id, 'timeMinutes', Number(e.target.value))}
                />
                <span className="time-unit">{t('minutes')}</span>
              </div>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteSection(section.id)}
              >
                ✕
              </button>
            </div>
            <textarea
              className="content-textarea"
              value={section.content}
              onChange={(e) => updateSection(section.id, 'content', e.target.value)}
              placeholder={t('editContent')}
              rows={6}
            />
          </div>
        ))}
      </div>

      <button className="btn btn-secondary" onClick={addSection}>
        + {t('addSection')}
      </button>

      {/* Positive Hints */}
      <div className="hints-block">
        <h4 className="section-subtitle">💡 {t('positiveHint')}</h4>
        {curriculum.positiveHints.map((hint, i) => (
          <div key={i} className="hint-row">
            <textarea
              className="content-textarea hint-textarea"
              value={hint}
              onChange={(e) => updateHint(i, e.target.value)}
              placeholder={t('hintPlaceholder')}
              rows={2}
            />
            <button className="btn btn-danger btn-sm" onClick={() => removeHint(i)}>✕</button>
          </div>
        ))}
        <button className="btn btn-secondary" onClick={addHint}>
          + {t('addHint')}
        </button>
      </div>

      {/* Sources */}
      <div className="sources-block">
        <h4 className="section-subtitle">📚 {t('sourcesLabel')}</h4>
        {curriculum.wikiSources.length === 0 ? (
          <p className="muted-text">{t('noSources')}</p>
        ) : (
          <ul className="sources-list">
            {curriculum.wikiSources.map((s) => (
              <li key={s.url} className="source-item">
                <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a>
                <button
                  className="btn btn-danger btn-xs"
                  onClick={() =>
                    onChange({
                      ...curriculum,
                      wikiSources: curriculum.wikiSources.filter((ws) => ws.url !== s.url),
                    })
                  }
                >✕</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Print target (hidden) */}
      <div style={{ display: 'none' }}>
        <PrintableView ref={printRef} curriculum={curriculum} />
      </div>

      {/* PDF button */}
      <div className="action-row">
        <button className="btn btn-primary" onClick={() => handlePrint()}>
          🖨️ {t('exportPDF')}
        </button>
      </div>
    </div>
  );
};
