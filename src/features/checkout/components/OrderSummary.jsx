import { useSelector } from "react-redux";

export default function OrderSummary() {
  const { customer, address } = useSelector((state) => state.checkout);
  const { products } = useSelector((state) => state.cart);

  const subtotal = products.reduce(
    (acc, prod) => acc + prod.price * prod.quantity,
    0,
  );
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.1;
  const grandTotal = subtotal + shipping + tax;

  return (
    <div className="min-h-screen p-8 text-white">
      <h2 className="text-3xl font-bold text-purple-600 mb-8">Order Summary</h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* LEFT SIDE - Customer Info */}
        <div className="p-6 rounded-2xl shadow-lg space-y-6">
          <h3 className="text-xl font-semibold text-purple-600">
            Customer Information
          </h3>

          <div className="space-y-2 text-gray-600">
            <p>
              <span className="text-purple-600">Name:</span> {customer.name}
            </p>
            <p>
              <span className="text-purple-600">Email:</span> {customer.email}
            </p>
            <p>
              <span className="text-purple-600">Phone:</span>{" "}
              {customer.phoneNumber}
            </p>
          </div>

          <h3 className="text-xl font-semibold text-purple-600 pt-4">
            Shipping Address
          </h3>

          <div className="space-y-2 text-gray-600">
            <p>{address.street}</p>
            {address.landmark && <p>{address.landmark}</p>}
            <p>
              {address.city}, {address.state}
            </p>
            <p>{address.zip}</p>
          </div>
        </div>

        {/* RIGHT SIDE - Cart Summary */}
        <div className="p-6 rounded-2xl shadow-lg">
          <h3 className="text-xl font-semibold text-purple-600 mb-6">
            Products
          </h3>

          <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
            {products.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center pb-3"
              >
                <div>
                  <p className="font-medium text-purple-600">{item.title}</p>
                  <p className="text-sm text-gray-400">Qty: {item.quantity}</p>
                </div>

                <p className="text-purple-400 font-semibold">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center mt-6 pt-4 border-t border-purple-700">
            <span className="text-lg font-semibold">Total</span>
            <span className="text-xl font-bold text-purple-600">
              ${grandTotal.toFixed(2)}
            </span>
          </div>

          <button className="w-full mt-6 bg-purple-600 hover:bg-purple-700 transition-all py-3 rounded-lg font-semibold">
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}
