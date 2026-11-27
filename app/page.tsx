'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  return (
    <div>
      <h1>Products</h1>
      <div>
        {products.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`}>
            <div>
              <Image src={product.imageUrl || '/no-image.png'} alt={product.name} />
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
