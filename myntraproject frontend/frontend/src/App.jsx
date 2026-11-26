
import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";

// Existing Pages
import Home from "./Pages/Home";
import ProductListing from "./Pages/ProductListing";
import ProductDetails from "./Pages/ProductDetails";
import Cart from "./Pages/Cart";
import Wishlist from "./Pages/Wishlist";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import NotFound from "./Pages/NotFound";
import Checkout from "./Pages/Checkout";
import AdminDashboard from "./Pages/AdminDashboard";
import AdminOrders from "./Pages/AdminOrders";
import AdminInventory from "./Pages/AdminInventory";
import AdminUsers from "./Pages/AdminUsers";
import Payment from "./Pages/Payment";

// Category Pages
import Men from "./Pages/Men";
import Women from "./Pages/Women";
import Kids from "./Pages/Kids";
import HomeLiving from "./Pages/HomeLiving";

// Other Pages
import MyOrders from "./Pages/MyOrders";
import Profile from "./Pages/Profile";

// Global CSS
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

// Layout Component
function AppLayout() {
  const location = useLocation();

  // Hide Navbar on all Admin pages
  const hideNavbar = location.pathname.startsWith("/admin");

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Customer Orders */}
        <Route path="/orders" element={<MyOrders />} />

        {/* Profile */}
        <Route path="/profile" element={<Profile />} />

        {/* Category Navigation */}
        <Route path="/men" element={<Men />} />
        <Route path="/women" element={<Women />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/home-living" element={<HomeLiving />} />

        {/* All Products */}
        <Route path="/products" element={<ProductListing />} />

        {/* Product Details */}
        <Route path="/product/:id" element={<ProductDetails />} />

        {/* Shopping */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />

        {/* Payment */}
        <Route path="/payment" element={<Payment />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Admin Dashboard */}
        <Route
          path="/admin"
          element={
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          }
        />

        {/* Admin Orders Management */}
        <Route
          path="/admin/orders"
          element={
            <ProtectedAdminRoute>
              <AdminOrders />
            </ProtectedAdminRoute>
          }
        />

        {/* Admin Inventory Management */}
        <Route
          path="/admin/inventory"
          element={
            <ProtectedAdminRoute>
              <AdminInventory />
            </ProtectedAdminRoute>
          }
        />

        {/* Admin Users Management */}
        <Route
          path="/admin/users"
          element={
            <ProtectedAdminRoute>
              <AdminUsers />
            </ProtectedAdminRoute>
          }
        />

        {/* Redirect old home path */}
        <Route
          path="/home"
          element={<Navigate to="/" replace />}
        />

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

// Main App
function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
