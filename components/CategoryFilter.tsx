'use client';

import { CATEGORIES } from '@/lib/types';
import type { Category } from '@/lib/types';
import { getCategoryIcon } from '@/lib/utils';

interface Props {
  selected: Category | null;
  onChange: (cat: Category | null) => void;
  counts: Partial<Record<Category, number>>;
}

export default function CategoryFilter({ selected, onChange, counts }: Props) {
  return (
    <div className="flex gap-2.5 overflow-x-auto pb-3 pt-1 scrollbar-none -mx-4 px-4 snap-x">
      <button
        onClick={() => onChange(null)}
        className={`snap-start flex-shrink-0 px-4 py-2 rounded-2xl text-xs font-bold transition-all duration-300 shadow-sm ${
          selected === null
            ? 'bg-slate-800 text-white shadow-slate-800/20 scale-105'
            : 'bg-white text-slate-500 border border-slate-200/60 hover:bg-slate-50'
        }`}
      >
        전체보기
      </button>
      {CATEGORIES.filter(c => (counts[c] ?? 0) > 0).map(cat => {
        const isSelected = selected === cat;
        return (
          <button
            key={cat}
            onClick={() => onChange(isSelected ? null : cat)}
            className={`snap-start flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold transition-all duration-300 shadow-sm ${
              isSelected
                ? 'bg-blue-600 text-white shadow-blue-600/30 scale-105 ring-2 ring-blue-600 ring-offset-1 ring-offset-transparent'
                : 'bg-white text-slate-600 border border-slate-200/60 hover:bg-slate-50'
            }`}
          >
            <span className={isSelected ? 'scale-110 drop-shadow-md' : 'opacity-80'}>{getCategoryIcon(cat)}</span>
            <span>{cat}</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-400'}`}>
              {counts[cat]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
