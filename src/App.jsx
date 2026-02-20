import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProductsPage from "./features/products/ProductsPage";
import ProductDetails from "./features/products/ProductDetails";
import CartPage from "./features/cart/CartPage";
import { Provider } from "react-redux";
import { store } from "./store";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <Provider store={store}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<ProductsPage />}></Route>
              <Route path="products/:id" element={<ProductDetails />}></Route>
              <Route path="cart" element={<CartPage />}></Route>
            </Route>
          </Routes>
          <ToastContainer
            position="top-right"
            autoClose={2000}
            hideProgressBar={false}
            theme="colored"
          />
        </BrowserRouter>
      </Provider>
    </>
  );
}

export default App;
