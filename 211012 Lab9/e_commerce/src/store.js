import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productsSlice.js';
import cartReducer from './cartSlice.js';
import uiReducer from './uiSlice.js';

const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    ui: uiReducer
  }
});

export default store;
