import React from 'react';
import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard.jsx';

export default function ProductsPage() {
  const products = useSelector((s) => s.products);

  return (
    <div>
      <h2>Products</h2>
      <div className="products-grid">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
