export const CATEGORIES = [
  '에어컨', '세탁기', '냉장고', '공기청정기', '정수기',
  '청소기', '자동차', '유모차/카시트', '장난감', '기타'
] as const;

export type Category = typeof CATEGORIES[number];

export const TASK_TYPES = ['cleaning', 'replacement', 'inspection'] as const;
export type TaskType = typeof TASK_TYPES[number];

export const DUE_STATUSES = ['overdue', 'soon', 'upcoming'] as const;
export type DueStatus = typeof DUE_STATUSES[number];

export interface MaintenanceTask {
  id: string;
  productId: string;
  title: string;
  type: TaskType;
  cycleDays: number;
  lastDoneDate: string | null; // YYYY-MM-DD
  nextDueDate: string | null;  // YYYY-MM-DD
  memo: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  modelName: string;
  category: Category;
  purchaseDate: string;
  location: string;
  manualUrl: string;
  manualFileName: string;
  supportContact: string;
  memo: string;
  maintenanceTasks: MaintenanceTask[];
  createdAt: string;
  updatedAt: string;
}

export interface TaskWithStatus extends MaintenanceTask {
  product: Product;
  status: DueStatus;
  daysUntilDue: number;
}
