import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Cake from "../pages/Cake";
import Pastries from "../pages/Pastries";
import AboutUs from "../pages/AboutUs";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/cake" element={<Cake />} />
    <Route path="/pastries" element={<Pastries />} />
    <Route path="/about" element={<AboutUs />} />
    <Route path="/Cart" element={<Cart />} />
    <Route path="/checkout" element={<Checkout />} />
  </Routes>
);

export default AppRoutes;