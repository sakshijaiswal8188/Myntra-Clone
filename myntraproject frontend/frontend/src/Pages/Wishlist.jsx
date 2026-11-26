
import React, { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaHeart } from "react-icons/fa";

import {
  getWishlist,
  removeFromWishlist,
} from "../services/wishlistService";

import "./Wishlist.css";

function Wishlist() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState(null);

  const navigate = useNavigate();

  const loadWishlist = useCallback(async () => {
    if (!sessionStorage.getItem("token")) {
      setItems([]);
      setLoading(false);
      return;
    }

    try {
      setError("");
      const data = await getWishlist(true);
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Unable to load wishlist");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWishlist();

    window.addEventListener("wishlist-updated", loadWishlist);
    window.addEventListener("auth-changed", loadWishlist);

    return () => {
      window.removeEventListener("wishlist-updated", loadWishlist);
      window.removeEventListener("auth-changed", loadWishlist);
    };
  }, [loadWishlist]);

  async function handleRemove(wishlistItemId) {
    try {
      setRemovingId(wishlistItemId);
      setError("");

      await removeFromWishlist(wishlistItemId);

      setItems((previous) =>
        previous.filter(
          (item) => Number(item.id) !== Number(wishlistItemId)
        )
      );
    } catch (err) {
      setError(err.message || "Unable to remove product");
    } finally {
      setRemovingId(null);
    }
  }

  if (loading) {
    return (
      <main className="wishlist-page">
        <h2>Loading wishlist...</h2>
      </main>
    );
  }

  return (
    <main className="wishlist-page">

      <h2>
        <FaHeart className="wishlist-heading-icon" />
        My Wishlist ({items.length} items)
      </h2>

      {error && (
        <p className="wishlist-error" role="alert">
          {error}
        </p>
      )}

      {!sessionStorage.getItem("token") ? (
        <div className="wishlist-empty">
          <h3>Please login first</h3>

          <button onClick={() => navigate("/login")}>
            Login
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="wishlist-empty">
          <FaHeart className="empty-heart" />

          <h3>Your Wishlist is Empty!</h3>

          <p>
            Save your favourite products by clicking the heart icon.
          </p>

          <Link to="/products" className="btn btn-danger">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="wishlist-grid">

          {items.map((item) => (
            <article className="wishlist-card" key={item.id}>

              <div className="wishlist-image">
                <Link to={`/product/${item.productId}`}>
                  <img
                    src={
                      item.image ||
                      "https://placehold.co/300x400?text=Product"
                    }
                    alt={item.name}
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src =
                        "https://placehold.co/300x400?text=Product";
                    }}
                  />
                </Link>
              </div>

              <div className="wishlist-card-details">
                <h3>{item.brand}</h3>

                <p>{item.name}</p>

                <p className="wishlist-price">
                  ₹{Number(item.price || 0).toLocaleString("en-IN")}
                </p>

                <button
                  type="button"
                  className="wishlist-remove"
                  disabled={removingId === item.id}
                  onClick={() => handleRemove(item.id)}
                >
                  {removingId === item.id
                    ? "Removing..."
                    : "Remove from Wishlist"}
                </button>
              </div>

            </article>
          ))}

        </div>
      )}

    </main>
  );
}

export default Wishlist;
