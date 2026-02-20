import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./productsSlice";
import ProductCard from "./ProductCard";
import FullPageLoader from "../../components/FullPageLoader";
import Search from "../../components/Search";
import Spinner from "../../components/Spinner";

export default function ProductsPage() {
  const { products, isLoading, filters } = useSelector(
    (state) => state.products,
  );
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts(filters));
  }, [filters, dispatch]);

  return (
    <>
      <Search />
      {isLoading ? (
        <div className="h-64 flex items-center justify-center">
          <Spinner size="md" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  );
}
