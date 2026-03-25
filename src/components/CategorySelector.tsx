import React from 'react';
import { useTranslation } from 'react-i18next';
import { categories } from '../data/categories';
import type { Category, Language } from '../types';

interface Props {
  language: Language;
  selected: string[];
  onChange: (path: string[]) => void;
}

function findChildren(cats: Category[], id: string): Category[] | undefined {
  for (const c of cats) {
    if (c.id === id) return c.children;
    if (c.children) {
      const found = findChildren(c.children, id);
      if (found !== undefined) return found;
    }
  }
}

export const CategorySelector: React.FC<Props> = ({ language, selected, onChange }) => {
  const { t } = useTranslation();

  const levels = [categories];
  for (let i = 0; i < selected.length; i++) {
    const children = findChildren(categories, selected[i]);
    if (children && children.length > 0) {
      levels.push(children);
    } else {
      break;
    }
  }

  return (
    <div className="category-selector">
      <label className="field-label">{t('selectCategory')}</label>
      <div className="category-selects">
        {levels.map((items, depth) => (
          <select
            key={depth}
            value={selected[depth] ?? ''}
            onChange={(e) => {
              const newPath = selected.slice(0, depth);
              if (e.target.value) newPath.push(e.target.value);
              onChange(newPath);
            }}
            className="select-box"
          >
            <option value="">-- {t('all')} --</option>
            {items.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label[language]}
              </option>
            ))}
          </select>
        ))}
      </div>
    </div>
  );
};
