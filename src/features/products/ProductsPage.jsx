import { useSelector } from "react-redux";
import ProductCard from "./ProductCard";
import Search from "../../components/Search";
import Spinner from "../../components/Spinner";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../../services/productApi";

export default function ProductsPage() {
  const { search } = useSelector((state) => state.products.filters);

  // const { data: products, isLoading } = useQuery({
  //   queryKey: ["products", search],
  //   queryFn: () => fetchProducts(search),
  // });

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useInfiniteQuery({
      queryKey: ["products", search],
      queryFn: ({ pageParam = 0 }) => fetchProducts({ pageParam, search }),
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
      <Search />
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
