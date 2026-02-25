import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCart, removeFromCart, removeQuantity } from "./cartSlice";

const CartPage = () => {
  const { products } = useSelector((state) => state.cart);
  const navigate = useNavigate();
  const disptach = useDispatch();

  const subtotal = products.reduce(
    (acc, prod) => acc + prod.price * prod.quantity,
    0,
  );
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.1;
  const grandTotal = subtotal + shipping + tax;

  if (products.length === 0) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="bg-gradient-to-br from-purple-50 to-gray-100 p-10 rounded-2xl shadow-lg text-center max-w-md w-full border border-purple-100">
          {/* Icon */}
          <div className="text-6xl mb-4">🛒</div>

          {/* Text */}
          <h2 className="text-2xl font-bold text-purple-700 mb-2">
            Your Cart is Empty
          </h2>

          <p className="text-gray-600 mb-6">
            Looks like you haven't added anything yet. Start shopping to fill
            your cart!
          </p>

          {/* Button */}
          <button
            onClick={() => navigate("/")}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition duration-300 font-semibold shadow-md"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* LEFT SIDE - Cart Items */}
      <div className="lg:col-span-2 space-y-6">
        <h2 className="text-2xl font-bold text-purple-700">Shopping Cart</h2>

        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md p-5 flex gap-6 items-center border border-purple-100"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-24 h-24 object-cover rounded-lg"
            />

            <div className="flex-1 space-y-2">
              <h3 className="font-semibold text-gray-800">{item.title}</h3>
              <p className="text-sm text-gray-500">${item.price}</p>

              {/* Quantity Controls */}
              <div className="flex items-center gap-3 mt-2">
                {item.quantity > 1 ? (
                  <button
                    onClick={() => disptach(removeQuantity(item.id))}
                    className="px-3 py-1 bg-purple-100 text-purple-700 rounded-md hover:bg-purple-200"
                  >
                    -
                  </button>
                ) : (
                  <button
                    onClick={() => disptach(removeFromCart(item.id))}
                    className="px-3 py-1 bg-purple-100 text-purple-700 rounded-md hover:bg-purple-200"
                  >
                    🗑️
                  </button>
                )}

                <span className="font-medium text-purple-600">
                  {item.quantity}
                </span>

                <button
                  onClick={() => disptach(addToCart(item))}
                  className="px-3 py-1 bg-purple-100 text-purple-700 rounded-md hover:bg-purple-200"
                >
                  +
                </button>
              </div>
            </div>

            {/* Item Total */}
            <div className="font-semibold text-purple-600 text-lg">
              ${(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      {/* RIGHT SIDE - Order Summary */}
      <div className="bg-white rounded-xl shadow-lg p-6 h-fit border border-purple-100 space-y-4">
        <h3 className="text-xl font-bold text-purple-700">Order Summary</h3>

        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          <span>{shipping === 0 ? "Free" : `$${shipping}`}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Tax (10%)</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        <hr />
        <div className="flex justify-between font-bold text-lg text-purple-700">
          <span>Total</span>
          <span>${grandTotal.toFixed(2)}</span>
        </div>

        <button onClick={()=>navigate("/checkout")} className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition duration-300 font-semibold">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartPage;
