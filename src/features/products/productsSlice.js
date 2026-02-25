import { createSlice } from "@reduxjs/toolkit";


const initialState = {
  filters: {
    search: "",
    page: 1,
    limit: 12,
    category:''
  },
};

// const getProductsFromServer = async (filters) => {
//   let query = ``;

//   if (filters.limit && filters.page) {
//     const limit = filters.limit;
//     const skip = (filters.page - 1) * filters.limit;
//     query = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
//   }

//   if (filters.search !== "") {
//     query = `https://dummyjson.com/products/search?q=${filters.search}`;
//   }

//   const response = await axios.get(query);
//   return response?.data?.products;
// };

// const getProductByIdFromServer = async (id) => {
//   const response = await axios.get(`https://dummyjson.com/products/${id}`);
//   return response?.data;
// };

// export const fetchProducts = createAsyncThunk(
//   `products/fetchProducts`,
//   getProductsFromServer,
// );

// export const fetchProductById = createAsyncThunk(
//   `products/fetchProductById`,
//   getProductByIdFromServer,
// );

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    search(state, action) {
      state.filters.search = action.payload;
    },
    filterByCategory(state,action){
      state.filters.category = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // .addCase(fetchProducts.pending, (state) => {
      //   state.isLoading = true;
      // })
      // .addCase(fetchProducts.fulfilled, (state, action) => {
      //   state.isLoading = false;
      //   state.products = action.payload;
      // })
      // .addCase(fetchProducts.rejected, (state, action) => {
      //   state.isLoading = false;
      //   state.error = action.error.message;
      // })
      // .addCase(fetchProductById.pending, (state) => {
      //   state.isLoading = true;
      // })
      // .addCase(fetchProductById.fulfilled, (state, action) => {
      //   state.isLoading = false;
      //   state.currentProduct = action.payload;
      // })
      // .addCase(fetchProductById.rejected, (state, action) => {
      //   state.isLoading = false;
      //   state.error = action.error.message;
      // });
  },
});
export const { search, filterByCategory } = productsSlice.actions;
export default productsSlice.reducer;
