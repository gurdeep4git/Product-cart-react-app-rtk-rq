import { useDispatch, useSelector } from "react-redux";
import ProductCard from "./ProductCard";
import Search from "../../components/Search";
import Spinner from "../../components/Spinner";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { fetchProducts, fetchCategories } from "../../services/productApi";
import { filterByCategory } from "./productsSlice";

export default function ProductsPage() {
  const { search, category } = useSelector((state) => state.products.filters);
  const dispatch = useDispatch();

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: () => fetchCategories(),
  });

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useInfiniteQuery({
      queryKey: ["products", search, category],
      queryFn: ({ pageParam = 0 }) =>
        fetchProducts({ pageParam, search, category }),
      getNextPageParam: (lastPage, allPages) => {
        const totalFetched = allPages
          .map((page) => page.products.length)
          .reduce((a, b) => a + b, 0);

        if (totalFetched >= lastPage.total) {
          return undefined;
        }

        return totalFetched; // next page index
      },
    });

  //const dispatch = useDispatch();
  // useEffect(() => {
  //   dispatch(fetchProducts(filters));
  // }, [filters, dispatch]);

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-4 items-center mb-6">
        <Search />

        <select
          value={category}
          onChange={(e) => dispatch(filterByCategory(e.target.value))}
          className="
              px-4 py-2
              rounded-lg
              border border-purple-400
              bg-purple-50
              text-purple-900
              font-medium
              shadow-sm
              focus:outline-none
              focus:ring-2
              focus:ring-purple-500
              focus:border-purple-500
              transition
              cursor-pointer
    "
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <div className="h-64 flex items-center justify-center">
          <Spinner size="md" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {data?.pages.map((page) =>
            page.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            )),
          )}
        </div>
      )}
      <div className="flex justify-center">
        <button
          onClick={() => fetchNextPage()}
          disabled={!hasNextPage || isFetchingNextPage}
          className={`
              px-6 py-3 mt-6 rounded-xl font-semibold
              bg-purple-600 text-white
              hover:bg-purple-700
              active:scale-95
              transition-all duration-200
              disabled:opacity-50 disabled:cursor-not-allowed
              shadow-md hover:shadow-lg
            `}
        >
          {isFetchingNextPage ? "Loading..." : "Load More"}
        </button>
      </div>
    </>
  );
}
