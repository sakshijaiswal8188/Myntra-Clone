
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} from "../services/wishlistService";

function CategoryProductCard({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadWishlist = async () => {
    if (!sessionStorage.getItem("token")) {
      setWishlistItems([]);
      return;
    }

    try {
      const response = await getWishlist();
      const items = Array.isArray(response)
        ? response
        : Array.isArray(response?.data)
        ? response.data
        : [];

      setWishlistItems(items);
    } catch (error) {
      console.error("Wishlist loading error:", error);
    }
  };

  useEffect(() => {
    loadWishlist();

    const handleUpdate = () => loadWishlist();

    window.addEventListener("wishlist-updated", handleUpdate);
    window.addEventListener("auth-changed", handleUpdate);

    return () => {
      window.removeEventListener("wishlist-updated", handleUpdate);
      window.removeEventListener("auth-changed", handleUpdate);
    };
  }, []);

  const existingItem = wishlistItems.find(
    (item) => Number(item.productId) === Number(product.id)
  );

  const handleWishlist = async () => {
    if (!sessionStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    if (loading) return;

    setLoading(true);

    try {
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
      setLoading(false);
    }
  };

  const addToBag = () => {
    addToCart(product);
    alert(`${product.name} added to your bag!`);
  };

  return (
    <div className="category-card">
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

        <button
          type="button"
          className={`category-wishlist-heart ${
            existingItem ? "active" : ""
          }`}
          onClick={handleWishlist}
          disabled={loading}
          aria-label="Toggle wishlist"
        >
          {existingItem ? <FaHeart /> : <FaRegHeart />}
        </button>
      </div>

      <div className="category-product-info">
        <h5>{product.brand}</h5>
        <p>{product.name}</p>

        <strong>
          ₹{product.price.toLocaleString("en-IN")}
        </strong>

        <button
          type="button"
          className="category-add-button"
          onClick={addToBag}
        >
          ADD TO BAG
        </button>
      </div>
    </div>
  );
}

export default CategoryProductCard;
