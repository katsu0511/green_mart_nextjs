'use client';

import { useState, useEffect } from 'react';
import useModal from '@/lib/hooks/useModal';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const { setErrorMessage, setDisplayErrorModal } = useModal();

  const getProducts = async () => {
    const res = await fetch('/api/getProducts');

    if (res.ok) {
      const productList: Product[] = await res.json();
      setProducts(productList);
    } else {
      const data = await res.json();
      setErrorMessage(data.error);
      setDisplayErrorModal(true);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className='w-full'>
      <h1 className=' text-7 mb-6 font-bold md:text-8 md:mb-8'>Products</h1>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-6'>
        {products.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`} className='block overflow-hidden text-[color:var(--text)] bg-[color:var(--bg)] border border-[color:var(--border)] shadow-[var(--shadow)] transition-all duration-[0.2s] ease-[ease] rounded-lg border-solid hover:-translate-y-1 hover:shadow-[var(--shadow-lg)]'>
            <div className='relative w-full aspect-square overflow-hidden bg-[color:var(--bg-secondary)]'>
              <Image src={product.imageUrl || '/no-image.png'} fill sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw' alt={product.name} loading='eager' className='w-full h-full object-cover' />
            </div>
            <div className='p-3 md:p-4'>
              <h2 className='overflow-hidden text-[15px] font-semibold leading-[1.4] text-ellipsis whitespace-nowrap mt-0 mb-2 mx-0 md:text-[17px]'>{product.name}</h2>
              <p className='text-[color:var(--primary)] text-lg font-bold m-0 md:text-xl'>¥{product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
