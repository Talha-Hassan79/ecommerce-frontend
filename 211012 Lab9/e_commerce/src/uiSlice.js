import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: { page: 'products' },
  reducers: {
    setPage(state, action) {
      state.page = action.payload;
    }
  }
});

export const { setPage } = uiSlice.actions;
export default uiSlice.reducer;
