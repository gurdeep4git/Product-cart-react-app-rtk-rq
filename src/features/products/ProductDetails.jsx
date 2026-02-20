import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import FullPageLoader from "../../components/FullPageLoader";
import { addToCart } from "../cart/cartSlice";
import { notify } from "../../services/notify";
import { useQuery } from "@tanstack/react-query";
import { fetchProductById } from "../../services/productApi";

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  //const { isLoading, currentProduct } = useSelector((state) => state.products);
  // useEffect(() => {
  //   console.log("Dispatching for id:", id);
  //   dispatch(fetchProductById(id));
  // }, [id, dispatch]);

  const { data: currentProduct, isLoading } = useQuery({
    queryKey: ["currentProduct"],
    queryFn: () => fetchProductById(id),
  });

  if (isLoading || !currentProduct) {
    return <FullPageLoader />;
  }

  const discountedPrice = (
    currentProduct.price -
    (currentProduct.price * currentProduct.discountPercentage) / 100
  ).toFixed(2);

  const handleAddToCart = () => {
    dispatch(addToCart(currentProduct));
    notify.success(`${currentProduct.title} added to cart`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 py-16 px-6">
      <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-3xl p-8">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="flex justify-center">
            <div className="bg-gray-100 rounded-2xl p-6 shadow-inner w-full">
              {currentProduct?.images.length > 0 && (
                <img
                  src={currentProduct.images?.[0]}
                  alt={currentProduct.title}
                  className="w-full max-w-md mx-auto object-contain rounded-xl"
                />
              )}
            </div>
          </div>
          {/* Right */}
          {/* RIGHT - Product Info */}
          <div className="space-y-6">
            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-800">
              {currentProduct.title}
            </h1>

            {/* Brand + Category */}
            <div className="text-sm text-gray-500">
              Brand: <span className="font-medium">{currentProduct.brand}</span>{" "}
              • {currentProduct.category}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-400">
                {Array.from({ length: currentProduct.rating }).map(
                  (_, index) => (
                    <span key={index}>⭐</span>
                  ),
                )}
              </div>
              <span className="text-gray-600 text-sm">
                ({currentProduct.rating})
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4">
              <span className="text-2xl font-bold text-purple-600">
                ${discountedPrice}
              </span>
              <span className="text-gray-400 line-through">
                ${currentProduct.price}
              </span>
              <span className="text-green-600 text-sm font-medium">
                -{currentProduct.discountPercentage}%
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">
              {currentProduct.description}
            </p>

            {/* Stock */}
            <div className="text-sm">
              {currentProduct.stock > 0 ? (
                <span className="text-green-600 font-medium">
                  {currentProduct.availabilityStatus}
                </span>
              ) : (
                <span className="text-red-500 font-medium">Out of Stock</span>
              )}
            </div>

            {/* Extra Info */}
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 pt-4">
              <div>Weight: {currentProduct.weight}g</div>
              <div>SKU: {currentProduct.sku}</div>
              <div>Warranty: {currentProduct.warrantyInformation}</div>
              <div>Shipping: {currentProduct.shippingInformation}</div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-6">
              <button
                onClick={handleAddToCart}
                className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-xl shadow-md hover:bg-purple-700 transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
        {/* REVIEWS SECTION */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Customer Reviews
          </h2>

          <div className="space-y-6">
            {currentProduct.reviews.map((review, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-700">
                    {review.reviewerName}
                  </span>
                  <span className="text-yellow-500">⭐ {review.rating}</span>
                </div>
                <p className="text-gray-600 text-sm">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
