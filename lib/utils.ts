import type { MaintenanceTask, TaskWithStatus, Product, DueStatus } from './types';

export function computeNextDueDate(lastDoneDate: string | null, cycleDays: number): string | null {
  if (!lastDoneDate || cycleDays <= 0) return null;
  const d = new Date(lastDoneDate);
  d.setDate(d.getDate() + cycleDays);
  return d.toISOString().split('T')[0];
}

export function getDaysUntilDue(nextDueDate: string | null): number {
  if (!nextDueDate) return 9999;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(nextDueDate);
  return Math.floor((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function getDueStatus(daysUntil: number): DueStatus {
  if (daysUntil < 0) return 'overdue';
  if (daysUntil <= 7) return 'soon';
  return 'upcoming';
}

export function getStatusLabel(status: DueStatus): string {
  return { overdue: '지남', soon: '곧 필요', upcoming: '예정' }[status];
}

export function getStatusColors(status: DueStatus) {
  return {
    overdue: { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-200', dot: 'bg-red-400' },
    soon: { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-200', dot: 'bg-amber-400' },
    upcoming: { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-200', dot: 'bg-green-400' },
  }[status];
}

export function getTaskTypeLabel(type: MaintenanceTask['type']): string {
  return { cleaning: '청소', replacement: '교체', inspection: '점검' }[type];
}

export function getTaskTypeIcon(type: MaintenanceTask['type']): string {
  return { cleaning: '🧹', replacement: '🔄', inspection: '🔍' }[type];
}

export function getCategoryIcon(cat: string): string {
  const map: Record<string, string> = {
    '에어컨': '❄️', '세탁기': '🫧', '냉장고': '🧊', '공기청정기': '💨',
    '정수기': '💧', '청소기': '🌀', '자동차': '🚗', '유모차/카시트': '🍼',
    '장난감': '🧸', '기타': '📦',
  };
  return map[cat] ?? '📦';
}

export function formatDate(dateStr: string | null): string {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  return d.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
}

export function getNextDueSummary(tasks: MaintenanceTask[]): { label: string; status: DueStatus } | null {
  const withDue = tasks
    .filter(t => t.nextDueDate)
    .map(t => ({ t, days: getDaysUntilDue(t.nextDueDate) }))
    .sort((a, b) => a.days - b.days);
  if (withDue.length === 0) return null;
  const { t, days } = withDue[0];
  const status = getDueStatus(days);
  const label = status === 'overdue'
    ? `${t.title} ${Math.abs(days)}일 지남`
    : status === 'soon'
    ? `${t.title} ${days}일 후`
    : `${t.title} ${days}일 후`;
  return { label, status };
}

export function getAllTasksWithStatus(products: Product[]): TaskWithStatus[] {
  const result: TaskWithStatus[] = [];
  for (const p of products) {
    for (const t of p.maintenanceTasks) {
      if (!t.nextDueDate) continue;
      const days = getDaysUntilDue(t.nextDueDate);
      result.push({ ...t, product: p, status: getDueStatus(days), daysUntilDue: days });
    }
  }
  return result.sort((a, b) => a.daysUntilDue - b.daysUntilDue);
}

export function newId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}
