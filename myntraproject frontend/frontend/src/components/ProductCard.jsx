
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import "./ProductCard.css";
import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} from "../services/wishlistService";

import "./ProductCard.css";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [isWishlisted, setIsWishlisted] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  // Check existing wishlist
  useEffect(() => {
    async function checkWishlist() {
      const token = sessionStorage.getItem("token");

      if (!token) {
        setIsWishlisted(false);
        return;
      }

      try {
        const response = await getWishlist();

        const items = Array.isArray(response)
          ? response
          : Array.isArray(response?.data)
          ? response.data
          : Array.isArray(response?.items)
          ? response.items
          : [];

        const exists = items.some((item) => {
          const id = item.productId ?? item.product?.id;
          return Number(id) === Number(product.id);
        });

        setIsWishlisted(exists);
      } catch (error) {
        console.error("Wishlist loading error:", error);
      }
    }

    checkWishlist();
  }, [product.id]);

  // Wishlist toggle
  const handleWishlistToggle = async () => {
    const token = sessionStorage.getItem("token");

    if (!token) {
      alert("Please login to use Wishlist.");
      navigate("/login");
      return;
    }

    try {
      setWishlistLoading(true);

      if (isWishlisted) {
        await removeFromWishlist(product.id);
        setIsWishlisted(false);
      } else {
        await addToWishlist(product.id);
        setIsWishlisted(true);
      }

      window.dispatchEvent(new Event("wishlist-updated"));
    } catch (error) {
      console.error("Wishlist error:", error);
      alert("Wishlist operation failed. Please try again.");
    } finally {
      setWishlistLoading(false);
    }
  };

  // Add to cart
  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="myntra-card">

      {/* Product image */}
      <div className="myntra-image-box">

        <Link to={`/product/${product.id}`}>
          <img
            src={
              product.image ||
              "https://placehold.co/300x400?text=Product"
            }
            alt={product.name}
            className="myntra-product-image"
          />
        </Link>

        {/* Wishlist heart */}
        <button
          type="button"
          className={`myntra-heart ${
            isWishlisted ? "wishlisted" : ""
          }`}
          onClick={handleWishlistToggle}
          disabled={wishlistLoading}
          title="Add to Wishlist"
        >
          {isWishlisted ? <FaHeart /> : <FaRegHeart />}
        </button>

        {/* Add to Bag - appears on hover */}
        <button
          type="button"
          className="myntra-bag-button"
          onClick={handleAddToCart}
        >
          ADD TO BAG
        </button>

      </div>

      {/* Product information */}
      <div className="myntra-product-info">

        <h4>{product.brand || "Fashion Brand"}</h4>

        <p>{product.name || product.productName}</p>

        <div className="myntra-price">
          <span>₹{product.price}</span>
        </div>

      </div>

    </div>
  );
}

export default ProductCard;
