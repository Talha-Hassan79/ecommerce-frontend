import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import ProductsPage from './pages/ProductsPage.jsx';
import AddProductPage from './pages/AddProductPage.jsx';
import { setPage } from './uiSlice.js';
import './App.css';

export default function App() {
  const page = useSelector((s) => s.ui.page);
  const cart = useSelector((s) => s.cart.items);
  const dispatch = useDispatch();

  return (
    <div className="app">
      <div className="header">
        <h1>E-Commerce</h1>
        <div>
          <button onClick={() => dispatch(setPage('products'))}>Products</button>{' '}
          <button onClick={() => dispatch(setPage('add'))}>Add Product</button>{' '}
          <span style={{ marginLeft: 12 }}>Cart: {cart.length}</span>
        </div>
      </div>

      {page === 'products' && <ProductsPage />}
      {page === 'add' && <AddProductPage />}
    </div>
  );
}
