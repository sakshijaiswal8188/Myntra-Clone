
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

const products = [
  {
    id: 301,
    name: "Kids Printed T-Shirt",
    brand: "H&M Kids",
    price: 399,
    image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=500",
  },
  {
    id: 302,
    name: "Kids Denim Jeans",
    brand: "Roadster Kids",
    price: 699,
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=500",
  },
  {
    id: 303,
    name: "Girls Party Dress",
    brand: "Little Kangaroos",
    price: 899,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500",
  },
  {
    id: 304,
    name: "Kids Sneakers",
    brand: "Puma Kids",
    price: 999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
  },
  {
    id: 305,
    name: "Boys Casual Shirt",
    brand: "U.S. Polo Assn. Kids",
    price: 599,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
  },
  {
    id: 306,
    name: "Kids Hoodie",
    brand: "HRX Kids",
    price: 799,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500",
  },
  {
    id: 307,
    name: "Kids School Backpack",
    brand: "Skybags",
    price: 699,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
  },
  {
    id: 308,
    name: "Baby Romper",
    brand: "Babyhug",
    price: 449,
    image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=500",
  },
  {
    id: 309,
    name: "Baby Floral Frock",
    brand: "Tiny Girl",
    price: 749,
    image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=500",
  },
  {
    id: 310,
    name: "Baby Princess Party Frock",
    brand: "Little Angel",
    price: 999,
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500",
  },
  {
    id: 313,
    name: "Kids Shorts",
    brand: "H&M Kids",
    price: 349,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500",
  },
  {
    id: 314,
    name: "Kids Sandals",
    brand: "Bata",
    price: 499,
    image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=500",
  },
  {
    id: 315,
    name: "Kids Sports Shoes",
    brand: "Campus",
    price: 899,
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500",
  },
  {
    id: 316,
    name: "Kids Baseball Cap",
    brand: "Puma Kids",
    price: 299,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500",
  },
  {
    id: 317,
    name: "Girls Hair Accessories Set",
    brand: "Cute Club",
    price: 249,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500",
  },
  {
    id: 318,
    name: "Girls Hair Clips and Bows",
    brand: "Tiny Trends",
    price: 199,
    image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=500",
  },
  {
    id: 319,
    name: "Kids Sunglasses",
    brand: "Puma Kids",
    price: 399,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
  },
  {
    id: 320,
    name: "Kids Digital Watch",
    brand: "Fastrack",
    price: 599,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
  },
  {
    id: 321,
    name: "Baby Socks Set",
    brand: "Babyhug",
    price: 199,
    image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=500",
  },
  {
    id: 322,
    name: "Baby Bib Set",
    brand: "Mothercare",
    price: 299,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500",
  },
  {
    id: 323,
    name: "Kids Building Blocks",
    brand: "Funskool",
    price: 499,
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=500",
  },
  {
    id: 324,
    name: "Kids Teddy Bear",
    brand: "Hamleys",
    price: 599,
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=500",
  },
];

export default function Kids() {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [wishlistItems, setWishlistItems] = useState([]);
  const [loadingProduct, setLoadingProduct] = useState(null);

  // Load wishlist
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

  // Check wishlist status
  const isWishlisted = (productId) => {
    return wishlistItems.some(
      (item) => Number(item.productId) === Number(productId)
    );
  };

  // Toggle wishlist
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
        // Remove using wishlist item ID
        await removeFromWishlist(existingItem.id);
      } else {
        // Add using product ID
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

  // Add to cart
  function addToBag(product) {
    addToCart(product);
    alert(`${product.name} added to your bag!`);
  }

  return (
    <div className="category-page container-fluid px-4 py-4">

      <h2>Kids' Fashion & Essentials</h2>

      <p className="category-subtitle">
        Explore kids' clothing, baby frocks, shoes, toys,
        school bags and accessories.
      </p>

      <h4 className="mt-4 mb-3">
        Products for Kids ({products.length})
      </h4>

      <div className="category-grid">

        {products.map((product) => (
          <div className="category-card" key={product.id}>

            {/* Product Image and Heart */}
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

              {/* Wishlist Heart */}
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

            {/* Product Information */}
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
