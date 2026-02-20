import { useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const { products } = useSelector((state) => state.cart);
  return (
    <>
      <nav className="bg-purple-600 text-white shadow-md px-6 py-4 flex justify-between items-center">
        <Link
          to="/"
          className="text-2xl font-bold tracking-wide hover:text-purple-200 transition"
        >
          MyStore
        </Link>

        <div className="flex gap-8 items-center text-lg">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-4 py-2 rounded-md transition ${
                isActive
                  ? "bg-purple-500 font-semibold"
                  : "hover:bg-purple-500/70"
              }`
            }
          >
            Products
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `px-4 py-2 rounded-md transition relative ${
                isActive
                  ? "bg-purple-500 font-semibold"
                  : "hover:bg-purple-500/70"
              }`
            }
          >
            Cart
            {products.length > 0 && (
              <span className="absolute -top-2 -right-4 bg-purple-800 text-white text-xs px-2 py-1 rounded-full">
                {products.length}
              </span>
            )}
          </NavLink>
        </div>
      </nav>
    </>
  );
}
