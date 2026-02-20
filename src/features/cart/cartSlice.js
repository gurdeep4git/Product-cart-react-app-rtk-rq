import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const exisitingProduct = state.products.find(
        (p) => p.id === action.payload.id,
      );
      if (exisitingProduct) {
        exisitingProduct.quantity = exisitingProduct.quantity + 1;
      } else {
        state.products.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart(state, action) {
      state.products = state.products.filter((p) => p.id !== action.payload);
    },
    removeQuantity(state, action) {
      const exisitingProduct = state.products.find(
        (p) => p.id === action.payload,
      );
      if (exisitingProduct) {
        exisitingProduct.quantity = exisitingProduct.quantity - 1;
      }
    },
  },
});

export const { addToCart, removeFromCart, removeQuantity } = cartSlice.actions;
export default cartSlice.reducer;
