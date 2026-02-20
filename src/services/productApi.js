import axios from "axios";

export const fetchProducts = async ({ pageParam = 0, search }) => {
  try {
    const limit = 12;
   
    const url = search
      ? `https://dummyjson.com/products/search?q=${search}&limit=${limit}&skip=${pageParam}`
      : `https://dummyjson.com/products?limit=${limit}&skip=${pageParam}`;

    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch");
  }
};

export const fetchProductById = async (id) => {
  try {
    const response = await axios.get(`https://dummyjson.com/products/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch");
  }
};
