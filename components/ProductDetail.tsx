'use client';

import type { Product, MaintenanceTask } from '@/lib/types';
import {
  getCategoryIcon, getTaskTypeIcon, getTaskTypeLabel,
  getStatusColors, getDueStatus, getDaysUntilDue, getStatusLabel,
  formatDate
} from '@/lib/utils';
import { useProductStore } from '@/lib/store/useProductStore';

interface Props {
  product: Product;
  onEdit: () => void;
  onDelete: () => void;
  onBack: () => void;
}

export default function ProductDetail({ product, onEdit, onDelete, onBack }: Props) {
  const { markTaskDone } = useProductStore();

  const handleDelete = () => {
    if (confirm(`"${product.name}"을(를) 삭제하시겠습니까? 삭제된 데이터는 복구할 수 없습니다.`)) {
      onDelete();
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex items-center justify-between sticky top-0 z-10 bg-white/80 backdrop-blur-xl py-4 border-b border-slate-100 mb-2">
        <button onClick={onBack} className="text-slate-400 hover:text-slate-700 text-sm font-bold flex items-center gap-1 transition-colors">
          <span>←</span> 목록
        </button>
        <h2 className="font-black text-slate-800 text-lg tracking-tight flex-1 text-center truncate px-4">
          {product.name}
        </h2>
        <button onClick={onEdit} className="text-[11px] font-extrabold text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors">
          수정
        </button>
      </div>

      {/* Main Info Card */}
      <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-white/60 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <div className="flex flex-col items-center gap-4 mb-6">
          <div className="text-5xl w-20 h-20 flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl shadow-inner border border-white">
            {getCategoryIcon(product.category)}
          </div>
          <div className="text-center">
            <span className="text-[10px] font-extrabold text-indigo-500 bg-indigo-50 px-2.5 py-1 rounded-full mb-2 inline-block uppercase tracking-wider">
              {product.category}
            </span>
            <p className="font-black text-2xl text-slate-800 tracking-tight">{product.name}</p>
            <p className="text-sm text-slate-500 font-medium mt-1">
              {product.brand} {product.modelName && <span className="opacity-60">· {product.modelName}</span>}
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
          <div className="bg-slate-50/50 rounded-2xl p-3 border border-slate-100">
            <dt className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider mb-1">설치 위치</dt>
            <dd className="text-sm text-slate-700 font-bold">{product.location || '-'}</dd>
          </div>
          <div className="bg-slate-50/50 rounded-2xl p-3 border border-slate-100">
            <dt className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider mb-1">구매일</dt>
            <dd className="text-sm text-slate-700 font-bold">{product.purchaseDate ? formatDate(product.purchaseDate) : '-'}</dd>
          </div>
        </div>
      </div>

      {/* Manual & Support */}
      <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-white/60 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-4">
        <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
          <span className="text-blue-500">■</span> 설명서 & 고객센터
        </h3>
        
        <div className="space-y-3">
          {product.manualUrl || product.manualFileName ? (
            <div className="flex items-center gap-3 bg-blue-50/50 p-3.5 rounded-2xl border border-blue-100/50">
              <span className="text-xl">📄</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-extrabold text-slate-500 mb-0.5">사용 설명서</p>
                {product.manualUrl ? (
                  <a href={product.manualUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-blue-600 hover:text-blue-700 underline underline-offset-2 truncate block">
                    {product.manualFileName || '웹에서 설명서 보기'}
                  </a>
                ) : (
                  <p className="text-sm font-bold text-slate-700 truncate">{product.manualFileName}</p>
                )}
              </div>
            </div>
          ) : null}

          {product.supportContact ? (
            <div className="flex items-center gap-3 bg-indigo-50/50 p-3.5 rounded-2xl border border-indigo-100/50">
              <span className="text-xl">📞</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-extrabold text-slate-500 mb-0.5">고객센터 (AS)</p>
                <a href={`tel:${product.supportContact}`} className="text-sm font-bold text-indigo-600 hover:text-indigo-700 underline underline-offset-2 block">
                  {product.supportContact}
                </a>
              </div>
            </div>
          ) : null}

          {(!product.manualUrl && !product.manualFileName && !product.supportContact) && (
            <p className="text-xs text-slate-400 font-medium text-center py-2">등록된 설명서나 연락처가 없습니다.</p>
          )}
        </div>

        {product.memo && (
          <div className="mt-4 bg-amber-50/50 rounded-2xl p-4 border border-amber-100/50">
            <p className="text-[10px] text-amber-600 font-extrabold uppercase tracking-wider mb-1">메모</p>
            <p className="text-sm text-slate-700 font-medium whitespace-pre-wrap leading-relaxed">{product.memo}</p>
          </div>
        )}
      </div>

      {/* Maintenance Tasks */}
      <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-white/60 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
            <span className="text-teal-500">■</span> 관리 항목
          </h3>
          <span className="text-xs font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{product.maintenanceTasks.length}</span>
        </div>
        
        {product.maintenanceTasks.length === 0 ? (
          <div className="text-center py-6 border-2 border-dashed border-slate-100 rounded-2xl">
            <p className="text-xs text-slate-400 font-medium">등록된 관리 항목이 없습니다.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {product.maintenanceTasks.map(task => (
              <TaskRow key={task.id} task={task} onMarkDone={() => markTaskDone(product.id, task.id)} />
            ))}
          </div>
        )}
      </div>

      {/* Delete Button */}
      <button 
        onClick={handleDelete}
        className="w-full py-4 text-sm font-extrabold text-red-500 hover:text-white bg-white hover:bg-red-500 border border-red-100 hover:border-red-500 rounded-2xl transition-all shadow-sm active:scale-95"
      >
        제품 삭제하기
      </button>
    </div>
  );
}

function TaskRow({ task, onMarkDone }: { task: MaintenanceTask; onMarkDone: () => void }) {
  const days = getDaysUntilDue(task.nextDueDate);
  const status = task.nextDueDate ? getDueStatus(days) : null;
  const colors = status ? getStatusColors(status) : null;

  return (
    <div className="flex items-start gap-4 border border-slate-100 rounded-2xl p-4 bg-white/50 hover:bg-white transition-colors group">
      <div className="text-2xl flex-shrink-0 mt-1 bg-slate-50 w-10 h-10 flex items-center justify-center rounded-xl shadow-inner group-hover:scale-110 transition-transform">
        {getTaskTypeIcon(task.type)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <p className="font-extrabold text-sm text-slate-800">{task.title}</p>
          <span className="text-[9px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full font-bold tracking-wider uppercase">
            {getTaskTypeLabel(task.type)} · {task.cycleDays}일 주기
          </span>
        </div>
        
        <p className="text-[11px] text-slate-500 font-medium mt-1">
          최근 관리: {formatDate(task.lastDoneDate)}
        </p>
        
        <div className="flex items-center justify-between mt-2">
          <div className="flex flex-col">
            {task.nextDueDate && (
              <span className="text-[10px] text-slate-400 font-semibold mb-0.5">예정: {formatDate(task.nextDueDate)}</span>
            )}
            {status && colors && (
              <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-2 py-1 rounded-lg ${colors.bg} ${colors.text} shadow-sm w-max`}>
                <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
                {getStatusLabel(status)}
              </span>
            )}
          </div>
          
          <button
            onClick={onMarkDone}
            className="flex-shrink-0 text-[11px] font-extrabold text-teal-600 bg-teal-50 border border-teal-100 hover:bg-teal-500 hover:text-white px-3 py-1.5 rounded-lg transition-all shadow-sm active:scale-90"
          >
            완료
          </button>
        </div>
      </div>
    </div>
  );
}
