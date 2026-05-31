'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CATEGORIES, TASK_TYPES } from '@/lib/types';
import type { Product, MaintenanceTask, Category, TaskType } from '@/lib/types';
import { newId, computeNextDueDate, getTaskTypeLabel } from '@/lib/utils';
import { useProductStore } from '@/lib/store/useProductStore';

interface Props {
  initial?: Product;
}

function emptyTask(productId: string): MaintenanceTask {
  return { id: newId(), productId, title: '', type: 'cleaning', cycleDays: 30, lastDoneDate: null, nextDueDate: null, memo: '' };
}

function emptyProduct(): Product {
  const id = newId();
  const now = new Date().toISOString();
  return { id, name: '', brand: '', modelName: '', category: '기타', purchaseDate: '', location: '', manualUrl: '', manualFileName: '', supportContact: '', memo: '', maintenanceTasks: [], createdAt: now, updatedAt: now };
}

export default function ProductForm({ initial }: Props) {
  const router = useRouter();
  const { addProduct, updateProduct } = useProductStore();
  const [form, setForm] = useState<Product>(initial ?? emptyProduct());

  const set = <K extends keyof Product>(k: K, v: Product[K]) =>
    setForm(f => ({ ...f, [k]: v, updatedAt: new Date().toISOString() }));

  const addTask = () => set('maintenanceTasks', [...form.maintenanceTasks, emptyTask(form.id)]);

  const updateTask = (idx: number, partial: Partial<MaintenanceTask>) => {
    const tasks = form.maintenanceTasks.map((t, i) => {
      if (i !== idx) return t;
      const updated = { ...t, ...partial };
      updated.nextDueDate = computeNextDueDate(updated.lastDoneDate, updated.cycleDays);
      return updated;
    });
    set('maintenanceTasks', tasks);
  };

  const removeTask = (idx: number) =>
    set('maintenanceTasks', form.maintenanceTasks.filter((_, i) => i !== idx));

  const handleSubmit = () => {
    if (!form.name.trim()) return alert('제품명을 입력해 주세요.');
    const updatedForm = { ...form, updatedAt: new Date().toISOString() };
    
    if (initial) updateProduct(updatedForm);
    else addProduct(updatedForm);
    
    router.push('/');
  };

  const inputCls = 'w-full bg-slate-50/50 border border-slate-200/60 rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-slate-400';
  const labelCls = 'text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5 block ml-1';

  return (
    <div className="space-y-6 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between sticky top-0 z-10 bg-white/80 backdrop-blur-xl py-4 border-b border-slate-100 mb-2">
        <button onClick={() => router.back()} className="text-slate-400 hover:text-slate-700 text-sm font-bold flex items-center gap-1 transition-colors">
          <span>←</span> 뒤로
        </button>
        <h2 className="font-black text-slate-800 text-lg tracking-tight">{initial ? '제품 수정' : '새 제품 등록'}</h2>
        <button onClick={handleSubmit} className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-sm font-bold rounded-xl shadow-md shadow-blue-500/20 transition-all active:scale-95">
          저장
        </button>
      </div>

      <section className="bg-white/70 backdrop-blur-md rounded-3xl border border-white/60 p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-4">
        <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
          <span className="text-blue-500">■</span> 기본 정보
        </h3>
        <div>
          <label className={labelCls}>제품명 <span className="text-red-500">*</span></label>
          <input className={inputCls} value={form.name} onChange={e => set('name', e.target.value)} placeholder="예: 거실 에어컨" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>브랜드</label>
            <input className={inputCls} value={form.brand} onChange={e => set('brand', e.target.value)} placeholder="LG전자" />
          </div>
          <div>
            <label className={labelCls}>모델명</label>
            <input className={inputCls} value={form.modelName} onChange={e => set('modelName', e.target.value)} placeholder="LW-Q23WHXA" />
          </div>
        </div>
        <div>
          <label className={labelCls}>카테고리</label>
          <select className={inputCls} value={form.category} onChange={e => set('category', e.target.value as Category)}>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>구매일</label>
            <input type="date" className={inputCls} value={form.purchaseDate} onChange={e => set('purchaseDate', e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>설치 위치</label>
            <input className={inputCls} value={form.location} onChange={e => set('location', e.target.value)} placeholder="거실" />
          </div>
        </div>
      </section>

      <section className="bg-white/70 backdrop-blur-md rounded-3xl border border-white/60 p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-4">
        <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
          <span className="text-blue-500">■</span> 설명서 & AS
        </h3>
        <div>
          <label className={labelCls}>설명서 링크</label>
          <input className={inputCls} value={form.manualUrl} onChange={e => set('manualUrl', e.target.value)} placeholder="https://..." />
        </div>
        <div>
          <label className={labelCls}>설명서 파일명</label>
          <input className={inputCls} value={form.manualFileName} onChange={e => set('manualFileName', e.target.value)} placeholder="설명서.pdf" />
        </div>
        <div>
          <label className={labelCls}>AS 연락처</label>
          <input className={inputCls} value={form.supportContact} onChange={e => set('supportContact', e.target.value)} placeholder="1544-0000" />
        </div>
        <div>
          <label className={labelCls}>메모</label>
          <textarea className={`${inputCls} h-24 resize-none`} value={form.memo} onChange={e => set('memo', e.target.value)} placeholder="참고 사항을 자유롭게 입력하세요" />
        </div>
      </section>

      <section className="bg-white/70 backdrop-blur-md rounded-3xl border border-white/60 p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
            <span className="text-teal-500">■</span> 관리 항목
          </h3>
          <button onClick={addTask} className="text-[11px] px-3 py-1.5 bg-teal-50 text-teal-600 font-extrabold rounded-lg hover:bg-teal-100 transition-colors">
            + 추가하기
          </button>
        </div>

        {form.maintenanceTasks.length === 0 && (
          <div className="py-6 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
            <p className="text-xs text-slate-500 font-medium">관리 항목을 추가하면<br/>다음 예정일을 자동으로 계산해 드려요.</p>
          </div>
        )}

        <div className="space-y-3">
          {form.maintenanceTasks.map((task, idx) => (
            <div key={task.id} className="border border-slate-100 rounded-2xl p-4 space-y-3 bg-gradient-to-b from-white to-slate-50/50 shadow-sm relative group animate-in fade-in slide-in-from-top-2">
              <button 
                onClick={() => removeTask(idx)} 
                className="absolute -top-2 -right-2 w-7 h-7 bg-white border border-slate-200 text-slate-400 hover:text-red-500 hover:border-red-200 rounded-full flex items-center justify-center font-bold shadow-sm transition-all"
                title="삭제"
              >
                ×
              </button>
              
              <div>
                <input
                  className={inputCls}
                  value={task.title}
                  onChange={e => updateTask(idx, { title: e.target.value })}
                  placeholder="항목명 (예: 필터 교체)"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>유형</label>
                  <select
                    className={inputCls}
                    value={task.type}
                    onChange={e => updateTask(idx, { type: e.target.value as TaskType })}
                  >
                    {TASK_TYPES.map(t => <option key={t} value={t}>{getTaskTypeLabel(t)}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>주기 (일)</label>
                  <input
                    type="number"
                    className={inputCls}
                    value={task.cycleDays}
                    onChange={e => updateTask(idx, { cycleDays: parseInt(e.target.value) || 0 })}
                    min={1}
                  />
                </div>
              </div>
              <div>
                <label className={labelCls}>최근 관리일</label>
                <input
                  type="date"
                  className={inputCls}
                  value={task.lastDoneDate ?? ''}
                  onChange={e => updateTask(idx, { lastDoneDate: e.target.value || null })}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
