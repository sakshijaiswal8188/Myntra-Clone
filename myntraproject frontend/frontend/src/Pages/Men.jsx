
import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";

import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} from "../services/wishlistService";

import "./Category.css";

// MEN PRODUCTS
// Keep your original product IDs, names, prices and images here.
const products = [
  {
    id: 101,
    name: "Men Casual Shirt",
    brand: "Roadster",
    price: 799,
    image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=500",
  },
  {
    id: 102,
    name: "Men Slim Fit Jeans",
    brand: "Levis",
    price: 1299,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
  },
  {
    id: 103,
    name: "Men Sports Shoes",
    brand: "Puma",
    price: 1499,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
  },
  {
    id: 104,
    name: "Men Casual Jacket",
    brand: "HRX",
    price: 1799,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
  },
  
  {
    id: 105,
    name: "Men Printed T-Shirt",
    brand: "HRX",
    price: 599,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
  },
  {
    id: 106,
    name: "Men Formal Shirt",
    brand: "Allen Solly",
    price: 999,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500",
  },
  {
    id: 107,
    name: "Men Cotton Hoodie",
    brand: "Roadster",
    price: 1199,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500",
  },
  {
    id: 108,
    name: "Men Running Shoes",
    brand: "Nike",
    price: 2499,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
  },
  {
    id: 109,
    name: "Men Denim Jacket",
    brand: "Levis",
    price: 1999,
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=500",
  },
  {
    id: 110,
    name: "Men Casual Trousers",
    brand: "Peter England",
    price: 1099,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500",
  },
  {
    id: 111,
    name: "Men Sports Watch",
    brand: "Fastrack",
    price: 1599,
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500",
  },
  {
    id: 112,
    name: "Men Sunglasses",
    brand: "Roadster",
    price: 799,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
  },
  {
    id: 113,
    name: "Men Casual Sneakers",
    brand: "Puma",
    price: 1799,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500",
  },
  {
    id: 114,
    name: "Men Leather Wallet",
    brand: "Wildcraft",
    price: 499,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500",
  },
  {
    id: 115,
    name: "Men Formal Blazer",
    brand: "Van Heusen",
    price: 2999,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500",
  },
  {
    id: 116,
    name: "Men Casual Shorts",
    brand: "Roadster",
    price: 699,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500",
  },

];

export default function Men() {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [wishlistItems, setWishlistItems] = useState([]);
  const [loadingProduct, setLoadingProduct] = useState(null);

  // LOAD WISHLIST
  const loadWishlist = async () => {
    const token = sessionStorage.getItem("token");

    if (!token) {
      setWishlistItems([]);
      return;
    }

    try {
      const data = await getWishlist();

      const items = Array.isArray(data)
        ? data
        : Array.isArray(data?.data)
        ? data.data
        : [];

      setWishlistItems(items);
    } catch (error) {
      console.error("Wishlist loading error:", error);
    }
  };

  useEffect(() => {
    loadWishlist();

    const handleUpdate = () => loadWishlist();
    const handleAuthChange = () => loadWishlist();

    window.addEventListener("wishlist-updated", handleUpdate);
    window.addEventListener("auth-changed", handleAuthChange);

    return () => {
      window.removeEventListener("wishlist-updated", handleUpdate);
      window.removeEventListener("auth-changed", handleAuthChange);
    };
  }, []);

  // CHECK WISHLIST STATUS
  const isWishlisted = (productId) => {
    return wishlistItems.some(
      (item) => Number(item.productId) === Number(productId)
    );
  };

  // ADD OR REMOVE FROM WISHLIST
  const handleWishlist = async (product) => {
    const token = sessionStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    if (loadingProduct === product.id) return;

    setLoadingProduct(product.id);

    try {
      const existingItem = wishlistItems.find(
        (item) => Number(item.productId) === Number(product.id)
      );

      if (existingItem) {
        await removeFromWishlist(existingItem.id);
      } else {
        await addToWishlist(product.id);
      }

      await loadWishlist();

      window.dispatchEvent(new Event("wishlist-updated"));
    } catch (error) {
      console.error("Wishlist update error:", error);
      alert("Unable to update wishlist. Please try again.");
    } finally {
      setLoadingProduct(null);
    }
  };

  // ADD TO BAG
  function addToBag(product) {
    addToCart(product);
    alert(`${product.name} added to your bag!`);
  }

  return (
    <div className="category-page container-fluid px-4 py-4">

      <h2>Men's Fashion</h2>

      <p className="category-subtitle">
        Upgrade your style with shirts, jeans, shoes,
        jackets and more.
      </p>

      <h4 className="mt-4 mb-3">
        Products for Men ({products.length})
      </h4>

      <div className="category-grid">

        {products.map((product) => (
          <div className="category-card" key={product.id}>

            {/* PRODUCT IMAGE AND HEART */}
            <div className="category-image-wrapper">

              <img
                src={product.image}
                alt={product.name}
                className="category-product-image"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://placehold.co/500x600?text=Product+Image";
                }}
              />

              {/* WISHLIST HEART */}
              <button
                type="button"
                className={`category-wishlist-heart ${
                  isWishlisted(product.id) ? "active" : ""
                }`}
                onClick={() => handleWishlist(product)}
                disabled={loadingProduct === product.id}
                aria-label="Add to wishlist"
              >
                {isWishlisted(product.id) ? (
                  <FaHeart />
                ) : (
                  <FaRegHeart />
                )}
              </button>

            </div>

            {/* PRODUCT INFORMATION */}
            <div className="category-product-info">

              <h5>{product.brand}</h5>

              <p>{product.name}</p>

              <strong>
                ₹{product.price.toLocaleString("en-IN")}
              </strong>

              <button
                type="button"
                className="category-add-button"
                onClick={() => addToBag(product)}
              >
                ADD TO BAG
              </button>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
