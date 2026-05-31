import type { Product } from '@/lib/types';
import { getCategoryIcon, getNextDueSummary, getStatusColors } from '@/lib/utils';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const due = getNextDueSummary(product.maintenanceTasks);
  const colors = due ? getStatusColors(due.status) : null;

  return (
    <div className="w-full text-left bg-white/70 backdrop-blur-md rounded-3xl border border-white/60 p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:bg-white/90 transition-all duration-300 group">
      <div className="flex items-start gap-4">
        <div className="text-3xl flex-shrink-0 w-12 h-12 flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl shadow-inner group-hover:scale-110 transition-transform duration-300">
          {getCategoryIcon(product.category)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-extrabold text-slate-800 text-base leading-tight tracking-tight group-hover:text-blue-600 transition-colors">
                {product.name}
              </p>
              <p className="text-xs text-slate-500 font-medium mt-1 truncate">
                {product.brand} {product.modelName && <span className="opacity-60">· {product.modelName}</span>}
              </p>
            </div>
            <span className="flex-shrink-0 text-[10px] font-bold px-2.5 py-1 bg-slate-100/80 text-slate-500 rounded-xl whitespace-nowrap">
              {product.category}
            </span>
          </div>

          {product.location && (
            <p className="text-xs text-slate-400 font-medium mt-1.5 flex items-center gap-1">
              <span className="opacity-80">📍</span> {product.location}
            </p>
          )}

          <div className="mt-4 flex items-center justify-between">
            {due && colors ? (
              <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl ${colors.bg} ${colors.text} shadow-sm`}>
                <span className={`w-2 h-2 rounded-full ${colors.dot} animate-pulse`} />
                {due.label}
              </span>
            ) : (
              <span className="text-xs font-medium text-slate-400 bg-slate-50/50 px-3 py-1.5 rounded-xl">관리 일정 없음</span>
            )}
            
            {product.maintenanceTasks.length > 0 && (
              <p className="text-xs font-bold text-slate-400">
                {product.maintenanceTasks.length}개의 항목
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
