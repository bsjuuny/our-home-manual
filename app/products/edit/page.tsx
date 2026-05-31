'use client';

import { useSearchParams } from 'next/navigation';
import { useProductStore } from '@/lib/store/useProductStore';
import ProductForm from '@/components/ProductForm';
import { useEffect, useState, Suspense } from 'react';

function EditProductContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const { products } = useProductStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const product = products.find(p => p.id === id);

  if (!product) {
    return <div className="p-10 text-center text-slate-500 font-bold">제품을 찾을 수 없습니다.</div>;
  }

  return <ProductForm initial={product} />;
}

export default function EditProductPage() {
  return (
    <Suspense fallback={<div>로딩 중...</div>}>
      <EditProductContent />
    </Suspense>
  );
}
