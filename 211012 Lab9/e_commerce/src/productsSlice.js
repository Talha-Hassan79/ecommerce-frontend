import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = [
  { id: 'p1', title: 'Blue T-Shirt', price: 19.99, description: 'Comfortable cotton t-shirt' },
  { id: 'p2', title: 'Red Sneakers', price: 49.99, description: 'Sporty and comfortable' },
  { id: 'p3', title: 'Coffee Mug', price: 9.99, description: 'Ceramic mug - 300ml' }
];

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: {
      reducer(state, action) {
        state.push(action.payload);
      },
      prepare({ title, price, description }) {
        return { payload: { id: nanoid(), title, price: parseFloat(price), description } };
      }
    }
  }
});

export const { addProduct } = productsSlice.actions;
export default productsSlice.reducer;
