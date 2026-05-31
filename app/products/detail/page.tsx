'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useProductStore } from '@/lib/store/useProductStore';
import ProductDetail from '@/components/ProductDetail';
import { useEffect, useState, Suspense } from 'react';

function ProductDetailContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const router = useRouter();
  const { products, deleteProduct } = useProductStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-in fade-in zoom-in">
        <div className="text-4xl mb-4">🔍</div>
        <p className="text-slate-500 font-bold">제품을 찾을 수 없습니다.</p>
        <button onClick={() => router.push('/')} className="mt-4 text-sm text-blue-500 font-bold">홈으로 돌아가기</button>
      </div>
    );
  }

  const handleEdit = () => router.push(`/products/edit?id=${product.id}`);
  const handleDelete = () => {
    deleteProduct(product.id);
    router.push('/');
  };

  return (
    <ProductDetail 
      product={product} 
      onEdit={handleEdit} 
      onDelete={handleDelete} 
      onBack={() => router.push('/')} 
    />
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<div>로딩 중...</div>}>
      <ProductDetailContent />
    </Suspense>
  );
}
