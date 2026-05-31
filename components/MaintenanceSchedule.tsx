'use client';

import type { Product, TaskWithStatus } from '@/lib/types';
import { getAllTasksWithStatus, getStatusColors, getStatusLabel, getTaskTypeIcon, formatDate } from '@/lib/utils';

interface Props {
  products: Product[];
  onMarkDone: (productId: string, taskId: string) => void;
}

export default function MaintenanceSchedule({ products, onMarkDone }: Props) {
  const all = getAllTasksWithStatus(products);
  const overdue = all.filter(t => t.status === 'overdue');
  const soon = all.filter(t => t.status === 'soon');
  const upcoming = all.filter(t => t.status === 'upcoming').slice(0, 10);

  return (
    <div className="space-y-8 pb-16">
      {all.length === 0 && (
        <div className="flex flex-col items-center py-20 text-center gap-4 animate-in fade-in zoom-in duration-500">
          <div className="text-6xl drop-shadow-md">📅</div>
          <div>
            <p className="text-slate-700 font-extrabold text-lg">관리 일정이 없습니다</p>
            <p className="text-sm text-slate-400 mt-1">제품을 등록하고 관리 항목을 추가해 주세요.</p>
          </div>
        </div>
      )}

      {overdue.length > 0 && (
        <Section title="⚠️ 기한이 지난 항목" count={overdue.length} accent="text-red-500" border="border-red-100" delay={0}>
          {overdue.map(t => <TaskItem key={t.id} task={t} onMarkDone={() => onMarkDone(t.productId, t.id)} />)}
        </Section>
      )}

      {soon.length > 0 && (
        <Section title="🔔 곧 필요한 항목" count={soon.length} accent="text-amber-500" border="border-amber-100" delay={1}>
          {soon.map(t => <TaskItem key={t.id} task={t} onMarkDone={() => onMarkDone(t.productId, t.id)} />)}
        </Section>
      )}

      {upcoming.length > 0 && (
        <Section title="📅 다가오는 일정" count={upcoming.length} accent="text-blue-500" border="border-blue-100" delay={2}>
          {upcoming.map(t => <TaskItem key={t.id} task={t} onMarkDone={() => onMarkDone(t.productId, t.id)} />)}
        </Section>
      )}
    </div>
  );
}

function Section({ title, count, accent, border, delay, children }: { title: string; count: number; accent: string; border: string; delay: number; children: React.ReactNode }) {
  return (
    <section 
      className="space-y-3 animate-in slide-in-from-bottom-4 fade-in fill-mode-both"
      style={{ animationDelay: `${delay * 150}ms`, animationDuration: '500ms' }}
    >
      <div className={`flex items-center gap-2 pb-2 border-b ${border}`}>
        <h3 className={`font-black text-sm tracking-tight ${accent}`}>{title}</h3>
        <span className="text-xs font-bold px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full">{count}</span>
      </div>
      <div className="grid grid-cols-1 gap-3">{children}</div>
    </section>
  );
}

function TaskItem({ task, onMarkDone }: { task: TaskWithStatus; onMarkDone: () => void }) {
  const colors = getStatusColors(task.status);
  const daysText = task.daysUntilDue < 0
    ? `${Math.abs(task.daysUntilDue)}일 지남`
    : task.daysUntilDue === 0
    ? '오늘'
    : `${task.daysUntilDue}일 후`;

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-2xl border border-white/60 p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 flex items-start gap-4 group">
      <div className="text-2xl flex-shrink-0 mt-1 bg-slate-50 w-10 h-10 flex items-center justify-center rounded-xl shadow-inner group-hover:scale-110 transition-transform">
        {getTaskTypeIcon(task.type)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <p className="text-sm font-extrabold text-slate-800">{task.title}</p>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${colors.bg} ${colors.text} shadow-sm`}>
            {getStatusLabel(task.status)}
          </span>
        </div>
        <p className="text-xs text-slate-500 font-medium">
          {task.product.name} <span className="opacity-50">·</span> <span className={task.daysUntilDue <= 0 ? 'text-red-500 font-bold' : ''}>{daysText}</span>
        </p>
        {task.nextDueDate && (
          <p className="text-[10px] text-slate-400 font-semibold mt-1.5 opacity-80">예정일: {formatDate(task.nextDueDate)}</p>
        )}
      </div>
      <button
        onClick={onMarkDone}
        className="flex-shrink-0 text-xs font-bold text-teal-600 bg-teal-50 hover:bg-teal-500 hover:text-white px-3 py-2 rounded-xl transition-all shadow-sm active:scale-90"
      >
        완료
      </button>
    </div>
  );
}
