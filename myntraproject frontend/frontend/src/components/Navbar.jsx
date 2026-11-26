
import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
  FiShoppingBag,
  FiUser,
  FiSearch
} from "react-icons/fi";

import { FaHeart } from "react-icons/fa";

import { useCart } from "../context/CartContext";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const [searchText, setSearchText] = useState("");

  const [token, setToken] = useState(
    () => sessionStorage.getItem("token")
  );

  const { cart } = useCart();

  // Update navbar after login or logout
  useEffect(() => {
    function syncAuth() {
      setToken(sessionStorage.getItem("token"));
    }

    window.addEventListener("auth-changed", syncAuth);

    return () => {
      window.removeEventListener("auth-changed", syncAuth);
    };
  }, []);

  // Shopping bag counter
  const cartCount = (cart || []).reduce(
    (total, item) =>
      total + (Number(item.quantity) || 1),
    0
  );

  // Search products
  function handleSearch(event) {
    event.preventDefault();

    const query = searchText.trim();

    if (query) {
      navigate(`/products?search=${encodeURIComponent(query)}`);
      setSearchText("");
    }
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top myntra-navbar">

      <div className="container-fluid px-lg-4">

        {/* MYNTRA LOGO */}
        <Link to="/" className="navbar-brand myntra-brand">
          <img src="/myntralogo.jpg" alt="Myntra" />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#myntraNavbar"
          aria-controls="myntraNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="myntraNavbar">

          {/* LEFT SIDE NAVIGATION */}
          <ul className="navbar-nav category-nav">

            <li className="nav-item">
              <NavLink to="/men" className="nav-link">
                MEN
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/women" className="nav-link">
                WOMEN
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/kids" className="nav-link">
                KIDS
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/home-living" className="nav-link">
                HOME &amp; LIVING
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/orders" className="nav-link">
                MY ORDERS
              </NavLink>
            </li>

          </ul>

          {/* SEARCH BAR */}
          <form
            className="d-flex flex-grow-1 myntra-search"
            role="search"
            onSubmit={handleSearch}
          >
            <button
              type="submit"
              className="search-icon-btn"
              aria-label="Search"
            >
              <FiSearch size={20} />
            </button>

            <input
              className="form-control"
              type="search"
              placeholder="Search for products, brands and more"
              aria-label="Search products"
              value={searchText}
              onChange={(event) =>
                setSearchText(event.target.value)
              }
            />
          </form>

          {/* RIGHT SIDE ACTIONS */}
          <ul className="navbar-nav myntra-actions">

            {/* PROFILE */}
            <li className="nav-item">
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  isActive
                    ? "nav-link myntra-action nav-profile active"
                    : "nav-link myntra-action nav-profile"
                }
              >
                <FiUser size={22} />
                <span>Profile</span>
              </NavLink>
            </li>

            {/* WISHLIST */}
            <li className="nav-item">
              <Link
                to="/wishlist"
                className="nav-link myntra-action"
                aria-label="Wishlist"
              >
                <FaHeart size={22} color="red" />
                <span>Wishlist</span>
              </Link>
            </li>

            {/* SHOPPING BAG */}
            <li className="nav-item">
              <Link
                to="/cart"
                className="nav-link myntra-action bag-link"
                aria-label={`Shopping bag, ${cartCount} items`}
              >
                <span className="bag-icon-wrapper">
                  <FiShoppingBag size={22} />

                  {cartCount > 0 && (
                    <span className="cart-count">
                      {cartCount > 99 ? "99+" : cartCount}
                    </span>
                  )}
                </span>

                <span>Bag</span>
              </Link>
            </li>

            {/* LOGIN - ONLY WHEN LOGGED OUT */}
            {!token && (
              <li className="nav-item login-nav-item">
                <Link
                  to="/login"
                  className="btn btn-danger myntra-login"
                >
                  <FiUser size={18} />
                  <span>Login</span>
                </Link>
              </li>
            )}

          </ul>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
