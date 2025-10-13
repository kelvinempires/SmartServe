import { Routes, Route } from "react-router-dom";
import LandingPage from "../pages/customer/LandingPage";
import QRMenuPage from "../pages/customer/QRMenuPage";
import OrderStatusPage from "../pages/customer/OrderStatusPage";
import CartPage from "../pages/customer/Cartpage";
import CheckoutPage from "../pages/customer/CheckoutPage";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/menu" element={<QRMenuPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/order-status/:id" element={<OrderStatusPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
    </Routes>
  );
}
