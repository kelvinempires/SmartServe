import { Routes, Route } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import MenuPage from "../pages/MenuPage";
import CartPage from "../pages/CartPage";
import OrderStatusPage from "../pages/OrderStatusPage";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/menu" element={<MenuPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/order-status/:orderId" element={<OrderStatusPage />} />
    </Routes>
  );
};

export default AppRouter;
