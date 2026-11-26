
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

// WOMEN PRODUCTS
const products = [
 
  {
    id: 202,
    name: "Women Casual Top",
    brand: "H&M",
    price: 699,
    image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=500",
  },
  
 
  {
    id: 205,
    name: "Women Handbag",
    brand: "Lavie",
    price: 999,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
  },
  {
    id: 206,
    name: "Women Sneakers",
    brand: "Puma",
    price: 1799,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500",
  },
  {
    id: 207,
    name: "Women Saree",
    brand: "Libas",
    price: 1999,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500",
  },
  {
    id: 208,
    name: "Women Sunglasses",
    brand: "Fastrack",
    price: 599,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
  },
  {
    id: 209,
    name: "Women Casual Shirt",
    brand: "Allen Solly",
    price: 899,
    image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=500",
  },
  {
    id: 210,
    name: "Women Ethnic Dress",
    brand: "W",
    price: 1599,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500",
  },
  {
    id: 211,
    name: "Women Sandals",
    brand: "Bata",
    price: 799,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500",
  },
  {
    id: 212,
    name: "Women Watch",
    brand: "Fastrack",
    price: 1299,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
  },
    {
    id: 213,
    name: "Women Gold Plated Earrings",
    brand: "Accessorize",
    price: 499,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500",
  },
  {
    id: 214,
    name: "Women Pearl Necklace",
    brand: "Voylla",
    price: 799,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500",
  },
  {
    id: 215,
    name: "Women Leather Wallet",
    brand: "Lavie",
    price: 699,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500",
  },
 
  {
    id: 217,
    name: "Women Party Clutch",
    brand: "Accessorize",
    price: 1199,
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500",
  },
  {
    id: 218,
    name: "Women Fashion Bracelet",
    brand: "Pipa Bella",
    price: 399,
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=500",
  },
  {
    id: 219,
    name: "Women Stylish Hair Clips",
    brand: "Flaunt",
    price: 249,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500",
  },
  {
    id: 220,
    name: "Women Analog Watch",
    brand: "Fastrack",
    price: 1499,
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500",
  },
  {
    id: 221,
    name: "Women Fashion Scarf",
    brand: "H&M",
    price: 499,
    image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500",
  },
  {
    id: 222,
    name: "Women Stylish Tote Bag",
    brand: "Allen Solly",
    price: 1299,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500",
  },
  {
    id: 223,
    name: "Women Round Sunglasses",
    brand: "Fastrack",
    price: 699,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
  },
  {
    id: 224,
    name: "Women Fashion Anklet",
    brand: "Voylla",
    price: 299,
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500",
  },
  
];

export default function Women() {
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

      <h2>Women's Fashion</h2>

      <p className="category-subtitle">
        Discover the latest women's clothing, dresses,
        ethnic wear, footwear and accessories.
      </p>

      <h4 className="mt-4 mb-3">
        Products for Women ({products.length})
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
