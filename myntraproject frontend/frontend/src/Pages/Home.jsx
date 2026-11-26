
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import ProductCard from "../components/ProductCard";
import localProducts from "../data/products";

import "./Home.css";

const API_URL = "http://localhost:8080/api/products";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          headers: {
            Accept: "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`Product API failed: ${response.status}`);
        }

        const data = await response.json();

        const backendProducts = Array.isArray(data)
          ? data
          : Array.isArray(data.content)
          ? data.content
          : Array.isArray(data.products)
          ? data.products
          : [];

        const updatedProducts = backendProducts.map((product) => {
          const localProduct = localProducts.find(
            (item) => Number(item.id) === Number(product.id)
          );

          return {
            ...product,
            name:
              product.name ||
              product.productName ||
              product.title ||
              "",
            brand: product.brand || "",
            category:
              product.category ||
              product.categoryName ||
              "",
            price: Number(product.price) || 0,
            image:
              product.image ||
              product.imageUrl ||
              localProduct?.image ||
              "https://placehold.co/400x500?text=Product",
            images:
              product.images?.length > 0
                ? product.images
                : localProduct?.images || [],
            sizes: product.sizes || localProduct?.sizes || [],
          };
        });

        setProducts(updatedProducts);
        console.log("Homepage backend products:", updatedProducts);
      } catch (err) {
        console.error("Homepage product error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    <div className="home-page">
      <section className="home-banner">
        <div className="banner-content">
          <p>THE BIG FASHION SALE</p>
          <h1>Upgrade Your Style</h1>
          <h3>Trendy Fashion | Amazing Prices</h3>

          <Link to="/products" className="banner-button">
            SHOP NOW
          </Link>
        </div>
      </section>

      <section className="trending-section">
        <h2 className="trending-heading">TRENDING PRODUCTS</h2>
        <p className="trending-subtitle">
          Discover the latest fashion collections
        </p>

        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-danger" />
            <p className="mt-3">Loading products...</p>
          </div>
        )}

        {!loading && error && (
          <div className="alert alert-danger">
            Unable to load products: {error}
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <p className="text-center py-4">
            No products available.
          </p>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="trending-products-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;
