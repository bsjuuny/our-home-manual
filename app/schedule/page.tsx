'use client';

import { useState, useEffect } from 'react';
import { useProductStore } from '@/lib/store/useProductStore';
import MaintenanceSchedule from '@/components/MaintenanceSchedule';

export default function SchedulePage() {
  const { products, markTaskDone } = useProductStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 drop-shadow-sm tracking-tight">
            관리 일정
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-1">
            등록된 모든 항목의 일정을 확인하세요.
          </p>
        </div>
      </div>

      <MaintenanceSchedule products={products} onMarkDone={markTaskDone} />
    </div>
  );
}
