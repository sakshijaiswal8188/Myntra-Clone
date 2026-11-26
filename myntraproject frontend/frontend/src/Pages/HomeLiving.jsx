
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

// HOME AND LIVING PRODUCTS
const products = [
  {
    id: 401,
    name: "Decorative Table Lamp",
    brand: "Home Centre",
    price: 999,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
  },
  {
    id: 402,
    name: "Decorative Cushion Set",
    brand: "Spaces",
    price: 699,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500",
  },
  {
    id: 403,
    name: "Modern Wall Clock",
    brand: "Random",
    price: 899,
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500",
  },
  {
    id: 404,
    name: "Indoor Plant Pot",
    brand: "Home Centre",
    price: 499,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
  },
  {
    id: 405,
    name: "Decorative Flower Vase",
    brand: "Ellementry",
    price: 799,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=500",
  },
  {
    id: 406,
    name: "Cotton Bedsheet",
    brand: "Spaces",
    price: 1299,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500",
  },
  {
    id: 407,
    name: "Kitchen Storage Jars",
    brand: "Home Centre",
    price: 599,
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500",
  },
  {
    id: 408,
    name: "Dinner Plate Set",
    brand: "Clay Craft",
    price: 999,
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=500",
  },
  {
    id: 409,
    name: "Decorative Wall Art",
    brand: "Chumbak",
    price: 1199,
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=500",
  },
  {
    id: 410,
    name: "Table Runner",
    brand: "Spaces",
    price: 499,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500",
  },
  {
    id: 411,
    name: "Floor Rug",
    brand: "Home Centre",
    price: 1499,
    image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=500",
  },
  {
    id: 412,
    name: "Decorative Mirror",
    brand: "Home Centre",
    price: 1799,
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=500",
  },
];

export default function HomeLiving() {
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

  // CHECK WISHLIST
  const isWishlisted = (productId) => {
    return wishlistItems.some(
      (item) => Number(item.productId) === Number(productId)
    );
  };

  // ADD OR REMOVE WISHLIST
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

      <h2>Home & Living</h2>

      <p className="category-subtitle">
        Make your home beautiful with furniture,
        home decor, kitchen essentials and furnishings.
      </p>

      <h4 className="mt-4 mb-3">
        Home & Living Products ({products.length})
      </h4>

      <div className="category-grid">
        {products.map((product) => (
          <div className="category-card" key={product.id}>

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
