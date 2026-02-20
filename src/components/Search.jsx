import { useDispatch, useSelector } from "react-redux";
import { search } from "../features/products/productsSlice";

export default function Search() {
  const dispatch = useDispatch();
  const searchValue = useSelector((state) => state.products.filters.search);

  return (
    <div className="relative w-full max-w-md mb-5">
      {/* Search Emoji */}
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
        🔍
      </span>

      {/* Input */}
      <input
        type="text"
        placeholder="Search products..."
        value={searchValue}
        onChange={(e) => dispatch(search(e.target.value))}
        className="w-full pl-10 pr-10 py-3 rounded-xl border border-gray-200 text-purple-600
                   focus:outline-none focus:ring-2 focus:ring-purple-400 
                   bg-white shadow-sm transition"
      />
    </div>
  );
}
