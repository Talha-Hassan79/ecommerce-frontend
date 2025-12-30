import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addProduct } from '../productsSlice.js';
import { setPage } from '../uiSlice.js';

export default function AddProductForm() {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const dispatch = useDispatch();

  function submit(e) {
    e.preventDefault();
    if (!title || !price) {
      alert('Please provide title and price');
      return;
    }
    dispatch(addProduct({ title, price, description }));
    dispatch(setPage('products'));
  }

  return (
    <form onSubmit={submit}>
      <div className="form-row">
        <label>Title</label>
        <input value={title} onChange={e => setTitle(e.target.value)} />
      </div>
      <div className="form-row">
        <label>Price</label>
        <input value={price} onChange={e => setPrice(e.target.value)} />
      </div>
      <div className="form-row">
        <label>Description</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} />
      </div>
      <button type="submit">Add Product</button>
    </form>
  );
}
