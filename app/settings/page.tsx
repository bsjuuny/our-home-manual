'use client';

import { useState, useRef } from 'react';
import { useProductStore } from '@/lib/store/useProductStore';

export default function SettingsPage() {
  const { exportData, importData, products } = useProductStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');

  const handleDownload = () => {
    const json = exportData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `our-home-manual-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setMessage('✅ 데이터가 성공적으로 다운로드되었습니다.');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = event.target?.result as string;
        importData(json);
        setMessage('✅ 데이터가 성공적으로 복구되었습니다.');
      } catch (err) {
        setMessage('❌ 파일 복구에 실패했습니다. 올바른 JSON 파일인지 확인해주세요.');
      }
      setTimeout(() => setMessage(''), 3000);
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 drop-shadow-sm tracking-tight">
          설정 및 데이터 관리
        </h1>
      </div>

      <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-white/60 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <h2 className="text-lg font-bold text-slate-800 mb-4">데이터 백업 및 복구</h2>
        <p className="text-sm text-slate-500 mb-6 leading-relaxed">
          현재 등록된 {products.length}개의 제품 데이터를 JSON 파일로 백업하거나, 기존에 백업한 파일을 업로드하여 복구할 수 있습니다.
        </p>

        <div className="space-y-4">
          <button
            onClick={handleDownload}
            className="w-full flex items-center justify-center gap-2 px-4 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl shadow-md transition-all active:scale-95"
          >
            <span>💾</span>
            데이터 백업하기 (JSON 다운로드)
          </button>

          <div className="relative">
            <input
              type="file"
              accept=".json"
              ref={fileInputRef}
              onChange={handleUpload}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="w-full flex items-center justify-center gap-2 px-4 py-3.5 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-2xl border-2 border-dashed border-slate-300 cursor-pointer transition-all active:scale-95"
            >
              <span>📂</span>
              데이터 복구하기 (JSON 업로드)
            </label>
          </div>
        </div>

        {message && (
          <div className={`mt-4 p-3 rounded-xl text-sm font-bold text-center ${message.startsWith('✅') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'} animate-in fade-in zoom-in duration-300`}>
            {message}
          </div>
        )}
      </div>
      
      <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-white/60 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] text-center">
         <p className="text-xs text-slate-400 font-medium">우리집 매뉴얼 v2.0</p>
         <p className="text-xs text-slate-400 mt-1">로컬 스토리지 기반 (오프라인 동작 가능)</p>
      </div>
    </div>
  );
}
