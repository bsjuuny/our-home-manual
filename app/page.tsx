'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useProductStore } from '@/lib/store/useProductStore';
import type { Category } from '@/lib/types';
import ProductCard from '@/components/ProductCard';
import CategoryFilter from '@/components/CategoryFilter';
import SearchBar from '@/components/SearchBar';
import EmptyState from '@/components/EmptyState';

export default function DashboardPage() {
  const { products, loadSamples } = useProductStore();
  const [isMounted, setIsMounted] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<Category | null>(null);
  const [search, setSearch] = useState('');

  // Hydration fix for Zustand persist
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Partial<Record<Category, number>> = {};
    products.forEach(p => { counts[p.category] = (counts[p.category] ?? 0) + 1; });
    return counts;
  }, [products]);

  const filtered = useMemo(() => products.filter(p => {
    if (categoryFilter && p.category !== categoryFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.modelName.toLowerCase().includes(q);
    }
    return true;
  }), [products, categoryFilter, search]);

  if (!isMounted) return null; // Wait for hydration

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 drop-shadow-sm tracking-tight">
            우리집 매뉴얼
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-1">
            제품 <span className="text-blue-600 font-bold">{products.length}</span>개 등록됨
          </p>
        </div>
        <Link
          href="/products/new"
          className="flex items-center justify-center w-10 h-10 bg-gradient-to-tr from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-lg shadow-blue-500/30 rounded-2xl transition-all active:scale-90"
        >
          <span className="text-xl leading-none">+</span>
        </Link>
      </div>

      <div className="space-y-5">
        {products.length > 0 && (
          <div className="space-y-4">
            <SearchBar value={search} onChange={setSearch} />
            <CategoryFilter selected={categoryFilter} onChange={setCategoryFilter} counts={categoryCounts} />
          </div>
        )}

        {products.length === 0 ? (
          <EmptyState
            icon="🛋️"
            title="아직 등록된 제품이 없어요"
            description="가전, 자동차, 육아용품 등을 등록해 관리 주기를 추적하세요."
            action={
              <div className="flex flex-col gap-3 items-center mt-2">
                <button
                  onClick={loadSamples}
                  className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold rounded-2xl shadow-md transition-all active:scale-95 w-full"
                >
                  예시 제품 5개 추가하기
                </button>
                <Link
                  href="/products/new"
                  className="text-sm font-bold text-blue-600 hover:text-blue-700 underline underline-offset-4"
                >
                  직접 등록하기
                </Link>
              </div>
            }
          />
        ) : filtered.length === 0 ? (
          <EmptyState icon="🔍" title="검색 결과가 없습니다" />
        ) : (
          <div className="grid grid-cols-1 gap-4 pb-6">
            {filtered.map((p, index) => (
              <div 
                key={p.id} 
                className="animate-in slide-in-from-bottom-2 fade-in fill-mode-both"
                style={{ animationDelay: `${index * 50}ms`, animationDuration: '300ms' }}
              >
                <Link href={`/products/detail?id=${p.id}`} className="block focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-3xl">
                  <ProductCard product={p} />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
