import { createSlice } from '@reduxjs/toolkit';
import { logout } from './authSlice';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: JSON.parse(localStorage.getItem('cart') || '[]') },
  reducers: {
    addToCart: (state, action) => {
      const book = action.payload;
      const item = state.items.find((i) => i._id === book._id);
      if (!item) {
        state.items.push({ _id: book._id, title: book.title, price: book.price, stock: book.stock, quantity: 1 });
      } else if (item.quantity < item.stock) {
        item.quantity += 1;
      }
    },
    setQuantity: (state, action) => {
      const item = state.items.find((i) => i._id === action.payload._id);
      if (item) item.quantity = Math.max(1, Math.min(action.payload.quantity, item.stock));
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i._id !== action.payload);
    },
    clearCart: (state) => {
      state.items = [];
    }
  },
  extraReducers: (builder) => {
    builder.addCase(logout, (state) => {
      state.items = [];
    });
  }
});

export const { addToCart, setQuantity, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;