import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../cartSlice.js';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="product-card">
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <p><strong>${product.price.toFixed(2)}</strong></p>
      <button onClick={() => dispatch(addToCart(product))}>Add to cart</button>
    </div>
  );
}
