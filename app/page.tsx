'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  const getProducts = async () => {
    const res = await fetch('/api/getProducts');

    if (res.ok) {
      const productList: Product[] = await res.json();
      setProducts(productList);
    // } else {
    //   const data = await res.json();
    //   setErrorMessage(data.error);
    //   setDisplayErrorModal(true);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div>
      <h1>Products</h1>
      <div>
        {products.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`}>
            <div>
              <Image src={product.imageUrl || '/no-image.png'} width={300} height={300} alt={product.name} loading='eager' />
            </div>
            <div>
              <h2>{product.name}</h2>
              <p>¥{product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
