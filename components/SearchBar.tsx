'use client';

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-transform group-focus-within:scale-110 group-focus-within:text-blue-500">
        <span className="text-slate-400 text-sm">🔍</span>
      </div>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="어떤 제품을 찾으시나요?"
        className="w-full pl-11 pr-10 py-3.5 bg-white/70 backdrop-blur-md border border-white/60 rounded-2xl text-sm font-semibold text-slate-700 shadow-[0_4px_20px_rgb(0,0,0,0.03)] focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white transition-all placeholder:text-slate-400 placeholder:font-medium"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-300 hover:text-slate-500 transition-colors"
        >
          <div className="w-5 h-5 bg-slate-100 rounded-full flex items-center justify-center font-bold text-xs">
            ×
          </div>
        </button>
      )}
    </div>
  );
}
