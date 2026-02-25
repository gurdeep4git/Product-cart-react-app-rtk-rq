import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProductsPage from "./features/products/ProductsPage";
import ProductDetails from "./features/products/ProductDetails";
import CartPage from "./features/cart/CartPage";
import { Provider } from "react-redux";
import { store } from "./store";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import CheckoutPage from "./features/checkout/CheckoutPage";
import ShippingForm from "./features/checkout/components/ShippingForm";
import OrderSummary from "./features/checkout/components/OrderSummary";
function App() {
  const queryClient = new QueryClient();

  return (
    <>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<ProductsPage />}></Route>
                <Route path="products/:id" element={<ProductDetails />}></Route>
                <Route path="cart" element={<CartPage />}></Route>
                <Route path="checkout" element={<CheckoutPage />}>
                  <Route index element={<ShippingForm />}></Route>
                  <Route path="ordersummary" element={<OrderSummary />}></Route>
                </Route>
              </Route>
            </Routes>
            <ToastContainer
              position="top-right"
              autoClose={2000}
              hideProgressBar={false}
              theme="colored"
            />
          </BrowserRouter>
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </Provider>
    </>
  );
}

export default App;
