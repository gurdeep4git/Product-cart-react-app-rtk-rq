import { useDispatch } from "react-redux";
import { addToCart } from "../cart/cartSlice";
import { Link } from "react-router-dom";
import { notify } from "../../services/notify";

const ProductCard = ({ product }) => {
  const disptach = useDispatch();

  const discountedPrice = (
    product.price -
    (product.price * product.discountPercentage) / 100
  ).toFixed(2);

  const handleAddToCart = (product) => {
    disptach(addToCart(product));
    notify.success(`${product.title} added to cart`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden border border-purple-100">
      {/* Image */}
      <Link to={`products/${product.id}`}>
        <div className="relative">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-48 w-full object-cover hover:scale-105 transition duration-300"
          />

          {/* Category Badge */}
          <span className="absolute top-3 left-3 bg-purple-600 text-white text-xs px-3 py-1 rounded-full capitalize">
            {product.category}
          </span>
        </div>
      </Link>
      {/* Content */}
      <div className="p-5 space-y-3">
        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
          {product.title}
        </h3>

        {/* Brand */}
        <p className="text-sm text-gray-500">
          Brand: <span className="font-medium">{product.brand}</span>
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 text-sm">
          <span className="text-yellow-500">⭐ {product.rating}</span>
          <span className="text-gray-400">
            ({product.reviews.length} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold text-purple-600">
            ${discountedPrice}
          </span>
          <span className="text-sm line-through text-gray-400">
            ${product.price}
          </span>
          <span className="text-xs text-green-600 font-medium">
            {product.discountPercentage}% OFF
          </span>
        </div>

        {/* Stock */}
        <p
          className={`text-sm font-medium ${
            product.stock > 0 ? "text-green-600" : "text-red-500"
          }`}
        >
          {product.availabilityStatus}
        </p>

        {/* Add to Cart Button */}
        <button
          onClick={() => handleAddToCart(product)}
          className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition duration-300 bg-gradient-to-r from-purple-600 to-purple-700"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
