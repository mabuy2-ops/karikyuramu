import React from 'react';
import type { Curriculum } from '../types';

interface Props {
  curriculum: Curriculum;
}

export const PrintableView = React.forwardRef<HTMLDivElement, Props>(({ curriculum }, ref) => {
  const totalTime = curriculum.sections.reduce((sum, s) => sum + (s.timeMinutes ?? 0), 0);

  return (
    <div ref={ref} className="printable">
      <div className="print-header">
        <h1 className="print-title">{curriculum.title || '（タイトル未設定）'}</h1>
        <div className="print-meta">
          <span>レベル: {curriculum.level}</span>
          <span> ／ </span>
          <span>分野: {curriculum.categoryPath.join(' > ')}</span>
          <span> ／ </span>
          <span>合計時間: {totalTime}分</span>
        </div>
        {curriculum.keywords.length > 0 && (
          <div className="print-keywords">
            キーワード: {curriculum.keywords.join('、')}
          </div>
        )}
      </div>

      {curriculum.sections.map((section, idx) => (
        <div key={section.id} className="print-section">
          <h2 className="print-section-title">
            {idx + 1}. {section.title}
            {section.timeMinutes ? (
              <span className="print-time">（{section.timeMinutes}分）</span>
            ) : null}
          </h2>
          <div className="print-content" style={{ whiteSpace: 'pre-wrap' }}>
            {section.content}
          </div>
        </div>
      ))}

      {curriculum.positiveHints.length > 0 && (
        <div className="print-section">
          <h2 className="print-section-title">💡 ワクワクポイント・現代への繋がり</h2>
          <ul className="print-hints">
            {curriculum.positiveHints.map((hint, i) => (
              <li key={i}>{hint}</li>
            ))}
          </ul>
        </div>
      )}

      {curriculum.wikiSources.length > 0 && (
        <div className="print-section print-sources">
          <h2 className="print-section-title">参考資料（Wikipedia）</h2>
          <ul>
            {curriculum.wikiSources.map((s) => (
              <li key={s.url}>
                {s.title} — {s.url}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="print-footer">
        作成日: {new Date(curriculum.createdAt).toLocaleDateString('ja-JP')}
        更新日: {new Date(curriculum.updatedAt).toLocaleDateString('ja-JP')}
      </div>
    </div>
  );
});

PrintableView.displayName = 'PrintableView';
