'use client';

import { useParams } from 'next/navigation';
import { useProductStore } from '@/lib/store/useProductStore';
import ProductForm from '@/components/ProductForm';
import { useEffect, useState } from 'react';

export default function EditProductPage() {
  const { id } = useParams();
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
