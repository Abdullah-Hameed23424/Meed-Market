import { Routes, Route } from "react-router";

import HomePage from "../../features/home/pages/HomePage";
import ShopPage from "../../features/catalog/pages/ShopPage";
import AboutPage from "../../features/about/pages/AboutPage";
import ProductDetails from "../../features/catalog/pages/ProductDetails";
import Cart from "../../features/cart/pages/CartPage";

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route path="/shop" element={<ShopPage />} />

      <Route path="/shop/:id/:name" element={<ProductDetails />} />

      <Route path="/about" element={<AboutPage />} />

      <Route path="/cart" element={<Cart />} />
    </Routes>
  );
}

export default AppRouter;
